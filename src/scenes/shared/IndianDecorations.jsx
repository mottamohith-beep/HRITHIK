import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMarbleTexture, getSignboardTexture } from '../../assets/textures/proceduralTextures';

/**
 * Creates a smooth Rajasthani / Mughal onion-dome LatheGeometry profile.
 */
function createIndianDomeGeometry(radius = 1, height = 1.35) {
  const pts = [
    new THREE.Vector2(radius * 0.98, 0),
    new THREE.Vector2(radius * 1.06, height * 0.22),
    new THREE.Vector2(radius * 1.02, height * 0.44),
    new THREE.Vector2(radius * 0.78, height * 0.68),
    new THREE.Vector2(radius * 0.38, height * 0.86),
    new THREE.Vector2(radius * 0.12, height * 0.96),
    new THREE.Vector2(0.0, height),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

/**
 * Ornate Indian dome with gold lotus finial (kalash).
 */
export function IndianDome({
  position = [0, 0, 0],
  radius = 1,
  height = 1.35,
  color = '#FAF2E4',
  goldColor = '#C9A24D',
}) {
  const domeGeo = useMemo(() => createIndianDomeGeometry(radius, height), [radius, height]);

  return (
    <group position={position}>
      {/* Drum base */}
      <mesh position={[0, -0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.98, radius * 1.02, 0.28, 24]} />
        <meshStandardMaterial color={color} roughness={0.42} metalness={0.08} />
      </mesh>
      {/* Main sculpted dome */}
      <mesh geometry={domeGeo} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.1} />
      </mesh>
      {/* Gold collar ring */}
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 1.01, radius * 0.045, 10, 32]} />
        <meshStandardMaterial color={goldColor} roughness={0.25} metalness={0.85} />
      </mesh>
      {/* Golden Kalash Spire */}
      <group position={[0, height, 0]}>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[radius * 0.11, 14, 14]} />
          <meshStandardMaterial color={goldColor} roughness={0.22} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.34, 0]}>
          <coneGeometry args={[radius * 0.06, radius * 0.42, 12]} />
          <meshStandardMaterial color={goldColor} roughness={0.22} metalness={0.88} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Fluted cream marble pillar with carved gold rings and lotus capital.
 */
export function CarvedPillar({
  position = [0, 0, 0],
  height = 3.6,
  radius = 0.2,
  color = '#F6ECE0',
  goldColor = '#C9A24D',
}) {
  return (
    <group position={position}>
      {/* Stepped base */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[radius * 3.1, 0.32, radius * 3.1]} />
        <meshStandardMaterial color={color} roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.32, radius * 1.45, 0.18, 12]} />
        <meshStandardMaterial color={goldColor} roughness={0.28} metalness={0.82} />
      </mesh>
      {/* Octagonal carved shaft */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.92, radius * 1.06, height - 0.8, 12]} />
        <meshStandardMaterial color={color} roughness={0.38} metalness={0.06} />
      </mesh>
      {/* Mid gold collar */}
      <mesh position={[0, height * 0.56, 0]}>
        <torusGeometry args={[radius * 1.02, radius * 0.12, 8, 20]} />
        <meshStandardMaterial color={goldColor} roughness={0.25} metalness={0.86} />
      </mesh>
      {/* Lotus capital */}
      <mesh position={[0, height - 0.26, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.5, radius * 0.92, 0.36, 12]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.12} />
      </mesh>
      <mesh position={[0, height - 0.04, 0]}>
        <boxGeometry args={[radius * 3.2, 0.12, radius * 3.2]} />
        <meshStandardMaterial color={goldColor} roughness={0.25} metalness={0.85} />
      </mesh>
    </group>
  );
}

/**
 * Floating circular cream-marble platform with gold filigree edge and gentle levitation.
 */
