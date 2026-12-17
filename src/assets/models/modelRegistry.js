/**
 * Registry for replaceable Blender GLB/GLTF assets.
 * When `enabled` is false (default), scenes render built-in high-detail procedural 3D geometry.
 */
export const MODEL_REGISTRY = {
  palace: {
    enabled: false,
    url: '/models/palace.glb',
    scale: 1,
  },
  entrance: {
    enabled: false,
    url: '/models/entrance.glb',
    scale: 1,
  },
  mandap: {
    enabled: false,
    url: '/models/mandap.glb',
    scale: 1,
  },
  couple: {
    enabled: false,
    url: '/models/couple.glb',
    scale: 1,
  },
  lotus: {
    enabled: false,
    url: '/models/lotus.glb',
    scale: 1,
  },
};
