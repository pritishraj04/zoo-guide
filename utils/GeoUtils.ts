// Patna Zoo Coordinates (Approximate Bounding Box)
// These need calibration with the actual map image.
export const ZOO_BOUNDS = {
    topLeft: { latitude: 25.6050278, longitude: 85.15255555555557 }, // Example points
    bottomRight: { latitude: 25.599550370745238, longitude: 85.16065158243727 },
};

/**
 * Interpolates a GPS coordinate to a percentage-based map coordinate (0-100).
 * 
 * @param latitude User's latitude
 * @param longitude User's longitude
 * @returns { x: number, y: number } Percentages (0-100) relative to image top-left
 */
export const getMapCoordinates = (latitude: number, longitude: number) => {
    const { topLeft, bottomRight } = ZOO_BOUNDS;

    const latSpan = topLeft.latitude - bottomRight.latitude;
    const longSpan = bottomRight.longitude - topLeft.longitude;

    // Calculate percentage from Top-Left
    // Latitude decreases as we go down (North to South), so (Top - Current) / Span
    const yPercent = ((topLeft.latitude - latitude) / latSpan) * 100;

    // Longitude increases as we go right (West to East), so (Current - Left) / Span
    const xPercent = ((longitude - topLeft.longitude) / longSpan) * 100;

    return { x: xPercent, y: yPercent };
};