export function FloatingCircularPlatform({
  position = [0, 0, 0],
  radius = 6.5,
  height = 0.7,
  accentColor = '#C9A24D',
  bobSpeed = 0.7,
  bobAmount = 0.08,
  onClick,
  children,
}) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const marbleMap = useMemo(() => getMarbleTexture(), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * bobSpeed + position[0] * 0.2) * bobAmount;
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
      onPointerOver={() => onClick && setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Main marble floor slab */}
      <mesh position={[0, 0, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[radius, radius * 0.94, height, 48]} />
        <meshStandardMaterial
          map={marbleMap}
          color="#FAF2E4"
          roughness={0.32}
          metalness={0.08}
        />
      </mesh>
      {/* Upper gold cornice ring */}
      <mesh position={[0, height * 0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.99, 0.08, 12, 64]} />
        <meshStandardMaterial
          color={hovered ? '#F2D583' : accentColor}
          emissive={hovered ? accentColor : '#000000'}
          emissiveIntensity={hovered ? 0.35 : 0}
          roughness={0.22}
          metalness={0.88}
        />
      </mesh>
      {/* Under-tier stepped base for floating silhouette */}
      <mesh position={[0, -height * 0.65, 0]} castShadow>
        <cylinderGeometry args={[radius * 0.82, radius * 0.56, height * 0.55, 36]} />
        <meshStandardMaterial color="#E6D5BA" roughness={0.45} metalness={0.12} />
      </mesh>
      <mesh position={[0, -height * 0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.83, 0.05, 8, 48]} />
        <meshStandardMaterial color="#C9A24D" roughness={0.25} metalness={0.85} />
      </mesh>
      {children}
    </group>
  );
}

/**
 * Gently swaying floral garland built from layered blossoms along a catenary curve.
 */
