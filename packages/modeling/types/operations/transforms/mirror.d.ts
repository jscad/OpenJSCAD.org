/**
 * Mirror the given objects using the given options.
 * @param {Object} [options] - options for mirror
 * @param {Vec2|Vec3|Array<number>} [options.origin=[0, 0, 0]] - the origin of the plane
 * @param {Vec2|Vec3|Array<number>} [options.normal=[0, 0, 1]] - the normal vector of the plane
 * @param {...any} objects - the objects to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirror
 *
 * @example
 * let myshape = mirror({normal: [0, 0, 10]}, cube({center:, radius: [20, 25, 5]}))
 */
export declare const mirror: (options?: {
    origin?: Vec2 | Vec3 | Array<number>;
    normal?: Vec2 | Vec3 | Array<number>;
}, ...objects: any[]) => any;
/**
 * Mirror the given objects about the X axis.
 * @param {...any} objects - the objects to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirrorX
 */
export declare const mirrorX: (...objects: any[]) => any;
/**
 * Mirror the given objects about the Y axis.
 * @param {...any} objects - the geometries to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirrorY
 */
export declare const mirrorY: (...objects: any[]) => any;
/**
 * Mirror the given objects about the Z axis.
 * @param {...any} objects - the geometries to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirrorZ
 */
export declare const mirrorZ: (...objects: any[]) => any;
