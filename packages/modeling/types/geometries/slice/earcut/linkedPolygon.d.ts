import { Node } from './linkedList.js';
export declare const linkedPolygon: (data: any, start: any, end: any, dim: any, clockwise: any) => any;
export declare const filterPoints: (start: any, end: any) => any;
export declare const cureLocalIntersections: (start: any, triangles: any, dim: any) => any;
export declare const locallyInside: (a: any, b: any) => boolean;
export declare const splitPolygon: (a: any, b: any) => Node;
export declare const isValidDiagonal: (a: any, b: any) => number | boolean;
