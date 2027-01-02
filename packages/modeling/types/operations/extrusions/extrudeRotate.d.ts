/**
 * Rotate extrude the given geometry using the given options.
 *
 * @param {Object} options - options for extrusion
 * @param {Vec3} [options.axis=[0.0, 0.0, 1.0]] - axis of rotation (3D vector from the origin)
 * @param {number} [options.angle=TAU] - angle of the extrusion (RADIANS)
 * @param {number} [options.startAngle=0] - start angle of the extrusion (RADIANS)
 * @param {'cap'} [options.overflow='cap'] - what to do with points outside of bounds (+ / - x) :
 * defaults to capping those points to 0 (only supported behaviour for now)
 * @param {number} [options.segments=12] - number of segments of the extrusion
 * @param {Geom2} geometry - the 2D geometry to extrude
 * @returns {Geom3} the extruded geometry
 * @alias module:modeling/extrusions.extrudeRotate
 *
 * @example
 * const myshape = extrudeRotate({segments: 8, angle: TAU / 2}, circle({size: 3, center: [4.0, 0.0]}))
 */
export declare const extrudeRotate: (options: {
    axis?: Vec3;
    angle?: number;
    startAngle?: number;
    overflow?: 'cap';
    segments?: number;
}, geometry: Geom2) => Geom3;
