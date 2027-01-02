import { flatten } from '../utils/flatten.js'

/**
 * Converts an RGB color value to HSV.
 *
 * @see http://en.wikipedia.org/wiki/HSV_color_space.
 * @param {...number|Array<number>} values - RGB or RGBA color values
 * @returns {Array<number>} HSV or HSVA color values
 * @alias module:modeling/colors.rgbToHsv
 */
export const rgbToHsv = (...values) => {
  const rgb = flatten(values)
  if (rgb.length < 3) throw new Error('values must contain R, G and B values')

  const r = rgb[0]
  const g = rgb[1]
  const b = rgb[2]

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h
  const v = max

  const d = max - min
  const s = max === 0 ? 0 : d / max

  if (max === min) {
    h = 0 // achromatic
  } else {
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
      default:
        h = (r - g) / d + 4
        break
    }
    h /= 6
  }

  if (rgb.length > 3) {
    // add alpha if provided
    const a = rgb[3]
    return [h, s, v, a]
  }
  return [h, s, v]
}
