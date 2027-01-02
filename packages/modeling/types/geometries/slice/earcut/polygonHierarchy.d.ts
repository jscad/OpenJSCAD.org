export declare class PolygonHierarchy {
    plane: import("../../../maths/plane/index.js").Plane;
    v: import("../../../maths/vec3/create.js").Vec3;
    u: import("../../../maths/vec3/create.js").Vec3;
    basisMap: Map<any, any>;
    roots: {
        solid: any;
        holes: any;
    }[];
    /**
     * @param {Slice} slice
     */
    constructor(slice: Slice);
    to2D(vector3: any): import("../../../maths/vec2/create.js").Vec2;
    to3D(vector2: any): any;
}