export function FloralGarland({
  start = [-1.5, 3, 0],
  end = [1.5, 3, 0],
  drop = 0.65,
  count = 16,
  colors = ['#F4B840', '#F9E8C8', '#D96B7E'],
  blossomRadius = 0.085,
  swayOffset = 0,
}) {
  const ref = useRef();
  const blossoms = useMemo(() => {
    const arr = [];
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const x = THREE.MathUtils.lerp(start[0], end[0], t);
      const z = THREE.MathUtils.lerp(start[2], end[2], t);
      const parabola = 4 * t * (1 - t);
      const y = THREE.MathUtils.lerp(start[1], end[1], t) - parabola * drop;
      arr.push({
        pos: [x, y, z],
        color: colors[i % colors.length],
        scale: 0.85 + Math.sin(t * Math.PI) * 0.3,
      });
    }
    return arr;
  }, [start, end, drop, count, colors]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.1 + swayOffset) * 0.02;
  });

  return (
    <group ref={ref}>
      {blossoms.map((b, idx) => (
        <mesh key={idx} position={b.pos} scale={b.scale} castShadow>
          <dodecahedronGeometry args={[blossomRadius, 0]} />
          <meshStandardMaterial color={b.color} roughness={0.55} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Interactive floating lotus blossom on a lily pad.
 */
export function FloatingLotus({
  position = [0, 0.05, 0],
  scale = 1,
  petalColor = '#F7C6D0',
  seed = 0,
}) {
  const groupRef = useRef();
  const [pulse, setPulse] = useState(0);

  const outerPetals = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2),
    []
  );
  const innerPetals = useMemo(
    () => Array.from({ length: 6 }, (_, i) => ((i + 0.5) / 6) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const bob = Math.sin(t * 1.2 + seed) * 0.04;
    const extraScale = 1 + pulse * 0.25;
    groupRef.current.position.y = position[1] + bob + pulse * 0.14;
    groupRef.current.rotation.y = t * 0.08 + seed;
    groupRef.current.scale.setScalar(scale * extraScale);
    if (pulse > 0.001) {
      setPulse((prev) => Math.max(0, prev - delta * 1.8));
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        setPulse(1);
      }}
    >
      {/* Lily pad */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.52, 0.52, 0.03, 18, 1, false, 0.2, Math.PI * 1.82]} />
        <meshStandardMaterial color="#3F6E4A" roughness={0.62} />
      </mesh>
      {/* Outer petals */}
      {outerPetals.map((angle, idx) => (
        <group key={`o_${idx}`} rotation={[0, angle, 0]}>
          <mesh position={[0, 0.11, 0.22]} rotation={[0.78, 0, 0]} scale={[0.58, 1.15, 0.28]}>
            <sphereGeometry args={[0.2, 10, 10]} />
            <meshStandardMaterial color={petalColor} roughness={0.42} />
          </mesh>
        </group>
      ))}
      {/* Inner petals */}
      {innerPetals.map((angle, idx) => (
        <group key={`i_${idx}`} rotation={[0, angle, 0]}>
          <mesh position={[0, 0.16, 0.12]} rotation={[0.42, 0, 0]} scale={[0.45, 1.0, 0.25]}>
            <sphereGeometry args={[0.17, 10, 10]} />
            <meshStandardMaterial color="#FFF4F6" roughness={0.35} />
          </mesh>
        </group>
      ))}
      {/* Golden stamen center */}
      <mesh position={[0, 0.15, 0]}>
        <sphereGeometry args={[0.09, 10, 10]} />
        <meshStandardMaterial
          color="#F2C963"
          emissive="#E8A938"
          emissiveIntensity={0.45}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

/**
 * Warm brass diya lamp whose flame glows brighter during twilight & night.
 */
export function BrassDiya({ position = [0, 0, 0], scale = 1, nightFactorRef }) {
  const flameRef = useRef();

  useFrame((state) => {
    if (!flameRef.current) return;
    const t = state.clock.elapsedTime;
    const night = nightFactorRef ? nightFactorRef.current : 0.8;
    const flicker = 0.88 + Math.sin(t * 9 + position[0] * 3) * 0.12;
    flameRef.current.scale.setScalar(flicker * (0.65 + night * 0.55));
    flameRef.current.material.emissiveIntensity = (1.2 + night * 2.6) * flicker;
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.16, 0.09, 0.08, 14]} />
        <meshStandardMaterial color="#C89B3C" roughness={0.28} metalness={0.85} />
      </mesh>
      <mesh ref={flameRef} position={[0, 0.14, 0]} scale={[0.7, 1.35, 0.7]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial
          color="#FFD57A"
          emissive="#FF9E2C"
          emissiveIntensity={2.0}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

/**
 * Gold-framed ornamental 3D event signboard.
 */
export function Signboard3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  title,
  subtitle,
  bgHex,
  borderHex,
  accentHex,
  textHex,
  onClick,
}) {
  const texture = useMemo(
    () =>
      getSignboardTexture({
        title,
        subtitle,
        bgHex,
        borderHex,
        accentHex,
        textHex,
      }),
    [title, subtitle, bgHex, borderHex, accentHex, textHex]
  );

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
    >
      {/* Ornate twin posts */}
      <mesh position={[-1.45, -0.85, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 1.8, 10]} />
        <meshStandardMaterial color="#C9A24D" roughness={0.25} metalness={0.85} />
      </mesh>
      <mesh position={[1.45, -0.85, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 1.8, 10]} />
        <meshStandardMaterial color="#C9A24D" roughness={0.25} metalness={0.85} />
      </mesh>
      {/* Gold frame backing */}
      <mesh castShadow>
        <boxGeometry args={[3.26, 1.66, 0.14]} />
        <meshStandardMaterial color="#C9A24D" roughness={0.25} metalness={0.86} />
      </mesh>
      {/* Painted signboard front face */}
      <mesh position={[0, 0, 0.076]}>
        <planeGeometry args={[3.08, 1.5]} />
        <meshStandardMaterial map={texture} roughness={0.35} metalness={0.08} />
      </mesh>
      {/* Top crest finial */}
      <mesh position={[0, 0.96, 0]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial color="#E7C878" roughness={0.22} metalness={0.9} />
      </mesh>
    </group>
  );
}
