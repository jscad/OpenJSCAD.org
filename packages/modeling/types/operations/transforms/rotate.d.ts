/**
 * Rotate the given objects using the given options.
 * @param {Vec2|Vec3|Array<number>} angles - angle (RADIANS) of rotations about X, Y, and Z axis
 * @param {...any} objects - the objects to rotate
 * @return {any} the rotated object, or a list of rotated objects
 * @alias module:modeling/transforms.rotate
 *
 * @example
 * const newSphere = rotate([TAU / 8, 0, 0], sphere())
 */
export declare const rotate: (angles: Vec2 | Vec3 | Array<number>, ...objects: any[]) => any;
/**
 * Rotate the given objects about the X axis, using the given options.
 * @param {number} angle - angle (RADIANS) of rotations about X
 * @param {...any} objects - the objects to rotate
 * @return {any} the rotated object, or a list of rotated objects
 * @alias module:modeling/transforms.rotateX
 */
export declare const rotateX: (angle: number, ...objects: any[]) => any;
/**
 * Rotate the given objects about the Y axis, using the given options.
 * @param {number} angle - angle (RADIANS) of rotations about Y
 * @param {...any} objects - the objects to rotate
 * @return {any} the rotated object, or a list of rotated objects
 * @alias module:modeling/transforms.rotateY
 */
export declare const rotateY: (angle: number, ...objects: any[]) => any;
/**
 * Rotate the given objects about the Z axis, using the given options.
 * @param {number} angle - angle (RADIANS) of rotations about Z
 * @param {...any} objects - the objects to rotate
 * @return {any} the rotated object, or a list of rotated objects
 * @alias module:modeling/transforms.rotateZ
 */
export declare const rotateZ: (angle: number, ...objects: any[]) => any;
