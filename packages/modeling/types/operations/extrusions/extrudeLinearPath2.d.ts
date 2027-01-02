/**
 * Extrude the given geometry using the given options.
 *
 * @param {Object} options - options for extrude
 * @param {Vec3} [options.offset] - the direction of the extrusion as a 3D vector
 * @param {number} [options.twistAngle] - the final rotation (RADIANS) about the origin
 * @param {number} [options.twistSteps] - the number of steps created to produce the twist (if any)
 * @param {Path2} geometry - the geometry to extrude
 * @returns {Geom3} the extruded 3D geometry
*/
export declare const extrudeLinearPath2: (options: {
    offset?: Vec3;
    twistAngle?: number;
    twistSteps?: number;
}, geometry: Path2) => Geom3;
