// Shared settings for SilhouetteOutline.jsx and InnerOutline.jsx.

export const OUTLINE_CONFIG = Object.freeze({
    // Shrink lines as the camera moves away
    distanceScaling: true,
    // Distance (world units from the camera) where lines are full thickness
    referenceDistance: 20,
    // Thinnest a line can get, as a fraction of its thickness
    minScale: 0.5,
    // > 1 lets lines grow when the camera is closer than referenceDistance
    maxScale: 1,
    // Post-process outline only; overrides the values above
    post: { minScale: 0.3 },
});