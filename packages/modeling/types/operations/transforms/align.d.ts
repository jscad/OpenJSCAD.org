/**
 * Align the boundaries of the given geometries using the given options.
 *
 * @param {Object} [options] - options for aligning
 * @param {Array<'center'|'max'|'min'|'none'>} [options.modes=['center', 'center', 'min']] - the point on the geometries to align to for each axis. Valid options are "center", "max", "min", and "none".
 * @param {Array<number|null>} [options.relativeTo=[0, 0, 0]] - The point on each axis on which to align the geometries upon. If the value is null, then the corresponding value from the group's bounding box is used.
 * @param {boolean} [options.grouped=false] - if true, transform all geometries by the same amount, maintaining the relative positions to each other.
 * @param {...any} geometries - the geometries to align
 * @return {any} the aligned geometry, or a list of aligned geometries
 * @alias module:modeling/transforms.align
 *
 * @example
 * let alignedGeometries = align({modes: ['min', 'center', 'none'], relativeTo: [10, null, 10], grouped: true }, geometries)
 */
export declare const align: (options?: {
    modes?: Array<'center' | 'max' | 'min' | 'none'>;
    relativeTo?: Array<number | null>;
    grouped?: boolean;
}, ...geometries: any[]) => any;
