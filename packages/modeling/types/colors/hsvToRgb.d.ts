/**
 * Converts HSV color values to RGB color values.
 *
 * @see http://en.wikipedia.org/wiki/HSV_color_space.
 * @param {...Number|Array} values - HSV or HSVA color values
 * @return {Array} RGB or RGBA color values
 * @alias module:modeling/colors.hsvToRgb
 *
 * @example
 * let mySphere = colorize(hsvToRgb([0.9166666666666666, 1, 1]), sphere())
 */
export declare const hsvToRgb: (...values: (number | any[])[]) => any[];
