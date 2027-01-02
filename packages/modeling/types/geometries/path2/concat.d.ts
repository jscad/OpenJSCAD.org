/**
 * Concatenate the given paths.
 *
 * If paths contain the same junction point, merge it into one.
 * A concatenation of zero paths is an empty, open path.
 * A concatenation of one closed path to a series of open paths produces a closed path.
 * A concatenation of a path to a closed path is an error.
 *
 * @param {...Path2} paths - the paths to concatenate
 * @returns {Path2} a new path
 * @alias module:modeling/path2.concat
 *
 * @example
 * let newPath = path2.concat(path2.fromPoints({}, [[1, 2]]), path2.fromPoints({}, [[3, 4]]))
 */
export declare const concat: (...paths: Path2[]) => Path2;
