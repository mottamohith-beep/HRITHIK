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
 * Scene 03A – Mehendi Floating Platform
 * Pink & emerald floral decorations, traditional stage, cushioned diwan, and "MEHENDI" signboard.
 */
export function MehendiStageScene({ position = [-20, 1.0, -6], nightFactorRef, onSelect }) {
  return (
    <group position={position}>
      <FloatingCircularPlatform
        position={[0, 0, 0]}
        radius={6.6}
        height={0.65}
        accentColor="#C96D84"
        bobSpeed={0.75}
        bobAmount={0.09}
        onClick={() => onSelect && onSelect('mehendi')}
      >
        <group position={[0, 0.33, 0]}>
          {/* Emerald & rose stage rug */}
          <mesh position={[0, 0.03, -0.3]} receiveShadow>
            <cylinderGeometry args={[3.9, 4.0, 0.06, 36]} />
            <meshStandardMaterial color="#2D5A43" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.05, -0.3]} receiveShadow>
            <torusGeometry args={[3.85, 0.08, 8, 48]} />
            <meshStandardMaterial color="#DF9AAE" roughness={0.5} />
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
              color="#F8EFE2"
              goldColor="#C9A24D"
            />
          ))}

          {/* Canopy roof & lotus dome */}
          <mesh position={[0, 3.45, -0.3]} castShadow>
            <boxGeometry args={[4.8, 0.2, 4.2]} />
            <meshStandardMaterial color="#FAF1E4" roughness={0.35} />
          </mesh>
          <IndianDome
            position={[0, 3.62, -0.3]}
            radius={1.45}
            height={1.85}
            color="#F7DFDF"
            goldColor="#C9A24D"
          />

          {/* Pink & emerald floral garlands */}
          <FloralGarland
            start={[-2.2, 3.25, 1.6]}
            end={[2.2, 3.25, 1.6]}
            drop={0.7}
            count={20}
            colors={['#DF6E8B', '#F7B7C5', '#4E825E']}
            swayOffset={0.3}
          />
          <FloralGarland
            start={[-2.2, 3.25, -2.2]}
            end={[-2.2, 3.25, 1.6]}
            drop={0.55}
            count={16}
            colors={['#4E825E', '#F7B7C5', '#DF6E8B']}
            swayOffset={1.5}
          />
          <FloralGarland
            start={[2.2, 3.25, -2.2]}
            end={[2.2, 3.25, 1.6]}
            drop={0.55}
            count={16}
            colors={['#F7B7C5', '#4E825E', '#DF6E8B']}
            swayOffset={2.2}
          />

          {/* Traditional cushioned low diwan seating */}
          <group position={[0, 0.25, -0.8]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.7, 0.34, 1.25]} />
              <meshStandardMaterial color="#D97C93" roughness={0.65} />
            </mesh>
            {/* Bolsters */}
            {[-1.15, 1.15].map((bx, i) => (
              <mesh key={i} position={[bx, 0.26, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.14, 0.14, 0.9, 12]} />
                <meshStandardMaterial color="#E6C26D" roughness={0.45} />
              </mesh>
            ))}
            {/* Decorative backrest */}
            <mesh position={[0, 0.45, -0.52]} castShadow>
              <boxGeometry args={[2.5, 0.55, 0.18]} />
              <meshStandardMaterial color="#3A6E53" roughness={0.62} />
            </mesh>
          </group>

          {/* Ornamental MEHENDI Signboard */}
          <Signboard3D
            position={[3.4, 1.55, 3.4]}
            rotation={[0, -0.38, 0]}
            title="MEHENDI"
            subtitle="Dec 18 · Lotus Courtyard"
            bgHex="#FDF3F5"
            borderHex="#C9A24D"
            accentHex="#B54D69"
            textHex="#3A2229"
            onClick={() => onSelect && onSelect('mehendi')}
          />

          {/* Perimeter glowing diyas */}
          {[-2.8, 0, 2.8].map((x, idx) => (
            <BrassDiya
              key={`meh_diya_${idx}`}
              position={[x, 0.02, 3.3]}
              nightFactorRef={nightFactorRef}
            />
          ))}
        </group>
      </FloatingCircularPlatform>
    </group>
  );
}
