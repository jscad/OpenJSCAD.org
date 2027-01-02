/**
 * Center the given objects using the given options.
 * @param {Object} [options] - options for centering
 * @param {Array<boolean>} [options.axes=[true, true, true]] - axis of which to center, true or false
 * @param {Vec2|Vec3|Array<number>} [options.relativeTo=[0, 0, 0]] - relative point of which to center the objects
 * @param {...any} objects - the objects to center
 * @return {any} the centered object, or a list of centered objects
 * @alias module:modeling/transforms.center
 *
 * @example
 * let myshape = center({axes: [true, false, false]}, sphere()) // center about the X axis
 */
export declare const center: (options?: {
    axes?: Array<boolean>;
    relativeTo?: Vec2 | Vec3 | Array<number>;
}, ...objects: any[]) => any;
/**
 * Center the given objects about the X axis.
 * @param {...any} objects - the objects to center
 * @return {any} the centered object, or a list of centered objects
 * @alias module:modeling/transforms.centerX
 */
export declare const centerX: (...objects: any[]) => any;
/**
 * Center the given objects about the Y axis.
 * @param {...any} objects - the objects to center
 * @return {any} the centered object, or a list of centered objects
 * @alias module:modeling/transforms.centerY
 */
export declare const centerY: (...objects: any[]) => any;
/**
 * Center the given objects about the Z axis.
 * @param {...any} objects - the objects to center
 * @return {any} the centered object, or a list of centered objects
 * @alias module:modeling/transforms.centerZ
 */
export declare const centerZ: (...objects: any[]) => any;
