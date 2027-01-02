export type VectorLine = {
    /**
     * - sum of character width and letter spacing
     */
    width: number;
    /**
     * - maximum height of character heights
     */
    height: number;
    /**
     * - list of vector characters
     */
    characters: any[];
};
/**
 * Construct an array of character segments from an ascii string whose characters code is between 31 and 127,
 * if one character is not supported it is replaced by a question mark.
 * @param {Object} options - options for text construction
 * @param {Number} [options.xOffset=0] - x offset
 * @param {Number} [options.yOffset=0] - y offset
 * @param {Number} [options.font=simplex] - single line simplex font definition
 * @param {Number} [options.height=14] - height of requested characters (uppercase height), i.e. font height in points
 * @param {Number} [options.lineSpacing=30/14] - line spacing expressed as a percentage of height
 * @param {Number} [options.letterSpacing=0] - extra letter spacing, expressed as a proportion of height, i.e. like CSS em
 * @param {String} [options.align='left'] - multi-line text alignment: left, center, right
 * @param {Number} [options.extrudeOffset=0] - width of the extrusion that will be applied (manually) after the creation of the character
 * @param {String} text - ascii string
 * @returns {Array} list of vector line objects, where each line contains a list of VectorChar objects
 * @alias module:modeling/text.vectorText
 *
 * @example
 * let mylines = vectorText({ yOffset: -50 }, 'JSCAD')
 */
export declare const vectorText: (options: {
    xOffset?: number;
    yOffset?: number;
    font?: number;
    height?: number;
    lineSpacing?: number;
    letterSpacing?: number;
    align?: string;
    extrudeOffset?: number;
}, text: string) => any[];
