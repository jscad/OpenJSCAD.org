export declare class Queue {
    data: any;
    length: any;
    compare: any;
    constructor(data: any, compare: any);
    push(item: any): void;
    pop(): any;
    peek(): any;
    _up(pos: any): void;
    _down(pos: any): void;
}
