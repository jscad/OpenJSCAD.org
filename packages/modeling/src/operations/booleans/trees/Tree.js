import { Node } from './Node.js'
import { PolygonTreeNode } from './PolygonTreeNode.js'

/**
 * Class Tree
 * The root of a BSP tree.
 *
 * This separate class holds the `PolygonTreeNode` root (`this.polygonTree`),
 * while the actual BSP tree is kept in `this.rootnode`.
 */
export class Tree {
  /**
   * Creates a new BSP tree, optionally populated with initial polygons.
   *
   * @param {Array<Poly3>} [polygons] - initial polygons to add to the tree
   */
  constructor (polygons) {
    this.polygonTree = new PolygonTreeNode(null, null)
    this.rootnode = new Node(null)
    if (polygons) this.addPolygons(polygons)
  }

  invert () {
    this.polygonTree.invert()
    this.rootnode.invert()
  }

  // Remove all polygons in this tree that are inside the given tree
  clipTo (tree, alsoRemoveCoplanarFront = false) {
    this.rootnode.clipTo(tree.rootnode, alsoRemoveCoplanarFront)
  }

  allPolygons () {
    const result = []
    this.polygonTree.getPolygons(result)
    return result
  }

  addPolygons (polygons) {
    const polygonTreeNodes = new Array(polygons.length)
    for (let i = 0; i < polygons.length; i++) {
      polygonTreeNodes[i] = this.polygonTree.addChild(polygons[i])
    }
    this.rootnode.addPolygonTreeNodes(polygonTreeNodes)
  }

  // NOTE: This version is SLOWER
  addPolygonsNew (polygons) {
    this.polygonTree.addPolygons(polygons)
    this.rootnode.addPolygonTreeNodes(this.polygonTree.children)
  }

  clear () {
    this.polygonTree.clear()
  }

  toString () {
    return 'Tree: ' + this.polygonTree.toString()
  }
}
