import React from 'react';
import {
  BrassDiya,
  CarvedPillar,
  FloatingCircularPlatform,
  FloralGarland,
  IndianDome,
} from '../shared/IndianDecorations';

/**
 * Scene 02 – Grand Palace Entrance Gate (Torana) on a floating circular dais.
 */
export function GrandEntranceScene({ position = [0, 1.1, 18], nightFactorRef, onSelect }) {
  return (
    <group position={position}>
      <FloatingCircularPlatform
        position={[0, 0, 0]}
        radius={6.4}
        height={0.65}
        bobSpeed={0.65}
        bobAmount={0.07}
        onClick={() => onSelect && onSelect('entrance')}
      >
        <group position={[0, 0.33, 0]}>
          {/* Twin ornate entrance gate piers */}
          {[-2.35, 2.35].map((x, idx) => (
            <group key={idx} position={[x, 0, 0]}>
              <CarvedPillar position={[-0.45, 0, 0.35]} height={4.1} radius={0.17} />
              <CarvedPillar position={[0.45, 0, 0.35]} height={4.1} radius={0.17} />
              <CarvedPillar position={[-0.45, 0, -0.35]} height={4.1} radius={0.17} />
              <CarvedPillar position={[0.45, 0, -0.35]} height={4.1} radius={0.17} />
              <mesh position={[0, 4.2, 0]} castShadow>
                <boxGeometry args={[1.45, 0.25, 1.35]} />
                <meshStandardMaterial color="#F7EBD8" roughness={0.35} />
              </mesh>
              <IndianDome position={[0, 4.38, 0]} radius={0.68} height={0.95} />
            </group>
          ))}

          {/* Grand Scalloped Arch Crown */}
          <mesh position={[0, 3.85, 0]} castShadow>
            <torusGeometry args={[2.1, 0.22, 14, 36, Math.PI]} />
            <meshStandardMaterial color="#FAF0DF" roughness={0.32} metalness={0.1} />
          </mesh>
          <mesh position={[0, 3.85, 0]}>
            <torusGeometry args={[2.32, 0.08, 10, 36, Math.PI]} />
            <meshStandardMaterial color="#C9A24D" roughness={0.22} metalness={0.86} />
          </mesh>

          {/* Top ceremonial gold crest */}
          <IndianDome position={[0, 5.95, 0]} radius={0.8} height={1.1} />
          <mesh position={[0, 5.75, 0]} castShadow>
            <boxGeometry args={[5.8, 0.35, 1.1]} />
            <meshStandardMaterial color="#F7EBD8" roughness={0.36} />
          </mesh>

          {/* Hanging floral garlands inside the archway */}
          <FloralGarland
            start={[-1.9, 3.9, 0.32]}
            end={[1.9, 3.9, 0.32]}
            drop={0.85}
            count={22}
            colors={['#F3AE3D', '#E36C7F', '#FFF6E8']}
            swayOffset={0.6}
          />
          <FloralGarland
            start={[-1.7, 3.55, -0.25]}
            end={[1.7, 3.55, -0.25]}
            drop={0.75}
            count={18}
            colors={['#FFF6E8', '#F3AE3D', '#76A672']}
            swayOffset={1.9}
          />

          {/* Brass floral urli bowls at entrance base */}
          {[-3.4, 3.4].map((x, idx) => (
            <group key={`urli_${idx}`} position={[x, 0.22, 1.5]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.58, 0.34, 0.38, 20]} />
                <meshStandardMaterial color="#C9983A" roughness={0.25} metalness={0.86} />
              </mesh>
              <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.5, 0.5, 0.04, 18]} />
                <meshStandardMaterial color="#D9687C" roughness={0.45} />
              </mesh>
            </group>
          ))}

          {/* Approach step walkway & glowing diyas */}
          <mesh position={[0, 0.08, -2.5]} receiveShadow>
            <boxGeometry args={[3.2, 0.16, 4.8]} />
            <meshStandardMaterial color="#F8EFE0" roughness={0.34} />
          </mesh>
          {[-2.2, 2.2].map((x, i) => (
            <BrassDiya
              key={`ent_diya_${i}`}
              position={[x, 0.02, 2.6]}
              scale={1.3}
              nightFactorRef={nightFactorRef}
            />
          ))}
        </group>
      </FloatingCircularPlatform>
    </group>
  );
}
