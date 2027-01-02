export declare const VISIBLE = 0;
export declare const NON_CONVEX = 1;
export declare const DELETED = 2;
export declare class Face {
    normal: import("../../../maths/vec3/create.js").Vec3;
    centroid: import("../../../maths/vec3/create.js").Vec3;
    offset: number;
    outside: any;
    mark: number;
    edge: any;
    nVertices: number;
    area: number;
    constructor();
    getEdge(i: any): any;
    computeNormal(): void;
    computeNormalMinArea(minArea: any): void;
    computeCentroid(): void;
    computeNormalAndCentroid(minArea: any): void;
    distanceToPlane(point: any): number;
    /**
     * @private
     *
     * Connects two edges assuming that prev.head().point === next.tail().point
     *
     * @param {HalfEdge} prev
     * @param {HalfEdge} next
     */
    private connectHalfEdges;
    mergeAdjacentFaces(adjacentEdge: any, discardedFaces: any): any;
    collectIndices(): any[];
    static createTriangle(v0: any, v1: any, v2: any, minArea?: number): Face;
}
