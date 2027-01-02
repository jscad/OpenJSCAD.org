declare const DEFAULT_COMPARE: (a: any, b: any) => -1 | 0 | 1;
declare class Node {
    key: any;
    data: any;
    left: any;
    right: any;
    next: any;
    constructor(key: any, data: any);
}
export declare class Tree {
    comparator: typeof DEFAULT_COMPARE;
    _root: any;
    constructor(comparator?: typeof DEFAULT_COMPARE);
    /**
     * Inserts a key, allows duplicates
     */
    insert(key: any, data: any): any;
    /**
     * @param {Key} key
     * @return {Node|null}
     */
    remove(key: Key): Node | null;
    /**
     * Deletes i from the tree if it's there
     */
    _remove(key: any): any;
    find(key: any): any;
    minNode(t?: any): any;
    maxNode(t?: any): any;
    next(node: any): any;
    prev(node: any): any;
}
export {};
