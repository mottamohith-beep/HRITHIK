import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

import { evaluateCameraRig } from '../animations/cameraAnimations';
import { computeEnvironmentState } from '../animations/environmentTransitions';
import { getWaterNormalTexture } from '../assets/textures/proceduralTextures';
import { FloatingLotus } from './shared/IndianDecorations';
import { FloatingPalaceScene } from './FloatingPalace/FloatingPalaceScene';
import { GrandEntranceScene } from './GrandEntrance/GrandEntranceScene';
import { MehendiStageScene } from './MehendiStage/MehendiStageScene';
import { HaldiStageScene } from './HaldiStage/HaldiStageScene';
import { WeddingStageScene } from './WeddingStage/WeddingStageScene';
import { NightEnvironmentScene } from './NightEnvironment/NightEnvironmentScene';
import { CoupleScene } from './CoupleScene/CoupleScene';
import { InvitationScene } from './InvitationScene/InvitationScene';

/**
 * Endless reflective water plane that transitions smoothly from sunlit azure to deep night indigo.
 */
function ReflectiveLake({ envStateRef, highQuality }) {
  const normalMap = useMemo(() => getWaterNormalTexture(), []);
  const matRef = useRef();

  useFrame((_, delta) => {
    normalMap.offset.x = (normalMap.offset.x + delta * 0.014) % 1;
    normalMap.offset.y = (normalMap.offset.y + delta * 0.01) % 1;

    if (matRef.current) {
      matRef.current.color.lerp(envStateRef.current.waterColor, 0.08);
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -40]} receiveShadow>
      <planeGeometry args={[320, 320]} />
      {highQuality ? (
        <MeshReflectorMaterial
          ref={matRef}
          blur={[240, 80]}
          resolution={512}
          mixBlur={0.75}
          mixStrength={1.65}
          roughness={0.22}
          depthScale={0.5}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#5AA7D6"
          metalness={0.55}
          mirror={0.72}
          normalMap={normalMap}
          normalScale={[0.25, 0.25]}
        />
      ) : (
        <meshStandardMaterial
          ref={matRef}
          color="#5AA7D6"
          roughness={0.14}
          metalness={0.75}
          normalMap={normalMap}
          normalScale={[0.22, 0.22]}
        />
      )}
    </mesh>
  );
}

/**
 * Distributed pond of interactive floating lotus flowers across the world.
 */
function LotusField() {
  const lotuses = useMemo(
    () => [
      { pos: [-7.5, 0.05, 22], scale: 1.15, color: '#F7C2CD', seed: 0.4 },
      { pos: [6.8, 0.05, 24], scale: 1.0, color: '#FCE2E8', seed: 1.2 },
      { pos: [-11.5, 0.05, 11], scale: 1.3, color: '#F5B3C2', seed: 2.1 },
      { pos: [11.2, 0.05, 12], scale: 1.1, color: '#F9D1DA', seed: 3.0 },
      { pos: [-13, 0.05, -2], scale: 1.2, color: '#F6B8C6', seed: 0.8 },
      { pos: [13, 0.05, -4], scale: 1.25, color: '#FCE5EB', seed: 1.7 },
      { pos: [-9, 0.05, -24], scale: 1.1, color: '#F7C2CD', seed: 2.6 },
      { pos: [8.5, 0.05, -26], scale: 1.2, color: '#FCE2E8', seed: 3.4 },
      { pos: [-10, 0.05, -52], scale: 1.3, color: '#F8D4DD', seed: 4.1 },
      { pos: [10.5, 0.05, -54], scale: 1.2, color: '#F5B3C2', seed: 5.0 },
      { pos: [-7.5, 0.05, -78], scale: 1.15, color: '#FCE2E8', seed: 1.9 },
      { pos: [7.8, 0.05, -80], scale: 1.25, color: '#F7C2CD', seed: 2.9 },
      { pos: [-6.5, 0.05, -96], scale: 1.1, color: '#F8D4DD', seed: 3.7 },
      { pos: [6.5, 0.05, -95], scale: 1.15, color: '#F5B3C2', seed: 4.6 },
    ],
    []
  );

  return (
    <group>
      {lotuses.map((l, idx) => (
        <FloatingLotus
          key={idx}
          position={l.pos}
          scale={l.scale}
          petalColor={l.color}
          seed={l.seed}
        />
      ))}
    </group>
  );
}

/**
 * Orchestrates camera motion, parallax, lighting, and Day-to-Night atmosphere every frame.
 */
