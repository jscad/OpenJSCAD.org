/**
 * Concatenate the given paths.
 *
 * If both contain the same vertex at the junction, merge it into one.
 * A concatenation of zero paths is an empty, open path.
 * A concatenation of one closed path to a series of open paths produces a closed path.
 * A concatenation of a path to a closed path is an error.
 *
 * @param {...Path3} paths - the paths to concatenate
 * @returns {Path3} a new path
 * @alias module:modeling/path3.concat
 *
 * @example
 * let newPath = path3.concat(path3.fromVertices({}, [[1, 2, 3]]), path3.fromVertices({}, [[4, 5, 6]]))
 */
export declare const concat: (...paths: Path3[]) => Path3;
