/**
 * Project the given 3D geometry on to the given plane.
 *
 * @param {Object} [options] - options for project
 * @param {Vec3} [options.axis=[0, 0, 1]] - the axis of the plane (default is Z axis)
 * @param {Vec3} [options.origin=[0, 0, 0]] - the origin of the plane
 * @param {...Object} objects - the list of 3D geometry to project
 * @returns {Geom2 | Array<Geom2>} the projected 2D geometry, or a list of 2D projected geometry
 * @alias module:modeling/extrusions.project
 *
 * @example
 * let myshape = project({}, sphere({ radius: 20, segments: 5 }))
 */
export declare const project: (options?: {
    axis?: Vec3;
    origin?: Vec3;
}, ...objects: any[]) => Geom2 | Array<Geom2>;
