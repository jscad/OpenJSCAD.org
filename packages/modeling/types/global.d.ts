/**
 * @typedef {[Vec3, Vec3]} BoundingBox
 * @typedef {[Vec3, number]} BoundingSphere
 *
 * @typedef {Object} Metrics
 * @property {number} epsilon
 * @property {number} spacing
 * @property {number} minX
 * @property {number} maxX
 * @property {number} minY
 * @property {number} maxY
 * @property {number} minZ
 * @property {number} maxZ
 *
 * @typedef {import('./geometries/geom2/create.js').Geom2} Geom2
 * @typedef {import('./geometries/geom3/create.js').Geom3} Geom3
 * @typedef {import('./geometries/path2/create.js').Path2} Path2
 * @typedef {import('./geometries/path3/create.js').Path3} Path3
 * @typedef {import('./geometries/poly2/create.js').Poly2} Poly2
 * @typedef {import('./geometries/poly3/create.js').Poly3} Poly3
 * @typedef {import('./geometries/slice/create.js').Slice} Slice
 *
 * @typedef {import('./maths/line2/create.js').Line2} Line2
 * @typedef {import('./maths/line3/create.js').Line3} Line3
 * @typedef {import('./maths/mat4/create.js').Mat4} Mat4
 * @typedef {import('./maths/plane/index.js').Plane} Plane
 * @typedef {import('./maths/vec2/create.js').Vec2} Vec2
 * @typedef {import('./maths/vec3/create.js').Vec3} Vec3
 * @typedef {import('./maths/vec4/create.js').Vec4} Vec4
 *
 * @typedef {import('./curves/bezier/create.js').Bezier} Bezier
 *
 * @typedef {[number, number, number]} RGB
 * @typedef {[number, number, number, number]} RGBA
 * @typedef {RGB | RGBA} Color
 *
 * @typedef {Geom2 | Geom3 | Path2 | Path3 | Poly3} Geometry
 */
export type BoundingBox = [Vec3, Vec3];
export type BoundingSphere = [Vec3, number];
export type Metrics = {
    epsilon: number;
    spacing: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    minZ: number;
    maxZ: number;
};
export type Geom2 = import('./geometries/geom2/create.js').Geom2;
export type Geom3 = import('./geometries/geom3/create.js').Geom3;
export type Path2 = import('./geometries/path2/create.js').Path2;
export type Path3 = import('./geometries/path3/create.js').Path3;
export type Poly2 = import('./geometries/poly2/create.js').Poly2;
export type Poly3 = import('./geometries/poly3/create.js').Poly3;
export type Slice = import('./geometries/slice/create.js').Slice;
export type Line2 = import('./maths/line2/create.js').Line2;
export type Line3 = import('./maths/line3/create.js').Line3;
export type Mat4 = import('./maths/mat4/create.js').Mat4;
export type Plane = import('./maths/plane/index.js').Plane;
export type Vec2 = import('./maths/vec2/create.js').Vec2;
export type Vec3 = import('./maths/vec3/create.js').Vec3;
export type Vec4 = import('./maths/vec4/create.js').Vec4;
export type Bezier = import('./curves/bezier/create.js').Bezier;
export type RGB = [number, number, number];
export type RGBA = [number, number, number, number];
export type Color = RGB | RGBA;
export type Geometry = Geom2 | Geom3 | Path2 | Path3 | Poly3;
export {};
declare global {
  type BoundingBox = [Vec3, Vec3]
  type BoundingSphere = [Vec3, number]

  interface Metrics {
    epsilon: number
    spacing: number
    minX: number
    maxX: number
    minY: number
    maxY: number
    minZ: number
    maxZ: number
  }

  type Geom2 = import('./geometries/geom2/create.js').Geom2
  type Geom3 = import('./geometries/geom3/create.js').Geom3
  type Path2 = import('./geometries/path2/create.js').Path2
  type Path3 = import('./geometries/path3/create.js').Path3
  type Poly2 = import('./geometries/poly2/create.js').Poly2
  type Poly3 = import('./geometries/poly3/create.js').Poly3
  type Slice = import('./geometries/slice/create.js').Slice

  type Line2 = import('./maths/line2/create.js').Line2
  type Line3 = import('./maths/line3/create.js').Line3
  type Mat4 = import('./maths/mat4/create.js').Mat4
  type Plane = import('./maths/plane/index.js').Plane
  type Vec2 = import('./maths/vec2/create.js').Vec2
  type Vec3 = import('./maths/vec3/create.js').Vec3
  type Vec4 = import('./maths/vec4/create.js').Vec4

  type Bezier = import('./curves/bezier/create.js').Bezier

  type RGB = [number, number, number]
  type RGBA = [number, number, number, number]
  type Color = RGB | RGBA

  type Geometry = Geom2 | Geom3 | Path2 | Path3 | Poly3
}

export {}
