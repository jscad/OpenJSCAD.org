/**
 * Converts an RGB color value to HSL.
 *
 * @see http://en.wikipedia.org/wiki/HSL_color_space.
 * @see http://axonflux.com/handy-rgb-to-hsl-and-rgb-to-hsv-color-model-c
 * @param {...number|Array<number>} values - RGB or RGBA color values
 * @returns {Array<number>} HSL or HSLA color values
 * @alias module:modeling/colors.rgbToHsl
 */
export declare const rgbToHsl: (...values: (number | Array<number>)[]) => Array<number>;
