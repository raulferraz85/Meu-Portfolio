import { Box3, Vector3 } from 'three'
import type { Object3D } from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { createAvatarRig } from './avatarRig.ts'

export function createAvatarModel(scene: Object3D, mouthAnimation: boolean) {
  const object = clone(scene)
  // The new export also contains the static high-resolution working copy.
  // Exclude that duplicate from both rendering and automatic framing.
  if (object.getObjectByName('Face')) object.getObjectByName('Face_HD')?.removeFromParent()
  object.updateMatrixWorld(true)
  const bounds = new Box3().setFromObject(object)
  const size = bounds.getSize(new Vector3())
  const center = bounds.getCenter(new Vector3())
  const scale = 2.7 / Math.max(size.y, 0.001)
  return { object, scale, position: center.multiplyScalar(-scale), rig: createAvatarRig(object, mouthAnimation) }
}
