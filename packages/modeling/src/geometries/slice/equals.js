import * as vec3 from '../../maths/vec3/index.js'

/**
 * Determine if the given slices have the same contours.
 *
 * @param {Slice} a - the first slice to compare
 * @param {Slice} b - the second slice to compare
 * @returns {boolean} true if the slices are equal
 * @alias module:modeling/slice.equals
 *
 * @example
 * if (slice.equals(sliceA, sliceB)) { ... }
 */
export const equals = (a, b) => {
  if (a.contours.length !== b.contours.length) {
    return false
  }

  const len = a.contours.length
  for (let i = 0; i < len; i++) {
    const aContour = a.contours[i]
    const bContour = b.contours[i]
    if (aContour.length !== bContour.length) {
      return false
    }
    for (let j = 0; j < aContour.length; j++) {
      if (!vec3.equals(aContour[j], bContour[j])) {
        return false
      }
    }
  }

  return true
}
