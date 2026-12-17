import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  BrassDiya,
  CarvedPillar,
  FloatingCircularPlatform,
  FloralGarland,
  IndianDome,
} from '../shared/IndianDecorations';
import { getMarbleTexture } from '../../assets/textures/proceduralTextures';

/**
 * Scene 01 – Grand Cream & Gold Indian Palace floating above reflective water.
 * Designed for modular replacement via MODEL_REGISTRY.palace.
 */
export function FloatingPalaceScene({ position = [0, 1.5, 0], nightFactorRef, onSelect }) {
  const palaceRef = useRef();
  const [pulse, setPulse] = useState(0);
  const marbleMap = useMemo(() => getMarbleTexture('palaceMarble', '#FAF3E7', '#DFC79C'), []);

  const colonnadePositions = useMemo(
    () => [-6.6, -4.4, -2.2, 2.2, 4.4, 6.6],
    []
  );

  useFrame((state, delta) => {
    if (!palaceRef.current) return;
    const t = state.clock.elapsedTime;
    palaceRef.current.position.y = Math.sin(t * 0.55) * 0.06;
    if (pulse > 0.001) {
      setPulse((p) => Math.max(0, p - delta * 1.4));
    }
  });

  return (
    <group position={position}>
      <FloatingCircularPlatform
        position={[0, 0, 0]}
        radius={12.8}
        height={0.9}
        bobSpeed={0.5}
        bobAmount={0.04}
        onClick={() => {
          setPulse(1);
          if (onSelect) onSelect('home');
        }}
      >
        <group ref={palaceRef} position={[0, 0.45, 0]}>
          {/* Grand lower palace courtyard plinth */}
          <mesh position={[0, 0.55, -1.2]} castShadow receiveShadow>
            <boxGeometry args={[16.2, 1.1, 10.6]} />
            <meshStandardMaterial map={marbleMap} color="#FBF4E8" roughness={0.38} metalness={0.05} />
          </mesh>

          {/* Upper main palace sanctum */}
          <mesh position={[0, 2.6, -2.2]} castShadow receiveShadow>
            <boxGeometry args={[12.4, 3.2, 7.6]} />
            <meshStandardMaterial map={marbleMap} color="#FAF0DF" roughness={0.34} metalness={0.07} />
          </mesh>

          {/* Gold cornice bands */}
          <mesh position={[0, 4.22, -2.2]}>
            <boxGeometry args={[12.8, 0.22, 7.9]} />
            <meshStandardMaterial
              color="#C9A24D"
              emissive="#C9A24D"
              emissiveIntensity={pulse * 0.5}
              roughness={0.25}
              metalness={0.86}
            />
          </mesh>

          {/* Warm illuminated inner sanctuary glow */}
          <mesh position={[0, 2.3, 1.63]}>
            <planeGeometry args={[3.4, 2.8]} />
            <meshStandardMaterial
              color="#FFE2A1"
              emissive="#FFB957"
              emissiveIntensity={0.85 + pulse * 0.7}
              roughness={0.4}
            />
          </mesh>

          {/* Front colonnade pillars & hanging garlands */}
          {colonnadePositions.map((x, idx) => (
            <CarvedPillar
              key={idx}
              position={[x, 1.1, 2.8]}
              height={3.1}
              radius={0.18}
            />
          ))}

          {/* Arched lintels connecting front colonnade */}
          <mesh position={[0, 4.15, 2.8]} castShadow>
            <boxGeometry args={[14.2, 0.34, 0.55]} />
            <meshStandardMaterial color="#F7EBD8" roughness={0.36} metalness={0.08} />
          </mesh>

          {/* Flanking side wings with jharokha arches */}
          {[-7.2, 7.2].map((x, idx) => (
            <group key={`wing_${idx}`} position={[x, 1.1, -1.6]}>
              <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
                <boxGeometry args={[3.2, 2.7, 5.2]} />
                <meshStandardMaterial map={marbleMap} color="#F8EEDF" roughness={0.36} />
              </mesh>
              <IndianDome position={[0, 2.85, 0]} radius={1.25} height={1.75} />
            </group>
          ))}

          {/* Central Grand Palace Dome */}
          <IndianDome position={[0, 4.42, -2.2]} radius={2.6} height={3.5} />

          {/* Four Corner Chhatri Pavilions */}
          {[
            [-4.8, 4.42, -5.2],
            [4.8, 4.42, -5.2],
            [-4.8, 4.42, 0.8],
            [4.8, 4.42, 0.8],
          ].map((pos, idx) => (
            <group key={`chhatri_${idx}`} position={pos}>
              <CarvedPillar position={[-0.65, 0, -0.65]} height={1.4} radius={0.09} />
              <CarvedPillar position={[0.65, 0, -0.65]} height={1.4} radius={0.09} />
              <CarvedPillar position={[-0.65, 0, 0.65]} height={1.4} radius={0.09} />
              <CarvedPillar position={[0.65, 0, 0.65]} height={1.4} radius={0.09} />
              <IndianDome position={[0, 1.4, 0]} radius={0.95} height={1.35} />
            </group>
          ))}

          {/* Hanging garlands across front facade */}
          <FloralGarland
            start={[-4.4, 3.9, 2.85]}
            end={[-2.2, 3.9, 2.85]}
            drop={0.55}
            count={14}
            swayOffset={0.4}
          />
          <FloralGarland
            start={[-2.2, 3.9, 2.85]}
            end={[2.2, 3.9, 2.85]}
            drop={0.75}
            count={20}
            swayOffset={1.2}
          />
          <FloralGarland
            start={[2.2, 3.9, 2.85]}
            end={[4.4, 3.9, 2.85]}
            drop={0.55}
            count={14}
            swayOffset={2.1}
          />

          {/* Ceremonial brass diyas along front terrace */}
          {[-5.5, -3.2, -1.6, 1.6, 3.2, 5.5].map((x, idx) => (
            <BrassDiya
              key={`palace_diya_${idx}`}
              position={[x, 1.12, 3.7]}
              scale={1.15}
              nightFactorRef={nightFactorRef}
            />
          ))}
        </group>
      </FloatingCircularPlatform>
    </group>
  );
}
