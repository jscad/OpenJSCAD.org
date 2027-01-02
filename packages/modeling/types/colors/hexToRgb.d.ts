/**
 * Converts CSS color notations (string of hex values) to RGB values.
 *
 * @see https://www.w3.org/TR/css-color-3/
 * @param {String} notation - color notation
 * @return {Array} RGB color values
 * @alias module:modeling/colors.hexToRgb
 *
 * @example
 * let mySphere = colorize(hexToRgb('#000080'), sphere()) // navy blue
 */
export declare const hexToRgb: (notation: string) => any[];
