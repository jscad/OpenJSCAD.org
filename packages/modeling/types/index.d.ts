/**
 * @module modeling
 */
export * from './global.js';
export * from './colors/index.js';
export * from './curves/index.js';
export * from './geometries/index.js';
export * from './maths/index.js';
export * from './measurements/index.js';
export * from './primitives/index.js';
export * from './text/index.js';
export * from './utils/index.js';
export * from './operations/booleans/index.js';
export * from './operations/extrusions/index.js';
export * from './operations/hulls/index.js';
export * from './operations/minkowski/index.js';
export * from './operations/modifiers/index.js';
export * from './operations/offsets/index.js';
export * from './operations/transforms/index.js';
export * as colors from './colors/index.js';
export * as curves from './curves/index.js';
import { geom2, geom3, path2, poly2, poly3 } from './geometries/index.js';
export declare const geometries: {
    geom2: {
        clone: typeof geom2.clone;
        fromPoints: typeof geom2.fromPoints;
        fromSides: typeof geom2.fromSides;
        isA: typeof geom2.isA;
        reverse: typeof geom2.reverse;
        toOutlines: typeof geom2.toOutlines;
        toPoints: typeof geom2.toPoints;
        toSides: typeof geom2.toSides;
        toString: typeof geom2.toString;
        transform: typeof geom2.transform;
        validate: typeof geom2.validate;
        create: (sides: any) => import("./geometries/geom2/create.js").Geom2;
    };
    geom3: typeof geom3;
    path2: typeof path2;
    poly2: typeof poly2;
    poly3: {
        clone: typeof poly3.clone;
        create: typeof poly3.create;
        fromVerticesAndPlane: typeof poly3.fromVerticesAndPlane;
        invert: typeof poly3.invert;
        isA: typeof poly3.isA;
        isConvex: typeof poly3.isConvex;
        measureArea: typeof poly3.measureArea;
        measureBoundingBox: typeof poly3.measureBoundingBox;
        measureBoundingSphere: typeof poly3.measureBoundingSphere;
        measureBoundingSphereAndCache: typeof poly3.measureBoundingSphereAndCache;
        measureSignedVolume: typeof poly3.measureSignedVolume;
        plane: typeof poly3.plane;
        toVertices: typeof poly3.toVertices;
        toString: typeof poly3.toString;
        transform: typeof poly3.transform;
        validate: typeof poly3.validate;
        fromPoints: (points: any) => import("./geometries/poly3/create.js").Poly3;
        fromPointsAndPlane: typeof poly3.fromVerticesAndPlane;
        toPoints: typeof poly3.toVertices;
    };
};
export * as maths from './maths/index.js';
export * as measurements from './measurements/index.js';
export * as primitives from './primitives/index.js';
export * as text from './text/index.js';
export * as booleans from './operations/booleans/index.js';
import * as extrusion from './operations/extrusions/index.js';
import * as offsets from './operations/offsets/index.js';
export declare const extrusions: {
    extrudeFromSlices: typeof extrusion.extrudeFromSlices;
    extrudeLinear: typeof extrusion.extrudeLinear;
    extrudeRotate: typeof extrusion.extrudeRotate;
    extrudeHelical: typeof extrusion.extrudeHelical;
    project: typeof extrusion.project;
    extrudeRectangular: (opt: any, geom: any) => import("./geometries/geom3/create.js").Geom3[] | import("./geometries/geom3/create.js").Geom3;
    slice: any;
};
export * as hulls from './operations/hulls/index.js';
export * as modifiers from './operations/modifiers/index.js';
export declare const expansions: {
    offset: typeof offsets.offset;
    offsetFromPoints: typeof offsets.offsetFromPoints;
    expand: typeof offsets.offset;
};
export * as transforms from './operations/transforms/index.js';
export * as utils from './utils/index.js';
