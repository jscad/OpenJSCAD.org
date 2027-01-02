/**
 * Flattens and filters out nullish values from the given list of arguments.
 *
 * The arguments can be composed of multiple depths of objects and arrays.
 * The output is a single flat array with no missing values.
 *
 * @param {Array} arr - list of arguments
 * @returns {Array} a flat list of arguments
 * @alias module:modeling/utils.coalesce
 */
export declare const coalesce: (arr: any[]) => any[];
