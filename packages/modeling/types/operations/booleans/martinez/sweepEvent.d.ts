export declare class SweepEvent {
    /**
     * Is left endpoint?
     * @type {Boolean}
     */
    left: boolean;
    /**
     * @type {Array.<Number>}
     */
    point: Array<number>;
    /**
     * Other edge reference
     * @type {SweepEvent}
     */
    otherEvent: SweepEvent;
    /**
     * Belongs to source or clipping polygon
     * @type {Boolean}
     */
    isSubject: boolean;
    /**
     * Edge contribution type
     * @type {Number}
     */
    type: number;
    /**
     * In-out transition for the sweepline crossing polygon
     * @type {Boolean}
     */
    inOut: boolean;
    /**
     * @type {Boolean}
     */
    otherInOut: boolean;
    /**
     * Previous event in result?
     * @type {SweepEvent}
     */
    prevInResult: SweepEvent;
    /**
     * Type of result transition (0 = not in result, +1 = out-in, -1, in-out)
     * @type {Number}
     */
    resultTransition: number;
    /**
     * @type {Number}
     */
    otherPos: number;
    /**
     * @type {Number}
     */
    outputContourId: number;
    isExteriorRing: boolean;
    /**
     * Sweepline event
     *
     * @class {SweepEvent}
     * @param {Array.<Number>} point
     * @param {boolean} left
     * @param {SweepEvent=} otherEvent
     * @param {boolean} isSubject
     * @param {number} type OPTIONAL
     */
    constructor(point: Array<number>, left: boolean, otherEvent?: SweepEvent | undefined, isSubject: boolean, type?: number);
    /**
     * @param {Array.<Number>} p
     * @return {Boolean}
     */
    isBelow(p: Array<number>): boolean;
    /**
     * @param {Array.<Number>} p
     * @return {Boolean}
     */
    isAbove(p: Array<number>): boolean;
    /**
     * @return {Boolean}
     */
    isVertical(): boolean;
    /**
     * Does event belong to result?
     * @return {Boolean}
     */
    get inResult(): boolean;
}
