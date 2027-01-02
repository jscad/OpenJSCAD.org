/**
 * Determine if the given paths are equal.
 *
 * For closed paths, this includes equality by vertex order rotation.
 *
 * @param {Path3} a - the first path to compare
 * @param {Path3} b - the second path to compare
 * @returns {boolean}
 * @alias module:modeling/path3.equals
 *
 * @example
 * if (path3.equals(pathA, pathB)) { ... }
 */
export declare const equals: (a: Path3, b: Path3) => boolean;
