import { squaredDistance, vec3 } from 'gl-vec3'

import { boundingBox } from './boundingBox.js'

/*
 * compute diameter of the bounding sphere for the given (geometry) positions
 * @param {Array<number>} center - the center of the geometry
 * @param {Array<number>|Array<Array<number>>|Float32Array} positions - the array/typed array of positions
 * @returns {number|null} the radius of the bounding sphere, or null if positions is empty
 */
export const boundingSphere = (center, positions) => {
  if (positions.length === 0) {
    return null
  }

  if (!center) {
    const box = boundingBox(positions)
    // box[0] & box[1] are the box's min & max
    const result = vec3.create()
    center = vec3.scale(result, vec3.add(result, box[0], box[1]), 0.5)
  }
  const nested = (Array.isArray(positions) && Array.isArray(positions[0]))

  let maxRadiusSq = 0
  const increment = nested ? 1 : 3
  const max = positions.length
  for (let i = 0; i < max; i += increment) {
    if (nested) {
      maxRadiusSq = Math.max(maxRadiusSq, squaredDistance(center, positions[i]))
    } else {
      const position = [positions[i], positions[i + 1], positions[i + 2]]
      maxRadiusSq = Math.max(maxRadiusSq, squaredDistance(center, position))
    }
  }
  return Math.sqrt(maxRadiusSq)
}
