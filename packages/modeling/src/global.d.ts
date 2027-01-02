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
