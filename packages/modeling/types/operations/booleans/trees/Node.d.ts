export declare class Node {
    plane: any;
    front: any;
    back: any;
    polygontreenodes: any[];
    parent: any;
    constructor(parent: any);
    invert(): void;
    clipPolygons(polygonTreeNodes: any, alsoRemoveCoplanarFront: any): void;
    clipTo(bsptree: any, alsoRemoveCoplanarFront: any): void;
    addPolygonTreeNodes(newPolygonTreeNodes: any): void;
}
