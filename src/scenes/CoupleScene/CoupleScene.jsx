import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Generates a natural flared pleated bridal lehenga skirt silhouette.
 */
function createLehengaGeometry() {
  const pts = [
    new THREE.Vector2(0.14, 0.92),
    new THREE.Vector2(0.19, 0.72),
    new THREE.Vector2(0.32, 0.42),
    new THREE.Vector2(0.46, 0.14),
    new THREE.Vector2(0.52, 0.0),
    new THREE.Vector2(0.0, 0.0),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

/**
 * Scene 06 – 3D Bride and Groom standing beneath the illuminated Night Wedding Mandap.
 * Designed with natural proportions and traditional Indian attire; replaceable via MODEL_REGISTRY.couple.
 */
export function CoupleScene({ position = [0, 2.02, -64.4], scrollProxy }) {
  const coupleRef = useRef();
  const floralRingRef = useRef();
  const lehengaGeo = useMemo(() => createLehengaGeometry(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coupleRef.current) {
      coupleRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.015;
    }
    if (floralRingRef.current) {
      floralRingRef.current.rotation.y = t * 0.18;
    }
  });

  return (
    <group ref={coupleRef} position={position}>
      {/* GROOM (Aarav) - Ivory & Gold Sherwani + Maroon Stole + Safa Turban */}
      <group position={[-0.46, 0, 0]} rotation={[0, 0.18, 0]}>
        {/* Shoes / Trousers */}
        <mesh position={[-0.08, 0.38, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.76, 12]} />
          <meshStandardMaterial color="#F4EAD5" roughness={0.55} />
        </mesh>
        <mesh position={[0.08, 0.38, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.76, 12]} />
          <meshStandardMaterial color="#F4EAD5" roughness={0.55} />
        </mesh>

        {/* Embroidered Ivory Sherwani Coat */}
        <mesh position={[0, 0.98, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.22, 0.68, 16]} />
          <meshStandardMaterial color="#FAF2E3" roughness={0.42} metalness={0.08} />
        </mesh>
        {/* Gold Sherwani Button Placket */}
        <mesh position={[0, 1.04, 0.175]}>
          <boxGeometry args={[0.04, 0.44, 0.02]} />
          <meshStandardMaterial color="#D4AC4B" roughness={0.25} metalness={0.82} />
        </mesh>

        {/* Royal Maroon Velvet Stole / Dupatta */}
        <mesh position={[-0.12, 1.06, 0.06]} rotation={[0.08, 0, 0.18]} castShadow>
          <boxGeometry args={[0.1, 0.56, 0.26]} />
          <meshStandardMaterial color="#681422" roughness={0.58} />
        </mesh>

        {/* Arms (inner hand reaching gently toward bride) */}
        <mesh position={[-0.21, 1.02, 0.02]} rotation={[0, 0, 0.16]} castShadow>
          <cylinderGeometry args={[0.048, 0.042, 0.52, 10]} />
          <meshStandardMaterial color="#FAF2E3" roughness={0.42} />
        </mesh>
        <mesh position={[0.22, 1.0, 0.08]} rotation={[-0.35, 0, -0.32]} castShadow>
          <cylinderGeometry args={[0.048, 0.04, 0.48, 10]} />
          <meshStandardMaterial color="#FAF2E3" roughness={0.42} />
        </mesh>

        {/* Varmala (Rose & Jasmine Wedding Garland) */}
        <mesh position={[0, 1.24, 0.07]} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[0.14, 0.032, 8, 20]} />
          <meshStandardMaterial color="#F2B94B" roughness={0.5} />
        </mesh>

        {/* Neck & Head */}
        <mesh position={[0, 1.38, 0]}>
          <cylinderGeometry args={[0.048, 0.055, 0.12, 10]} />
          <meshStandardMaterial color="#C88D68" roughness={0.58} />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <sphereGeometry args={[0.115, 16, 16]} />
          <meshStandardMaterial color="#C88D68" roughness={0.55} />
        </mesh>

        {/* Royal Cream & Gold Safa (Turban) + Maroon Kalgi Plume */}
        <mesh position={[0, 1.59, 0]} rotation={[0.12, 0, 0]} castShadow>
          <torusGeometry args={[0.105, 0.052, 10, 20]} />
          <meshStandardMaterial color="#F6E8CC" roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.63, 0]} castShadow>
          <sphereGeometry args={[0.11, 14, 10]} />
          <meshStandardMaterial color="#E7C268" roughness={0.35} metalness={0.35} />
        </mesh>
        <mesh position={[0.06, 1.73, 0.07]} rotation={[0.2, 0, -0.25]}>
          <coneGeometry args={[0.028, 0.14, 8]} />
          <meshStandardMaterial color="#7C1829" roughness={0.4} />
        </mesh>
      </group>

      {/* BRIDE (Ananya) - Maroon & Gold Lehenga + Sheer Golden Veil/Dupatta */}
      <group position={[0.46, 0, 0]} rotation={[0, -0.22, 0]}>
        {/* Flared Bridal Lehenga Skirt */}
        <mesh geometry={lehengaGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#731424" roughness={0.46} metalness={0.14} />
        </mesh>
        {/* Gold Zari Hem Border */}
        <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.49, 0.032, 8, 32]} />
          <meshStandardMaterial color="#DFBA62" roughness={0.25} metalness={0.85} />
        </mesh>

        {/* Embroidered Choli Bodice */}
        <mesh position={[0, 1.1, 0]} castShadow>
          <cylinderGeometry args={[0.135, 0.125, 0.34, 14]} />
          <meshStandardMaterial color="#8A1A2D" roughness={0.42} metalness={0.18} />
        </mesh>

        {/* Arms with Golden Chooda Bangles */}
        <mesh position={[0.18, 1.04, 0.02]} rotation={[0, 0, -0.18]} castShadow>
          <cylinderGeometry args={[0.04, 0.035, 0.44, 10]} />
          <meshStandardMaterial color="#CF9673" roughness={0.55} />
        </mesh>
        <mesh position={[-0.18, 1.0, 0.08]} rotation={[-0.35, 0, 0.34]} castShadow>
          <cylinderGeometry args={[0.04, 0.035, 0.42, 10]} />
          <meshStandardMaterial color="#CF9673" roughness={0.55} />
        </mesh>

        {/* Varmala Garland */}
        <mesh position={[0, 1.2, 0.06]} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[0.12, 0.03, 8, 20]} />
          <meshStandardMaterial color="#F7D5DA" roughness={0.5} />
        </mesh>

        {/* Neck & Head */}
        <mesh position={[0, 1.32, 0]}>
          <cylinderGeometry args={[0.042, 0.048, 0.1, 10]} />
          <meshStandardMaterial color="#CF9673" roughness={0.56} />
        </mesh>
        <mesh position={[0, 1.43, 0]} castShadow>
          <sphereGeometry args={[0.105, 16, 16]} />
          <meshStandardMaterial color="#CF9673" roughness={0.55} />
        </mesh>
        {/* Dark hair bun & Gold Maang Tikka */}
        <mesh position={[0, 1.47, -0.05]}>
          <sphereGeometry args={[0.098, 12, 12]} />
          <meshStandardMaterial color="#231815" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.5, 0.095]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshStandardMaterial color="#F5D376" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* Flowing Bridal Veil / Dupatta draped gracefully */}
        <mesh position={[0, 1.15, -0.12]} rotation={[0.14, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.42, 0.85, 16, 1, true, Math.PI * 0.55, Math.PI * 0.9]} />
          <meshStandardMaterial
            color="#E8A5AE"
            emissive="#8A2438"
            emissiveIntensity={0.18}
            transparent
            opacity={0.78}
            roughness={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Floral garland ring & golden shimmer encircling the couple */}
      <group ref={floralRingRef} position={[0, 0.12, 0]}>
        {Array.from({ length: 16 }).map((_, idx) => {
          const angle = (idx / 16) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 1.45, 0.08, Math.sin(angle) * 1.45]}
            >
              <dodecahedronGeometry args={[0.08, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#F4B956' : '#F7CBD4'}
                roughness={0.48}
              />
            </mesh>
          );
        })}
      </group>

      <Sparkles
        count={42}
        scale={[3.2, 2.4, 3.2]}
        position={[0, 1.2, 0]}
        size={2.6}
        speed={0.35}
        color="#F8DC8E"
      />
    </group>
  );
}
