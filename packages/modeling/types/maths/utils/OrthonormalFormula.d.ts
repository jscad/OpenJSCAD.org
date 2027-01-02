export declare class OrthonormalFormula {
    plane: import("../plane/index.js").Plane;
    v: import("../vec3/create.js").Vec3;
    u: import("../vec3/create.js").Vec3;
    planeOrigin: import("../vec3/create.js").Vec3;
    basisMap: Map<any, any>;
    /**
     * Construct the standard basis formula from the given plane.
     * @param {Plane} plane - the plane of which to convert vertices to/from the orthonormal basis
     */
    constructor(plane: Plane);
    /**
     * Convert the basis formula to a projection matrix.
     * @return {Mat4} matrix which can be used to convert 3D vertices to 2D points
     */
    getProjectionMatrix(): Mat4;
    /**
     * Convert the basis formula to an inverse projection matrix.
     * @return {Mat4} matrix which can be used to convert 2D points to 3D vertices
     */
    getInverseProjectionMatrix(): Mat4;
    /**
     * Convert the given 3D vertex to a 2D point which exists in the orthonormal basis
     * @param {Vec3} vertex - 3D vertex which lies within the original basis (set)
     * @return {Vec2} - 2D point which lies within the orthonormal basis
     */
    to2D(vertex: Vec3): Vec2;
    /**
     * Convert the given 2D point to a 3D vertex which exists in the original basis (set)
     * @param {Vec2} point - 2D point which lies within the orthonormal basis
     * @return {Vec3} - 3D vertex which lies within the original basis (set)
     */
    to3D(point: Vec2): Vec3;
}
