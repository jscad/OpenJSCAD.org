import * as vec2 from '../vec2/index.js'

/**
 * Create a new line in the opposite direction as the given.
 *
 * @param {Line2} out - receiving line
 * @param {Line2} line - line to reverse
 * @returns {Line2} out
 * @alias module:modeling/maths/line2.reverse
 */
export const reverse = (out, line) => {
  out[0] = -line[0]
  out[1] = -line[1]
  out[2] = -line[2]
  return out
}
