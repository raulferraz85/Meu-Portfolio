import { Euler, Quaternion, SkinnedMesh } from 'three'
import type { Object3D } from 'three'
import { AVATAR_MORPHS } from './avatarMotion.ts'
import type { AvatarMotionState } from './avatarMotion.ts'

/** Bind only to the documented controls, preserving every local rest rotation. */
export function createAvatarRig(object: Object3D, mouthAnimation = true) {
  const joint = (name: string, pitch: number, yaw: number, roll: number) => {
    const node = object.getObjectByName(name)
    return node ? { node, rest: node.quaternion.clone(), pitch, yaw, roll } : null
  }
  const neck = joint('Neck', 0.4, 0.36, 0.4)
  const head = joint('Head', 0.6, 0.54, 0.6)
  const joints = [joint('Spine', 0, 0.1, 0), neck, head].filter((entry) => entry !== null)
  const eyes = [joint('Eye_L', 1, 1, 0), joint('Eye_R', 1, 1, 0)].filter((entry) => entry !== null)
  const faces: SkinnedMesh[] = []
  object.traverse((node) => {
    if (node instanceof SkinnedMesh && node.morphTargetDictionary && node.morphTargetInfluences) {
      faces.push(node)
    }
  })
  const euler = new Euler(0, 0, 0, 'YXZ')
  const offset = new Quaternion()

  return {
    rigged: Boolean(neck && head),
    faces,
    apply(motion: AvatarMotionState) {
      for (const { node, rest, pitch, yaw, roll } of joints) {
        offset.setFromEuler(euler.set(motion.pitch * pitch, motion.yaw * yaw, motion.roll * roll, 'YXZ'))
        node.quaternion.copy(rest).multiply(offset)
      }
      for (const { node, rest } of eyes) {
        offset.setFromEuler(euler.set(motion.eyePitch, motion.eyeYaw, 0, 'YXZ'))
        node.quaternion.copy(rest).multiply(offset)
      }
      // The skin and mouth interior are separate SkinnedMeshes under Face.
      for (const mesh of faces) {
        for (const name of AVATAR_MORPHS) {
          const index = mesh.morphTargetDictionary![name]
          if (index !== undefined) mesh.morphTargetInfluences![index] = !mouthAnimation && (name === 'boca_sopro' || name === 'bochechas') ? 0 : motion.morphs[name]
        }
      }
    },
  }
}
