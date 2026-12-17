import * as THREE from 'three';

/**
 * Keyframes for the continuous 3D camera flight across all 8 chapters.
 * Each point defines [scrollProgress, camPos, lookAtPos, fov].
 */
export const CAMERA_KEYFRAMES = [
  { t: 0.0, pos: [0, 12.2, 46], target: [0, 3.4, 0], fov: 46 },
  { t: 0.12, pos: [0, 6.2, 34], target: [0, 3.8, 8], fov: 45 },
  { t: 0.22, pos: [0.8, 4.3, 28.5], target: [0, 3.6, 17.5], fov: 44 },
  { t: 0.34, pos: [-14.2, 4.9, 8.8], target: [-20, 2.9, -6], fov: 45 },
  { t: 0.47, pos: [14.2, 4.9, 3.2], target: [20, 2.9, -12], fov: 45 },
  { t: 0.60, pos: [2.2, 5.4, -18.5], target: [0, 3.5, -34], fov: 46 },
  { t: 0.74, pos: [0, 4.4, -49.2], target: [0, 3.4, -64], fov: 44 },
  { t: 0.85, pos: [0.8, 3.25, -55.4], target: [0, 3.1, -64], fov: 40 },
  { t: 0.94, pos: [0, 4.2, -79.8], target: [0, 3.3, -92], fov: 42 },
  { t: 1.0, pos: [0, 3.65, -83.4], target: [0, 3.35, -92], fov: 40 },
];

const _p0 = new THREE.Vector3();
const _p1 = new THREE.Vector3();
const _t0 = new THREE.Vector3();
const _t1 = new THREE.Vector3();

/**
 * Smoothly interpolates camera position, lookAt target, and FOV for normalized scroll progress [0..1],
 * applying subtle mouse parallax and breathing motion.
 */
export function evaluateCameraRig(progress, pointer, elapsedTime, isMobile, outPos, outTarget) {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);

  let lower = CAMERA_KEYFRAMES[0];
  let upper = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (clamped >= CAMERA_KEYFRAMES[i].t && clamped <= CAMERA_KEYFRAMES[i + 1].t) {
      lower = CAMERA_KEYFRAMES[i];
      upper = CAMERA_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(upper.t - lower.t, 0.0001);
  const rawAlpha = THREE.MathUtils.clamp((clamped - lower.t) / span, 0, 1);
  // Smoothstep quintic easing for cinematic continuity
  const alpha = rawAlpha * rawAlpha * rawAlpha * (rawAlpha * (rawAlpha * 6 - 15) + 10);

  _p0.set(...lower.pos);
  _p1.set(...upper.pos);
  _t0.set(...lower.target);
  _t1.set(...upper.target);

  outPos.lerpVectors(_p0, _p1, alpha);
  outTarget.lerpVectors(_t0, _t1, alpha);

  // Subtle mouse parallax & gentle cinematic hover
  const parallaxStrength = isMobile ? 0.35 : 1.05;
  outPos.x += pointer.x * parallaxStrength + Math.sin(elapsedTime * 0.35) * 0.14;
  outPos.y += pointer.y * (parallaxStrength * 0.45) + Math.cos(elapsedTime * 0.45) * 0.09;

  if (isMobile) {
    // Pull back slightly on narrow viewports so full floating platforms stay framed
    outPos.z += 2.6;
    outPos.y += 0.6;
  }

  return THREE.MathUtils.lerp(lower.fov, upper.fov, alpha) + (isMobile ? 6 : 0);
}
