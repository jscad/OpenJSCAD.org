import { SweepEvent } from './sweepEvent.js';
/**
 * Divide the given segment at the given point, push the parts on the given queue.
 * @param {SweepEvent} segment
 * @param {Array.<Number>} point
 * @param {Queue} queue
 * @return {Queue} given queue
 */
export declare const divideSegment: (segment: SweepEvent, point: Array<number>, queue: Queue) => Queue;
