/**
 * Extrude the given geometry using the given options.
 *
 * @param {Object} options - options for extrude
 * @param {Vec3} [options.offset=[0, 0, 1]] - the direction of the extrusion as a 3D vector
 * @param {number} [options.twistAngle=0] - the final rotation (RADIANS) about the origin
 * @param {number} [options.twistSteps=12] - the number of steps created to produce the twist (if any)
 * @param {boolean} [options.repair=true] - repair gaps in the geometry
 * @param {Geom2} geometry - the geometry to extrude
 * @returns {Geom3} the extruded 3D geometry
 */
export declare const extrudeLinearGeom2: (options: {
    offset?: Vec3;
    twistAngle?: number;
    twistSteps?: number;
    repair?: boolean;
}, geometry: Geom2) => Geom3;
