import React from 'react';
import {
  BrassDiya,
  CarvedPillar,
  FloatingCircularPlatform,
  FloralGarland,
  IndianDome,
  Signboard3D,
} from '../shared/IndianDecorations';

/**
 * Scene 03C – Daytime-to-Twilight Wedding Pavilion & Scene 04 Transformation Anchor.
 */
export function WeddingStageScene({ position = [0, 1.2, -34], nightFactorRef, onSelect }) {
  return (
    <group position={position}>
      <FloatingCircularPlatform
        position={[0, 0, 0]}
        radius={7.4}
        height={0.7}
        accentColor="#C9A24D"
        bobSpeed={0.6}
        bobAmount={0.07}
        onClick={() => onSelect && onSelect('wedding')}
      >
        <group position={[0, 0.35, 0]}>
          {/* Ivory & champagne ceremonial platform floor */}
          <mesh position={[0, 0.04, 0]} receiveShadow>
            <cylinderGeometry args={[4.8, 4.9, 0.08, 42]} />
            <meshStandardMaterial color="#F5E9D6" roughness={0.32} metalness={0.12} />
          </mesh>

          {/* Six-pillar royal wedding pavilion */}
          {[
            [-2.8, 0, -2.4],
            [2.8, 0, -2.4],
            [-3.1, 0, 0],
            [3.1, 0, 0],
            [-2.8, 0, 2.4],
            [2.8, 0, 2.4],
          ].map((pos, idx) => (
            <CarvedPillar key={idx} position={pos} height={3.8} radius={0.16} />
          ))}

          {/* Multi-layered ivory & gold canopy */}
          <mesh position={[0, 3.9, 0]} castShadow>
            <boxGeometry args={[6.4, 0.25, 5.4]} />
            <meshStandardMaterial color="#FAF1E3" roughness={0.34} />
          </mesh>
          <IndianDome position={[0, 4.08, 0]} radius={1.9} height={2.5} />

          {/* Corner mini chhatri domes */}
          {[
            [-2.6, 4.08, -2.2],
            [2.6, 4.08, -2.2],
            [-2.6, 4.08, 2.2],
            [2.6, 4.08, 2.2],
          ].map((pos, i) => (
            <IndianDome key={i} position={pos} radius={0.65} height={0.95} />
          ))}

          {/* Floral garlands */}
          <FloralGarland
            start={[-2.8, 3.65, 2.4]}
            end={[2.8, 3.65, 2.4]}
            drop={0.7}
            count={24}
            colors={['#FFF5E8', '#F2C063', '#DF8A98']}
            swayOffset={0.5}
          />

          {/* Ornamental WEDDING Signboard */}
          <Signboard3D
            position={[3.8, 1.55, 3.8]}
            rotation={[0, -0.32, 0]}
            title="WEDDING"
            subtitle="Dec 20 · Royal Muhurat"
            bgHex="#FAF2E4"
            borderHex="#C9A24D"
            accentHex="#7A1A28"
            textHex="#2C1E16"
            onClick={() => onSelect && onSelect('wedding')}
          />

          {/* Perimeter glowing diyas illuminating during dusk */}
          {[-3.4, -1.7, 0, 1.7, 3.4].map((x, i) => (
            <BrassDiya
              key={`wed_diya_${i}`}
              position={[x, 0.02, 4.3]}
              scale={1.2}
              nightFactorRef={nightFactorRef}
            />
          ))}
        </group>
      </FloatingCircularPlatform>
    </group>
  );
}
