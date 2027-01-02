/**
 * Construct an arc in two dimensional space where all points are at the same distance from the center.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec2} [options.center=[0, 0]] - center of arc
 * @param {number} [options.radius=1] - radius of arc
 * @param {number} [options.startAngle=0] - starting angle of the arc, in radians
 * @param {number} [options.endAngle=TAU] - ending angle of the arc, in radians
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @param {boolean} [options.makeTangent=false] - adds line segments at both ends of the arc to ensure that the gradients at the edges are tangent
 * @returns {Path2} new 2D path
 * @alias module:modeling/primitives.arc
 *
 * @example
 * let myshape = arc({ center: [-1, -1], radius: 2, endAngle: (TAU / 4) })
 */
export declare const arc: (options?: {
    center?: Vec2;
    radius?: number;
    startAngle?: number;
    endAngle?: number;
    segments?: number;
    makeTangent?: boolean;
}) => Path2;
