import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { Box3, Group, SkinnedMesh, Vector3 } from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import type { AvatarInteraction } from '../../hooks/useAvatarInteraction'
import { stepAvatarMotion } from '../../lib/avatarMotion'
import { createAvatarRig } from '../../lib/avatarRig'

interface AvatarSceneProps {
  interaction: AvatarInteraction
  reducedMotion: boolean
  finePointer: boolean
  active: boolean
  onReady: () => void
  onFailure: () => void
  onReact: () => void
}

export function AvatarScene({ interaction, reducedMotion, finePointer, active, onReady, onFailure, onReact }: AvatarSceneProps) {
  // Blender export: Spine/Neck/Head, independent eyes and five facial shape keys.
  const { scene } = useGLTF('/models/raul-avatar.glb', false, false)
  const pivot = useRef<Group>(null)
  const { gl, invalidate } = useThree()
  const frameCount = useRef(0)
  const model = useMemo(() => {
    const object = clone(scene)
    object.updateMatrixWorld(true)
    const bounds = new Box3().setFromObject(object)
    const size = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3())
    const scale = 2.7 / Math.max(size.y, 0.001)
    return { object, scale, position: center.multiplyScalar(-scale), rig: createAvatarRig(object) }
  }, [scene])

  useEffect(() => {
    const canvas = gl.domElement
    const onContextLost = (event: Event) => { event.preventDefault(); onFailure() }
    canvas.addEventListener('webglcontextlost', onContextLost)
    return () => canvas.removeEventListener('webglcontextlost', onContextLost)
  }, [gl, onFailure])

  useEffect(() => { if (active) invalidate() }, [active, reducedMotion, invalidate])

  useEffect(() => () => {
    // Clones own their skeleton textures; cached GLTF geometry/materials remain shared.
    const skeletons = new Set<SkinnedMesh['skeleton']>()
    model.object.traverse((node) => { if (node instanceof SkinnedMesh) skeletons.add(node.skeleton) })
    skeletons.forEach((skeleton) => skeleton.dispose())
  }, [model])

  useFrame((_, delta) => {
    if (!pivot.current || !active) return
    const { motion, target } = interaction.current
    const rigged = model.rig.rigged
    stepAvatarMotion(motion, target, delta, { reducedMotion, finePointer, rigged })

    // Pivot transforms never change mesh scale or the original object transforms.
    pivot.current.rotation.set(rigged ? 0 : motion.pitch, rigged ? 0 : motion.yaw, rigged ? 0 : motion.roll)
    model.rig.apply(motion)

    // Reveal only after a complete render. Demand mode needs a second frame.
    if (frameCount.current < 2) {
      frameCount.current += 1
      if (frameCount.current === 2) onReady()
      else invalidate()
    }
  })

  return (
    <group ref={pivot} onClick={(event) => {
      if (event.delta > 8) return
      event.stopPropagation()
      onReact()
    }}>
      <group scale={model.scale} position={model.position}>
        <primitive object={model.object} dispose={null} />
      </group>
    </group>
  )
}
