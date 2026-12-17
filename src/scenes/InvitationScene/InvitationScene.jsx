import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { getInvitationCardTexture } from '../../assets/textures/proceduralTextures';
import { WEDDING_INFO } from '../../assets/weddingData';
import { BrassDiya, FloatingCircularPlatform } from '../shared/IndianDecorations';

/**
 * Scene 07 – Floating Maroon & Gold Royal RSVP Invitation Card above reflective water.
 */
export function InvitationScene({
  position = [0, 1.4, -92],
  nightFactorRef,
  scrollProxy,
  onConfirmRSVP,
  onDeclineRSVP,
  onViewDetails,
  rsvpStatus,
}) {
  const cardRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [showCardButtons, setShowCardButtons] = useState(false);

  const cardTexture = useMemo(
    () =>
      getInvitationCardTexture({
        coupleNames: WEDDING_INFO.coupleNames,
        dateText: WEDDING_INFO.dateRange,
        venueText: `${WEDDING_INFO.venueName}, Udaipur`,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const progress = scrollProxy ? scrollProxy.progress : 0;
    const reveal = THREE.MathUtils.smoothstep(progress, 0.86, 0.96);

    const shouldShowButtons = progress > 0.87;
    if (shouldShowButtons !== showCardButtons) {
      setShowCardButtons(shouldShowButtons);
    }

    if (cardRef.current) {
      // Smooth card reveal: rises, unfolds rotation, and floats gently
      const targetY = THREE.MathUtils.lerp(1.2, 2.55, reveal) + Math.sin(t * 0.9) * 0.08;
      cardRef.current.position.y = targetY;

      const targetScale = THREE.MathUtils.lerp(0.65, hovered ? 1.04 : 1.0, reveal);
      cardRef.current.scale.setScalar(targetScale);

      const idleYaw = Math.sin(t * 0.45) * 0.08;
      const pointerTiltX = hovered ? -state.pointer.y * 0.14 : 0;
      const pointerTiltY = hovered ? state.pointer.x * 0.18 : 0;

      cardRef.current.rotation.y = THREE.MathUtils.lerp(
        cardRef.current.rotation.y,
        (1 - reveal) * Math.PI * 0.5 + idleYaw + pointerTiltY,
        0.08
      );
      cardRef.current.rotation.x = THREE.MathUtils.lerp(
        cardRef.current.rotation.x,
        pointerTiltX,
        0.08
      );
    }
  });

  return (
    <group position={position}>
      <FloatingCircularPlatform
        position={[0, 0, 0]}
        radius={6.2}
        height={0.65}
        accentColor="#DFBA67"
        bobSpeed={0.55}
        bobAmount={0.06}
      >
        {/* Warm golden spotlight illuminating the invitation card */}
        <pointLight position={[0, 4.2, 3.2]} color="#FFE2A8" intensity={2.4} distance={16} />

        {/* Levitating Royal Maroon & Gold Invitation Card */}
        <group
          ref={cardRef}
          position={[0, 2.55, 0]}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            if (onConfirmRSVP) onConfirmRSVP();
          }}
        >
          {/* Beveled Gold Outer Frame */}
          <mesh castShadow>
            <boxGeometry args={[3.36, 4.66, 0.12]} />
            <meshStandardMaterial color="#DFBA67" roughness={0.22} metalness={0.88} />
          </mesh>

          {/* Royal Maroon Velvet Back Face */}
          <mesh position={[0, 0, -0.065]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[3.18, 4.48]} />
            <meshStandardMaterial color="#4D0D17" roughness={0.55} metalness={0.15} />
          </mesh>

          {/* High-DPI Gold-Foil Maroon Front Face */}
          <mesh position={[0, 0, 0.066]}>
            <planeGeometry args={[3.18, 4.48]} />
            <meshStandardMaterial
              map={cardTexture}
              roughness={0.34}
              metalness={0.24}
              emissive="#3A0A12"
              emissiveIntensity={0.25}
            />
          </mesh>

          {/* Interactive 3D-anchored Action Buttons beneath the floating card */}
          {showCardButtons && (
            <Html
              position={[0, -2.85, 0.15]}
              center
              distanceFactor={9.5}
              zIndexRange={[30, 0]}
            >
              <div className="flex flex-wrap items-center justify-center gap-2.5 w-[360px] sm:w-[440px] pointer-events-auto select-none">
                <button
                  type="button"
                  onClick={onConfirmRSVP}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#C9A24D] to-[#E5C576] text-[#2B150E] font-medium text-xs tracking-wider uppercase shadow-lg hover:brightness-110 transition cursor-pointer"
                >
                  {rsvpStatus === 'attending' ? 'Attendance Confirmed ✓' : 'Confirm Attendance'}
                </button>
                <button
                  type="button"
                  onClick={onDeclineRSVP}
                  className="px-4 py-2 rounded-full bg-[#3A0911]/90 border border-[#DFBA67]/60 text-[#FBF2E3] font-medium text-xs tracking-wider uppercase shadow-lg hover:bg-[#5B121D] transition cursor-pointer"
                >
                  {rsvpStatus === 'declined' ? 'Declined' : 'Decline Invitation'}
                </button>
                <button
                  type="button"
                  onClick={onViewDetails}
                  className="px-4 py-2 rounded-full bg-[#FBF7F0]/95 border border-[#C9A24D] text-[#3A1E14] font-medium text-xs tracking-wider uppercase shadow-lg hover:bg-white transition cursor-pointer"
                >
                  View Wedding Details
                </button>
              </div>
            </Html>
          )}
        </group>

        {/* Perimeter Brass Diyas & Golden Sparkles */}
        {[-3.2, -1.6, 0, 1.6, 3.2].map((x, idx) => (
          <BrassDiya
            key={`rsvp_diya_${idx}`}
            position={[x, 0.35, 3.6]}
            scale={1.15}
            nightFactorRef={nightFactorRef}
          />
        ))}

        <Sparkles
          count={36}
          scale={[6.5, 4.5, 6.5]}
          position={[0, 2.4, 0]}
          size={2.5}
          speed={0.3}
          color="#F3D17A"
        />
      </FloatingCircularPlatform>
    </group>
  );
}
