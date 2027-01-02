export declare class Node {
    i: any;
    x: any;
    y: any;
    prev: any;
    next: any;
    z: any;
    prevZ: any;
    nextZ: any;
    steiner: boolean;
    constructor(i: any, x: any, y: any);
}
export declare const insertNode: (i: any, x: any, y: any, last: any) => Node;
export declare const removeNode: (p: any) => void;
