/**
 * Determine if the given paths are equal.
 *
 * For closed paths, this includes equality under point order rotation.
 *
 * @param {Path2} a - the first path to compare
 * @param {Path2} b - the second path to compare
 * @returns {Boolean}
 * @alias module:modeling/path2.equals
 *
 * @example
 * if (path2.equals(pathA, pathB)) { ... }
 */
export declare const equals: (a: Path2, b: Path2) => boolean;
