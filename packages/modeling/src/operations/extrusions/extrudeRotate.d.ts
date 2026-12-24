import type { Geom2, Geom3 } from '../../geometries/types.d.ts'
import type { Vec3 } from '../../maths/vec3/index.d.ts'

export interface ExtrudeRotateOptions {
  axis?: Vec3
  angle?: number
  startAngle?: number
  overflow?: 'cap'
  segments?: number;
}

export function extrudeRotate(options: ExtrudeRotateOptions, geometry: Geom2): Geom3
