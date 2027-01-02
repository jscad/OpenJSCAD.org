import { Node } from './Node.js';
import { PolygonTreeNode } from './PolygonTreeNode.js';
/**
 * Class Tree
 * The root of a BSP tree.
 *
 * This separate class holds the `PolygonTreeNode` root (`this.polygonTree`),
 * while the actual BSP tree is kept in `this.rootnode`.
 */
export declare class Tree {
    polygonTree: PolygonTreeNode;
    rootnode: Node;
    /**
     * Creates a new BSP tree, optionally populated with initial polygons.
     *
     * @param {Array<Poly3>} [polygons] - initial polygons to add to the tree
     */
    constructor(polygons?: Array<Poly3>);
    invert(): void;
    clipTo(tree: any, alsoRemoveCoplanarFront?: boolean): void;
    allPolygons(): any[];
    addPolygons(polygons: any): void;
    addPolygonsNew(polygons: any): void;
    clear(): void;
    toString(): string;
}