function WorldController({ scrollProxy, envStateRef, nightFactorRef, isMobile }) {
  const { camera, scene } = useThree();
  const dirLightRef = useRef();
  const ambLightRef = useRef();
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const currentTarget = useMemo(() => new THREE.Vector3(0, 3.4, 0), []);
  const smoothPointer = useMemo(() => ({ x: 0, y: 0 }), []);

  useEffect(() => {
    scene.fog = new THREE.FogExp2('#B5DFF6', 0.0068);
  }, [scene]);

  useFrame((state, delta) => {
    const progress = scrollProxy.progress;
    const elapsed = state.clock.elapsedTime;

    // Damp pointer parallax
    smoothPointer.x = THREE.MathUtils.lerp(smoothPointer.x, state.pointer.x, 0.06);
    smoothPointer.y = THREE.MathUtils.lerp(smoothPointer.y, state.pointer.y, 0.06);

    const targetFov = evaluateCameraRig(
      progress,
      smoothPointer,
      elapsed,
      isMobile,
      desiredPos,
      desiredTarget
    );

    const lerpRate = Math.min(1, delta * 4.5);
    camera.position.lerp(desiredPos, lerpRate);
    currentTarget.lerp(desiredTarget, lerpRate);
    camera.lookAt(currentTarget);

    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, lerpRate);
      camera.updateProjectionMatrix();
    }

    // Update Day-to-Night state
    const env = computeEnvironmentState(progress, envStateRef.current);
    envStateRef.current = env;
    nightFactorRef.current = env.nightFactor;

    if (scene.fog) {
      scene.fog.color.copy(env.fogColor);
      scene.fog.density = THREE.MathUtils.lerp(0.0062, 0.0092, env.nightFactor);
    }

    if (dirLightRef.current) {
      dirLightRef.current.color.copy(env.keyLightColor);
      dirLightRef.current.intensity = env.keyLightIntensity;
    }
    if (ambLightRef.current) {
      ambLightRef.current.intensity = env.ambientIntensity;
    }
  });

  return (
    <>
      <ambientLight ref={ambLightRef} intensity={0.95} color="#FFF8EE" />
      <hemisphereLight args={['#9FD4F7', '#DFC69C', 0.55]} />
      <directionalLight
        ref={dirLightRef}
        position={[24, 34, 22]}
        intensity={1.9}
        color="#FFF5DF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={160}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
      />
    </>
  );
}

/**
 * Main continuous 3D Canvas housing all 7 scenes of the floating wedding world.
 */
export function WorldCanvas({
  scrollProxy,
  highQuality = true,
  isMobile = false,
  onSelectSection,
  onConfirmRSVP,
  onDeclineRSVP,
  onViewDetails,
  rsvpStatus,
  onWebGLError,
}) {
  const nightFactorRef = useRef(0);
  const envStateRef = useRef(computeEnvironmentState(0));

  return (
    <div className="fixed inset-0 z-0 pointer-events-auto">
      <Canvas
        shadows={highQuality}
        dpr={highQuality ? [1, 2] : [1, 1.25]}
        camera={{ position: [0, 12.2, 46], fov: 46, near: 0.2, far: 380 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            if (onWebGLError) onWebGLError();
          });
        }}
      >
        <WorldController
          scrollProxy={scrollProxy}
          envStateRef={envStateRef}
          nightFactorRef={nightFactorRef}
          isMobile={isMobile}
        />

        {/* Procedural Local HDRI Reflection Environment (zero external network fetches) */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFF2D6"
            position={[10, 12, 10]}
            scale={[18, 10, 1]}
          />
          <Lightformer
            form="circle"
            intensity={1.4}
            color="#9ED4F5"
            position={[-12, 10, -8]}
            scale={[14, 14, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#E8C677"
            position={[0, -6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[20, 20, 1]}
          />
        </Environment>

        {/* Continuous Sky, Clouds, Moon, Stars & Scene 05 Night Mandap */}
        <NightEnvironmentScene
          envStateRef={envStateRef}
          nightFactorRef={nightFactorRef}
          onSelect={onSelectSection}
        />

        {/* Endless Reflective Water */}
        <ReflectiveLake envStateRef={envStateRef} highQuality={highQuality} />

        {/* Interactive Floating Lotus Pond */}
        <LotusField />

        {/* Ambient Floating Gold & Petal Particles */}
        <Sparkles
          count={highQuality ? 95 : 40}
          scale={[75, 18, 140]}
          position={[0, 6, -30]}
          size={2.2}
          speed={0.28}
          opacity={0.7}
          color="#FCE5AA"
        />

        {/* Scene 01: Floating Palace */}
        <FloatingPalaceScene
          position={[0, 1.5, 0]}
          nightFactorRef={nightFactorRef}
          onSelect={onSelectSection}
        />

        {/* Scene 02: Grand Palace Entrance */}
        <GrandEntranceScene
          position={[0, 1.1, 18]}
          nightFactorRef={nightFactorRef}
          onSelect={onSelectSection}
        />

        {/* Scene 03A: Mehendi Platform */}
        <MehendiStageScene
          position={[-20, 1.0, -6]}
          nightFactorRef={nightFactorRef}
          onSelect={onSelectSection}
        />

        {/* Scene 03B: Haldi Platform */}
        <HaldiStageScene
          position={[20, 1.0, -12]}
          nightFactorRef={nightFactorRef}
          onSelect={onSelectSection}
        />

        {/* Scene 03C / Scene 04 Anchor: Wedding Platform */}
        <WeddingStageScene
          position={[0, 1.2, -34]}
          nightFactorRef={nightFactorRef}
          onSelect={onSelectSection}
        />

        {/* Scene 06: 3D Bride & Groom beneath Night Mandap */}
        <CoupleScene position={[0, 2.02, -64.4]} scrollProxy={scrollProxy} />

        {/* Scene 07: Floating Maroon & Gold RSVP Invitation Card */}
        <InvitationScene
          position={[0, 1.4, -92]}
          nightFactorRef={nightFactorRef}
          scrollProxy={scrollProxy}
          onConfirmRSVP={onConfirmRSVP}
          onDeclineRSVP={onDeclineRSVP}
          onViewDetails={onViewDetails}
          rsvpStatus={rsvpStatus}
        />
      </Canvas>
    </div>
  );
}
