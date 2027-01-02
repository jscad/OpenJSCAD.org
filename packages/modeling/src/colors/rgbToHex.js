import { flatten } from '../utils/flatten.js'

/**
 * Convert the given RGB color values to CSS color notation (string)
 * @see https://www.w3.org/TR/css-color-3/
 *
 * @param {...number|Array<number>} values - RGB or RGBA color values
 * @returns {string} CSS color notation
 * @alias module:modeling/colors.rgbToHex
 */
export const rgbToHex = (...values) => {
  const rgb = flatten(values)
  if (rgb.length < 3) throw new Error('values must contain R, G and B values')

  const r = rgb[0] * 255
  const g = rgb[1] * 255
  const b = rgb[2] * 255

  let s = `#${Number(0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).substring(1, 7)}`

  if (rgb.length > 3) {
    // convert alpha to opacity
    s = s + Number(rgb[3] * 255).toString(16)
  }
  return s
}
