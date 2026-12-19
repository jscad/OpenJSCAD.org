import type { Vec3 } from '../maths/vec3/type.d.ts'

export type BoundingBox = [Vec3, Vec3]
export type BoundingSphere = [Vec3, number]

export interface Metrics {
  epsilon: number
  spacing: number
  minX: number
  maxX: number
  minY: number
  maxY: number
  minZ: number
  maxZ: number
}
