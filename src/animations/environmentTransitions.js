import * as THREE from 'three';

const DAY_BG = new THREE.Color('#7CC2EC');
const DUSK_BG = new THREE.Color('#C97E6B');
const NIGHT_BG = new THREE.Color('#091326');

const DAY_FOG = new THREE.Color('#B5DFF6');
const DUSK_FOG = new THREE.Color('#D5937B');
const NIGHT_FOG = new THREE.Color('#0E1B34');

const DAY_WATER = new THREE.Color('#5AA7D6');
const NIGHT_WATER = new THREE.Color('#0A172B');

const DAY_CLOUD = new THREE.Color('#FFFBF4');
const DUSK_CLOUD = new THREE.Color('#F3B49C');
const NIGHT_CLOUD = new THREE.Color('#273554');

const DAY_SUN_LIGHT = new THREE.Color('#FFF5DF');
const DUSK_SUN_LIGHT = new THREE.Color('#FF9F5A');
const NIGHT_MOON_LIGHT = new THREE.Color('#9AB9EE');

/**
 * Computes normalized nightFactor [0..1] and duskFactor [0..1] from scroll progress [0..1].
 * Scene 04 Day-to-Night transformation occurs smoothly between progress 0.48 and 0.70.
 */
export function computeEnvironmentState(progress, out = {}) {
  const nightFactor = THREE.MathUtils.smoothstep(progress, 0.48, 0.70);
  // Dusk peaks right in the middle of the transformation (~0.59)
  const duskBell = Math.sin(Math.PI * THREE.MathUtils.clamp((progress - 0.46) / 0.24, 0, 1));
  const duskFactor = Math.max(0, duskBell);

  const bgColor = out.bgColor || new THREE.Color();
  const fogColor = out.fogColor || new THREE.Color();
  const waterColor = out.waterColor || new THREE.Color();
  const cloudColor = out.cloudColor || new THREE.Color();
  const keyLightColor = out.keyLightColor || new THREE.Color();

  // Blend Day -> Dusk -> Night
  if (nightFactor < 0.5) {
    const t = nightFactor * 2;
    bgColor.lerpColors(DAY_BG, DUSK_BG, t);
    fogColor.lerpColors(DAY_FOG, DUSK_FOG, t);
    cloudColor.lerpColors(DAY_CLOUD, DUSK_CLOUD, t);
    keyLightColor.lerpColors(DAY_SUN_LIGHT, DUSK_SUN_LIGHT, t);
  } else {
    const t = (nightFactor - 0.5) * 2;
    bgColor.lerpColors(DUSK_BG, NIGHT_BG, t);
    fogColor.lerpColors(DUSK_FOG, NIGHT_FOG, t);
    cloudColor.lerpColors(DUSK_CLOUD, NIGHT_CLOUD, t);
    keyLightColor.lerpColors(DUSK_SUN_LIGHT, NIGHT_MOON_LIGHT, t);
  }

  waterColor.lerpColors(DAY_WATER, NIGHT_WATER, nightFactor);

  return {
    nightFactor,
    duskFactor,
    starOpacity: THREE.MathUtils.smoothstep(progress, 0.56, 0.72),
    moonElevation: THREE.MathUtils.lerp(-18, 28, THREE.MathUtils.smoothstep(progress, 0.52, 0.74)),
    sunElevation: THREE.MathUtils.lerp(42, -12, nightFactor),
    lanternIntensity: THREE.MathUtils.lerp(0.25, 2.8, nightFactor),
    ambientIntensity: THREE.MathUtils.lerp(0.95, 0.34, nightFactor),
    keyLightIntensity: THREE.MathUtils.lerp(1.9, 0.85, nightFactor),
    bgColor,
    fogColor,
    waterColor,
    cloudColor,
    keyLightColor,
  };
}
