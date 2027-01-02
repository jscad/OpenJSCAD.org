export type VectorChar = {
    /**
     * - character width
     */
    width: number;
    /**
     * - character height (uppercase)
     */
    height: number;
    /**
     * - list of 2D paths
     */
    paths: any[];
};
/**
 * Represents a character as an anonymous object containing a list of 2D paths.
 * @typedef {Object} VectorChar
 * @property {number} width - character width
 * @property {number} height - character height (uppercase)
 * @property {Array} paths - list of 2D paths
 */
/**
 * Construct a {@link VectorChar} from an ASCII character whose code is between 31 and 127.
 * If the character is not supported it is replaced by a question mark.
 *
 * @param {Object} options - options for text construction
 * @param {Number} [options.xOffset=0] - x offset
 * @param {Number} [options.yOffset=0] - y offset
 * @param {Number} [options.font=simplex] - single line simplex font definition
 * @param {Number} [options.height=14] - font size/character height (uppercase height)
 * @param {Number} [options.extrudeOffset=0] - width of the extrusion that will be applied (manually) after the creation of the character
 * @param {String} text - ascii character
 * @returns {VectorChar} a new vertor char object
 * @alias module:modeling/text.vectorChar
 *
 * @example
 * let mycharacter = vectorChar({ xOffset: 57 }, 'C')
 */
export declare const vectorChar: (options: {
    xOffset?: number;
    yOffset?: number;
    font?: number;
    height?: number;
    extrudeOffset?: number;
}, text: string) => VectorChar;
