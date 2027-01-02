/**
 * Converts an RGB color value to HSV.
 *
 * @see http://en.wikipedia.org/wiki/HSV_color_space.
 * @param {...number|Array<number>} values - RGB or RGBA color values
 * @returns {Array<number>} HSV or HSVA color values
 * @alias module:modeling/colors.rgbToHsv
 */
export declare const rgbToHsv: (...values: (number | Array<number>)[]) => Array<number>;
