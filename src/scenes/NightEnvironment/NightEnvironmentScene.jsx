import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { getSoftCloudTexture } from '../../assets/textures/proceduralTextures';
import {
  BrassDiya,
  CarvedPillar,
  FloatingCircularPlatform,
  FloralGarland,
  IndianDome,
} from '../shared/IndianDecorations';

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uZenithColor;
  uniform vec3 uHorizonColor;
  uniform float uDuskFactor;
  varying vec3 vWorldPos;

  void main() {
    float h = normalize(vWorldPos).y;
    float factor = clamp(pow(max(h, 0.0), 0.55), 0.0, 1.0);
    vec3 col = mix(uHorizonColor, uZenithColor, factor);
    // Warm sunset band along horizon during twilight
    float duskBand = exp(-abs(h) * 6.5) * uDuskFactor * 0.45;
    col += vec3(1.0, 0.55, 0.3) * duskBand;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Procedural soft volumetric cloud clusters using local radial canvas textures.
 */
function VolumetricClouds({ envStateRef }) {
  const texture = useMemo(() => getSoftCloudTexture(), []);
  const groupRef = useRef();
  const materialsRef = useRef([]);

  const cloudPositions = useMemo(
    () => [
      { pos: [-38, 22, -20], scale: [18, 9, 1], speed: 0.25 },
      { pos: [34, 24, -15], scale: [22, 10, 1], speed: 0.18 },
      { pos: [-26, 26, -55], scale: [24, 11, 1], speed: 0.22 },
      { pos: [28, 21, -68], scale: [20, 9.5, 1], speed: 0.15 },
      { pos: [0, 28, -95], scale: [28, 12, 1], speed: 0.12 },
      { pos: [-45, 19, -85], scale: [22, 10, 1], speed: 0.2 },
      { pos: [46, 23, -42], scale: [24, 10, 1], speed: 0.19 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const cloudCol = envStateRef.current.cloudColor;
    const night = envStateRef.current.nightFactor;

    groupRef.current.children.forEach((sprite, idx) => {
      const cfg = cloudPositions[idx];
      if (!cfg) return;
      sprite.position.x = cfg.pos[0] + Math.sin(t * 0.04 * cfg.speed + idx) * 4.5;
      sprite.position.y = cfg.pos[1] + Math.cos(t * 0.05 + idx) * 0.6;
    });

    materialsRef.current.forEach((mat) => {
      if (mat) {
        mat.color.copy(cloudCol);
        mat.opacity = THREE.MathUtils.lerp(0.86, 0.42, night);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {cloudPositions.map((cfg, idx) => (
        <sprite key={idx} position={cfg.pos} scale={cfg.scale}>
          <spriteMaterial
            ref={(el) => {
              materialsRef.current[idx] = el;
            }}
            map={texture}
            transparent
            depthWrite={false}
            opacity={0.85}
          />
        </sprite>
      ))}
    </group>
  );
}

/**
 * Scene 04 & 05 – Day-to-Night Celestial Atmosphere + Night Wedding Mandap.
 */
export function NightEnvironmentScene({ envStateRef, nightFactorRef, onSelect }) {
  const skyMatRef = useRef();
  const moonRef = useRef();
  const starsWrapRef = useRef();
  const mandapLightRef = useRef();
  const fireRef = useRef();

  const skyUniforms = useMemo(
    () => ({
      uZenithColor: { value: new THREE.Color('#5CAEE5') },
      uHorizonColor: { value: new THREE.Color('#C8E8FA') },
      uDuskFactor: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    const env = envStateRef.current;
    const night = env.nightFactor;
    const dusk = env.duskFactor;

    if (skyMatRef.current) {
      skyMatRef.current.uniforms.uZenithColor.value.copy(env.bgColor);
      skyMatRef.current.uniforms.uHorizonColor.value.copy(env.fogColor);
      skyMatRef.current.uniforms.uDuskFactor.value = dusk;
    }

    if (moonRef.current) {
      moonRef.current.position.y = env.moonElevation;
      moonRef.current.visible = env.moonElevation > -12;
    }

    if (starsWrapRef.current) {
      starsWrapRef.current.visible = env.starOpacity > 0.02;
      starsWrapRef.current.rotation.y = state.clock.elapsedTime * 0.006;
    }

    if (mandapLightRef.current) {
      mandapLightRef.current.intensity = THREE.MathUtils.lerp(0.4, 3.6, night);
    }

    if (fireRef.current) {
      const flicker = 0.85 + Math.sin(state.clock.elapsedTime * 11) * 0.15;
      fireRef.current.scale.set(1, flicker * 1.25, 1);
    }
  });

  return (
    <>
      {/* Continuous atmospheric sky dome */}
      <mesh scale={[240, 240, 240]}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          ref={skyMatRef}
          vertexShader={SKY_VERTEX_SHADER}
          fragmentShader={SKY_FRAGMENT_SHADER}
          uniforms={skyUniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Moving procedural volumetric clouds */}
      <VolumetricClouds envStateRef={envStateRef} />

      {/* Rising Moon */}
      <group ref={moonRef} position={[-18, -14, -145]}>
        <mesh>
          <sphereGeometry args={[5.5, 28, 28]} />
          <meshBasicMaterial color="#FFF7E2" />
        </mesh>
        <mesh scale={[1.45, 1.45, 1.45]}>
          <sphereGeometry args={[5.5, 24, 24]} />
          <meshBasicMaterial color="#C8DDF8" transparent opacity={0.14} depthWrite={false} />
        </mesh>
      </group>

      {/* Starfield illuminating at twilight/night */}
      <group ref={starsWrapRef}>
        <Stars radius={150} depth={55} count={2600} factor={4.2} saturation={0.15} fade speed={0.45} />
      </group>

      {/* Scene 05 – Floating Night Wedding Mandap at [0, 1.3, -64] */}
      <group position={[0, 1.3, -64]}>
        <FloatingCircularPlatform
          position={[0, 0, 0]}
          radius={8.4}
          height={0.75}
          accentColor="#E7C878"
          bobSpeed={0.55}
          bobAmount={0.07}
          onClick={() => onSelect && onSelect('mandap')}
        >
          <group position={[0, 0.38, 0]}>
            {/* Warm golden interior mandap lighting */}
            <pointLight
              ref={mandapLightRef}
              position={[0, 3.6, 0]}
              color="#FFC875"
              intensity={2.8}
              distance={22}
              decay={1.5}
            />

            {/* Elevated inner wedding vedi platform */}
            <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
              <cylinderGeometry args={[4.4, 4.7, 0.32, 40]} />
              <meshStandardMaterial color="#FAF0E0" roughness={0.3} metalness={0.1} />
            </mesh>
            <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[4.42, 0.06, 10, 48]} />
              <meshStandardMaterial color="#DFB85E" roughness={0.22} metalness={0.88} />
            </mesh>

            {/* Four grand carved Mandap pillars */}
            {[
              [-2.5, 0.3, -2.5],
              [2.5, 0.3, -2.5],
              [-2.5, 0.3, 2.5],
              [2.5, 0.3, 2.5],
            ].map((pos, idx) => (
              <CarvedPillar
                key={idx}
                position={pos}
                height={4.3}
                radius={0.18}
                color="#FAF2E4"
                goldColor="#DFB85E"
              />
            ))}

            {/* Mandap canopy & central royal lotus dome */}
            <mesh position={[0, 4.68, 0]} castShadow>
              <boxGeometry args={[5.8, 0.24, 5.8]} />
              <meshStandardMaterial color="#FBF3E6" roughness={0.32} />
            </mesh>
            <IndianDome
              position={[0, 4.86, 0]}
              radius={2.15}
              height={2.85}
              color="#FAF0DF"
              goldColor="#E7C878"
            />

            {/* Cream & ivory floral garlands hanging on all four sides */}
            <FloralGarland
              start={[-2.5, 4.45, 2.5]}
              end={[2.5, 4.45, 2.5]}
              drop={0.82}
              count={24}
              colors={['#FFF9F0', '#F5DFB5', '#F3CBD2']}
              swayOffset={0.2}
            />
            <FloralGarland
              start={[-2.5, 4.45, -2.5]}
              end={[-2.5, 4.45, 2.5]}
              drop={0.78}
              count={22}
              colors={['#FFF9F0', '#F5DFB5', '#F3CBD2']}
              swayOffset={1.1}
            />
            <FloralGarland
              start={[2.5, 4.45, -2.5]}
              end={[2.5, 4.45, 2.5]}
              drop={0.78}
              count={22}
              colors={['#FFF9F0', '#F5DFB5', '#F3CBD2']}
              swayOffset={2.0}
            />
            <FloralGarland
              start={[-2.5, 4.45, -2.5]}
              end={[2.5, 4.45, -2.5]}
              drop={0.75}
              count={22}
              colors={['#FFF9F0', '#F5DFB5', '#F3CBD2']}
              swayOffset={2.8}
            />

            {/* Sacred Havan Kund (ceremonial fire altar) */}
            <group position={[0, 0.36, 1.4]}>
              <mesh castShadow>
                <boxGeometry args={[0.76, 0.22, 0.76]} />
                <meshStandardMaterial color="#C9983A" roughness={0.28} metalness={0.86} />
              </mesh>
              <mesh ref={fireRef} position={[0, 0.22, 0]}>
                <coneGeometry args={[0.16, 0.36, 8]} />
                <meshStandardMaterial
                  color="#FFD06A"
                  emissive="#FF8C1A"
                  emissiveIntensity={2.5}
                  roughness={0.2}
                />
              </mesh>
            </group>

            {/* Perimeter glowing golden brass diyas */}
            {[
              [-4.8, 0.02, 3.8],
              [-2.8, 0.02, 5.1],
              [0, 0.02, 5.6],
              [2.8, 0.02, 5.1],
              [4.8, 0.02, 3.8],
              [-5.4, 0.02, 0],
              [5.4, 0.02, 0],
            ].map((pos, idx) => (
              <BrassDiya
                key={`mandap_diya_${idx}`}
                position={pos}
                scale={1.3}
                nightFactorRef={nightFactorRef}
              />
            ))}
          </group>
        </FloatingCircularPlatform>
      </group>
    </>
  );
}
