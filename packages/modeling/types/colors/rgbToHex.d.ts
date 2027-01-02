/**
 * Convert the given RGB color values to CSS color notation (string)
 * @see https://www.w3.org/TR/css-color-3/
 *
 * @param {...number|Array<number>} values - RGB or RGBA color values
 * @returns {string} CSS color notation
 * @alias module:modeling/colors.rgbToHex
 */
export declare const rgbToHex: (...values: (number | Array<number>)[]) => string;
