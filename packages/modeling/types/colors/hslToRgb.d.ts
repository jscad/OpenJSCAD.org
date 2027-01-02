/**
 * Converts HSL color values to RGB color values.
 *
 * @see http://en.wikipedia.org/wiki/HSL_color_space
 * @param {...number|Array<number>} values - HSL or HSLA color values
 * @returns {Array<number>} RGB or RGBA color values
 * @alias module:modeling/colors.hslToRgb
 *
 * @example
 * let mySphere = colorize(hslToRgb([0.9166666666666666, 1, 0.5]), sphere())
 */
export declare const hslToRgb: (...values: (number | Array<number>)[]) => Array<number>;
