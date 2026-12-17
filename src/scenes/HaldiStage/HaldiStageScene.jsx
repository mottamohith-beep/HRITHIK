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
 * Scene 03B – Haldi Floating Platform
 * Saffron, marigold yellow & gold decor, brass ceremonial vessels, and "HALDI" signboard.
 */
export function HaldiStageScene({ position = [20, 1.0, -12], nightFactorRef, onSelect }) {
  return (
    <group position={position}>
      <FloatingCircularPlatform
        position={[0, 0, 0]}
        radius={6.6}
        height={0.65}
        accentColor="#E3A72F"
        bobSpeed={0.68}
        bobAmount={0.09}
        onClick={() => onSelect && onSelect('haldi')}
      >
        <group position={[0, 0.33, 0]}>
          {/* Marigold & saffron ceremonial carpet */}
          <mesh position={[0, 0.03, -0.3]} receiveShadow>
            <cylinderGeometry args={[3.9, 4.0, 0.06, 36]} />
            <meshStandardMaterial color="#DF9B2D" roughness={0.72} />
          </mesh>
          <mesh position={[0, 0.05, -0.3]}>
            <torusGeometry args={[3.85, 0.08, 8, 48]} />
            <meshStandardMaterial color="#F7DF8A" roughness={0.35} />
          </mesh>

          {/* Four Pavilion Pillars */}
          {[
            [-2.2, 0, -2.2],
            [2.2, 0, -2.2],
            [-2.2, 0, 1.6],
            [2.2, 0, 1.6],
          ].map((pos, idx) => (
            <CarvedPillar
              key={idx}
              position={pos}
              height={3.4}
              radius={0.14}
              color="#FFF6E2"
              goldColor="#D6A538"
            />
          ))}

          {/* Canopy roof & warm gold-trimmed dome */}
          <mesh position={[0, 3.45, -0.3]} castShadow>
            <boxGeometry args={[4.8, 0.2, 4.2]} />
            <meshStandardMaterial color="#FFF3D6" roughness={0.36} />
          </mesh>
          <IndianDome
            position={[0, 3.62, -0.3]}
            radius={1.45}
            height={1.85}
            color="#FCE6A6"
            goldColor="#D4A02D"
          />

          {/* Cascades of golden marigold garlands */}
          <FloralGarland
            start={[-2.2, 3.25, 1.6]}
            end={[2.2, 3.25, 1.6]}
            drop={0.75}
            count={22}
            colors={['#F5AF23', '#FFD859', '#FFF5DC']}
            swayOffset={0.9}
          />
          <FloralGarland
            start={[-2.2, 3.25, -2.2]}
            end={[-2.2, 3.25, 1.6]}
            drop={0.6}
            count={16}
            colors={['#FFD859', '#F5AF23', '#E8832A']}
            swayOffset={1.8}
          />
          <FloralGarland
            start={[2.2, 3.25, -2.2]}
            end={[2.2, 3.25, 1.6]}
            drop={0.6}
            count={16}
            colors={['#E8832A', '#FFD859', '#F5AF23']}
            swayOffset={2.6}
          />

          {/* Ceremonial low chauki seats & brass turmeric urlis */}
          <mesh position={[0, 0.2, -0.4]} castShadow receiveShadow>
            <boxGeometry args={[2.2, 0.28, 1.2]} />
            <meshStandardMaterial color="#F7E3B5" roughness={0.42} />
          </mesh>
          {[-1.55, 1.55].map((ux, idx) => (
            <group key={idx} position={[ux, 0.24, 0.6]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.45, 0.28, 0.34, 18]} />
                <meshStandardMaterial color="#D4A02D" roughness={0.22} metalness={0.88} />
              </mesh>
              <mesh position={[0, 0.17, 0]}>
                <cylinderGeometry args={[0.38, 0.38, 0.04, 16]} />
                <meshStandardMaterial color="#F5C43D" roughness={0.4} />
              </mesh>
            </group>
          ))}

          {/* Ornamental HALDI Signboard */}
          <Signboard3D
            position={[-3.4, 1.55, 3.4]}
            rotation={[0, 0.38, 0]}
            title="HALDI"
            subtitle="Dec 19 · Sunlit Pavilion"
            bgHex="#FFF7E2"
            borderHex="#D4A02D"
            accentHex="#C97D16"
            textHex="#40280A"
            onClick={() => onSelect && onSelect('haldi')}
          />

          {[-2.6, 0, 2.6].map((x, idx) => (
            <BrassDiya
              key={`haldi_diya_${idx}`}
              position={[x, 0.02, 3.3]}
              nightFactorRef={nightFactorRef}
            />
          ))}
        </group>
      </FloatingCircularPlatform>
    </group>
  );
}
