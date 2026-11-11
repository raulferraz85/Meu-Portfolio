import { useEffect, useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { Group } from 'three'
import type { DroneMotion } from '../../lib/droneFlight'

interface DroneSceneProps {
  motion: RefObject<DroneMotion>
  reducedMotion: boolean
  visible: boolean
  onFailure: () => void
  fallback: ReactNode
}

const rotorPositions = [[-1.22, -1.06], [1.22, -1.06], [-1.22, 1.06], [1.22, 1.06]] as const

function Drone({ motion, reducedMotion, visible, onFailure }: DroneSceneProps) {
  const body = useRef<Group>(null)
  const rotors = useRef<(Group | null)[]>([])
  const time = useRef(0)
  const { gl, invalidate } = useThree()

  useEffect(() => {
    const canvas = gl.domElement
    const onLost = (event: Event) => { event.preventDefault(); onFailure() }
    canvas.addEventListener('webglcontextlost', onLost)
    if (visible) invalidate()
    return () => canvas.removeEventListener('webglcontextlost', onLost)
  }, [gl, invalidate, onFailure, reducedMotion, visible])

  useFrame((_, delta) => {
    if (!body.current) return
    const dt = Math.min(delta, 0.05)
    if (!reducedMotion) time.current += dt
    const t = reducedMotion ? 0 : time.current
    body.current.position.y = reducedMotion ? 0 : Math.sin(t * 1.6) * 0.055
    body.current.rotation.set(motion.current.pitch, -0.15 + motion.current.bank * 0.8, motion.current.bank)
    rotors.current.forEach((rotor, index) => {
      if (rotor && !reducedMotion) rotor.rotation.y += dt * (75 + index * 3) * (index % 2 ? -1 : 1)
    })
  })

  return (
    <group ref={body}>
      <RoundedBox args={[1.35, 0.44, 1.5]} radius={0.18} smoothness={3}>
        <meshStandardMaterial color="#292d39" roughness={0.6} metalness={0.55} />
      </RoundedBox>
      <RoundedBox args={[0.88, 0.09, 0.9]} radius={0.04} position={[0, 0.25, -0.08]}>
        <meshStandardMaterial color="#151922" roughness={0.75} metalness={0.35} />
      </RoundedBox>
      {[-0.24, 0, 0.24].map((x) => (
        <mesh key={x} position={[x, 0.302, -0.08]}>
          <boxGeometry args={[0.045, 0.012, 0.5]} />
          <meshStandardMaterial color="#62677b" roughness={0.5} metalness={0.6} />
        </mesh>
      ))}
      {rotorPositions.map(([x, z], index) => (
        <group key={index}>
          <group rotation={[0, Math.atan2(x, z), 0]}>
            <mesh position={[0, 0, 0.65]}>
              <boxGeometry args={[0.18, 0.13, 1.35]} />
              <meshStandardMaterial color="#343a49" roughness={0.55} metalness={0.6} />
            </mesh>
          </group>
          <group position={[x, 0.04, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.56, 0.045, 8, 40]} />
              <meshStandardMaterial color="#444a5b" roughness={0.45} metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.05, 0]}>
              <cylinderGeometry args={[0.11, 0.13, 0.2, 16]} />
              <meshStandardMaterial color="#161b24" roughness={0.4} metalness={0.7} />
            </mesh>
            <group ref={(node) => { rotors.current[index] = node }} position={[0, 0.17, 0]}>
              {[0, Math.PI / 2].map((angle) => (
                <mesh key={angle} rotation={[0, angle, 0]}>
                  <boxGeometry args={[1.02, 0.025, 0.09]} />
                  <meshStandardMaterial color="#a9aec2" roughness={0.5} metalness={0.45} transparent opacity={0.7} />
                </mesh>
              ))}
            </group>
            <mesh position={[0, -0.09, 0]}>
              <sphereGeometry args={[0.065, 12, 8]} />
              <meshStandardMaterial color="#8b7cf6" emissive="#8b7cf6" emissiveIntensity={1.8} toneMapped={false} />
            </mesh>
          </group>
        </group>
      ))}
      <group position={[0, -0.03, 0.79]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.25, 0.27, 0.15, 32]} />
          <meshStandardMaterial color="#111520" roughness={0.35} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.175, 0.175, 0.025, 32]} />
          <meshStandardMaterial color="#9d8cff" emissive="#7851ef" emissiveIntensity={2.2} roughness={0.18} metalness={0.4} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.108, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.015, 24]} />
          <meshStandardMaterial color="#1b1647" roughness={0.1} metalness={0.6} />
        </mesh>
      </group>
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, -0.36, 0]}>
          <boxGeometry args={[0.08, 0.16, 0.95]} />
          <meshStandardMaterial color="#343a49" roughness={0.6} metalness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

export default function DroneScene(props: DroneSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={!props.visible ? 'never' : props.reducedMotion ? 'demand' : 'always'}
      camera={{ position: [3.4, 3.2, 6.5], fov: 42, near: 0.1, far: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      fallback={props.fallback}
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[2, 5, 4]} intensity={3.5} color="#e4e9ff" />
      <pointLight position={[-3, 1, -1]} intensity={15} color="#8b7cf6" />
      <directionalLight position={[-3, -1, 4]} intensity={0.7} color="#6daaf7" />
      <Drone {...props} />
    </Canvas>
  )
}
