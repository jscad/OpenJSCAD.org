/**
 * Apply various modifications in proper order to produce a generalized geometry.
 * @param {object} options - options for modifications
 * @param {boolean} [options.snap=false] the geometries should be snapped to epsilons
 * @param {boolean} [options.simplify=false] the geometries should be simplified
 * @param {boolean} [options.triangulate=false] the geometries should be triangulated
 * @param {...Object} geometries - the geometries to generalize
 * @return {Object|Array} the modified geometry, or a list of modified geometries
 * @alias module:modeling/modifiers.generalize
 */
export declare const generalize: (options: {
    snap?: boolean;
    simplify?: boolean;
    triangulate?: boolean;
}, ...geometries: any[]) => any | any[];
