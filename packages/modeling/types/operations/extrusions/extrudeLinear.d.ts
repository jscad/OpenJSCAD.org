/**
 * Extrude the given geometry in an upward linear direction using the given options.
 *
 * Accepts path2 or geom2 objects as input. Paths must be closed.
 *
 * @param {Object} [options] - options for extrude
 * @param {number} [options.height=1] - the height of the extrusion
 * @param {number} [options.twistAngle=0] - the final rotation (RADIANS) about the origin of the shape (if any)
 * @param {number} [options.twistSteps=1] - the resolution of the twist about the axis (if any)
 * @param {boolean} [options.repair=true] - repair gaps in the geometry
 * @param {...any} objects - the geometries to extrude
 * @return {Geom3|Array<Geom3>} the extruded geometry, or a list of extruded geometry
 * @alias module:modeling/extrusions.extrudeLinear
 *
 * @example
 * let myshape = extrudeLinear({height: 10}, rectangle({size: [20, 25]}))
 */
export declare const extrudeLinear: (options?: {
    height?: number;
    twistAngle?: number;
    twistSteps?: number;
    repair?: boolean;
}, ...objects: any[]) => Geom3 | Array<Geom3>;
