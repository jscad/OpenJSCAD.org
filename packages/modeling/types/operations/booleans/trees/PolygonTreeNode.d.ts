/**
 * Class PolygonTreeNode
 * Manages hierarchical splits of polygons.
 *
 * At the top is a root node which does not hold a polygon, only child PolygonTreeNodes.
 * Below that are zero or more 'top' nodes; each holds a polygon.
 * The polygons can be in different planes.
 *
 * - `splitByPlane()` splits a node by a plane. If the plane intersects the polygon,
 *   two new child nodes are created holding the split polygon.
 * - `getPolygons()` retrieves the polygons from the node. If for PolygonTreeNode the polygon is split
 *   but the two split parts (child nodes) are still intact, then the unsplit polygon is returned.
 *   This ensures that we can safely split a polygon into many fragments. If the fragments are untouched,
 *   `getPolygons()` will return the original unsplit polygon instead of the fragments.
 * - `remove()` removes a polygon from the node. Once a polygon is removed, the parent polygons are
 *   invalidated since they are no longer intact.
 */
export declare class PolygonTreeNode {
    parent: PolygonTreeNode;
    polygon: import("../../../geometries/poly3/create.js").Poly3;
    /** @type {Array<PolygonTreeNode>} */
    children: Array<PolygonTreeNode>;
    /**
     * Creates a new PolygonTreeNode (or root node when called with no arguments).
     *
     * @param {PolygonTreeNode} [parent] - parent node in the tree
     * @param {Poly3} [polygon] - polygon held by this node
     */
    constructor(parent?: PolygonTreeNode, polygon?: Poly3);
    addPolygons(polygons: any): void;
    remove(): void;
    canSplit(): boolean;
    isRootNode(): boolean;
    invert(): void;
    getPolygon(): import("../../../geometries/poly3/create.js").Poly3;
    getPolygons(result: any): void;
    getPolygonsNew(result: any): void;
    splitByPlaneOld(plane: any, coplanarfrontnodes: any, coplanarbacknodes: any, frontnodes: any, backnodes: any): void;
    splitByPlane(plane: any, coplanarFrontNodes: any, coplanarBackNodes: any, frontNodes: any, backNodes: any): void;
    _splitByPlane(splane: any, coplanarFrontNodes: any, coplanarBackNodes: any, frontNodes: any, backNodes: any): void;
    addChild(polygon: any): PolygonTreeNode;
    _invertSub(): void;
    _invertSubNew(): void;
    _recursivelyInvalidatePolygon(): void;
    clear(): void;
    toString(): string;
}
