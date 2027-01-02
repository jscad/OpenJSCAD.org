/**
 * Original source from quickhull3d (https://github.com/mauriciopoppe/quickhull3d)
 * Copyright (c) 2015 Mauricio Poppe
 *
 * Adapted to JSCAD by Jeff Gay
 */
export declare class HalfEdge {
    vertex: any;
    face: any;
    next: any;
    prev: any;
    opposite: any;
    constructor(vertex: any, face: any);
    head(): any;
    tail(): any;
    length(): number;
    lengthSquared(): number;
    setOpposite(edge: any): void;
}
