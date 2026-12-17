/**
 * Replaceable placeholder configuration for the un-uploaded reference video.
 * Do not invent video contents here; update once the user uploads reference.mp4.
 */
export const REFERENCE_VIDEO_CONFIG = {
  available: false,
  expectedPaths: ['/reference/reference.mp4', '/videos/reference.mp4'],
  statusNote:
    'Reference video intentionally not uploaded yet. Modular 3D scenes follow the written specification and can be fine-tuned once uploaded.',
};
