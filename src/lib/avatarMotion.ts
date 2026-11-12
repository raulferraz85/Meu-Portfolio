export const AVATAR_MORPHS = ['piscar', 'respirar', 'boca_sopro', 'bochechas', 'narinas'] as const
export type AvatarMorphs = Record<typeof AVATAR_MORPHS[number], number>

export interface AvatarMotionState {
  pitch: number
  yaw: number
  roll: number
  eyePitch: number
  eyeYaw: number
  time: number
  reactionTime: number | null
  nextBlinkAt: number
  blinkTime: number | null
  morphs: AvatarMorphs
}

export interface AvatarPointerTarget {
  /** Normalized coordinates: right and down are positive. */
  x: number
  y: number
  active: boolean
}

export interface AvatarMotionOptions {
  reducedMotion: boolean
  finePointer: boolean
  rigged: boolean
  mouthAnimation?: boolean
  /** Allows deterministic timing in tests; production uses Math.random. */
  random?: () => number
}

const radians = (degrees: number) => degrees * Math.PI / 180
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const normalized = (value: number) => Number.isFinite(value) ? clamp(value, -1, 1) : 0
const smoothstep = (start: number, end: number, value: number) => {
  const t = clamp((value - start) / (end - start), 0, 1)
  return t * t * (3 - 2 * t)
}
const blinkInterval = (random: () => number) => 5 + normalized(random() * 2 - 1) * 0.8
const blinkDuration = 0.14
const reactionDuration = 3.2
const neutralMorphs = (): AvatarMorphs => ({ piscar: 0, respirar: 0, boca_sopro: 0, bochechas: 0, narinas: 0 })

export function createAvatarMotion(random: () => number = Math.random): AvatarMotionState {
  return {
    pitch: 0, yaw: 0, roll: 0, eyePitch: 0, eyeYaw: 0, time: 0,
    reactionTime: null, nextBlinkAt: blinkInterval(random), blinkTime: null,
    morphs: neutralMorphs(),
  }
}

/** Repeated clicks cannot restart an in-progress breath. */
export function triggerAvatarReaction(state: AvatarMotionState): boolean {
  if (state.reactionTime !== null) return false
  state.reactionTime = 0
  return true
}

/** Mutates ref-owned state, with no React updates or allocations per frame. */
export function stepAvatarMotion(
  state: AvatarMotionState,
  target: AvatarPointerTarget,
  delta: number,
  options: AvatarMotionOptions,
): void {
  if (options.reducedMotion) {
    state.nextBlinkAt = clamp(state.nextBlinkAt - state.time, 4.2, 5.8)
    state.pitch = state.yaw = state.roll = state.eyePitch = state.eyeYaw = state.time = 0
    state.reactionTime = state.blinkTime = null
    for (const name of AVATAR_MORPHS) state.morphs[name] = 0
    return
  }

  // Pause animation clocks across suspension; never skip an entire breath/blink.
  const dt = Number.isFinite(delta) ? clamp(delta, 0, 0.05) : 0
  if (dt === 0) return
  state.time += dt

  if (state.blinkTime !== null) state.blinkTime += dt
  if (state.time >= state.nextBlinkAt) {
    state.blinkTime = state.time - state.nextBlinkAt
    // Schedule start-to-start, rather than adding blink duration to the interval.
    state.nextBlinkAt += blinkInterval(options.random ?? Math.random)
  }
  if (state.blinkTime !== null && state.blinkTime >= blinkDuration) state.blinkTime = null
  const blink = state.blinkTime
  state.morphs.piscar = blink === null ? 0
    : smoothstep(0, 0.05, blink) * (1 - smoothstep(0.07, blinkDuration, blink))

  if (state.reactionTime !== null) {
    state.reactionTime += dt
    if (state.reactionTime >= reactionDuration) state.reactionTime = null
  }
  const t = state.reactionTime
  const inhale = t === null ? 0 : smoothstep(0, 1.05, t)
  const exhale = t === null ? 0 : smoothstep(1.23, 2.83, t)
  const envelope = t === null ? 0 : smoothstep(0, 0.25, t) * (1 - smoothstep(2.85, reactionDuration, t))
  const breath = inhale * (1 - exhale)

  // Inhale through the nose with lips closed, pause, then purse lips to exhale.
  // Small cheek/nostril amplitudes suit the initial sculpted shape keys.
  state.morphs.respirar = breath * 0.78 + (1 - Math.cos(state.time * 1.4)) * 0.025 * (1 - envelope)
  state.morphs.narinas = t === null ? 0 : 0.4 * smoothstep(0, 0.35, t) * (1 - smoothstep(1.05, 1.5, t))
  state.morphs.boca_sopro = t === null || options.mouthAnimation === false ? 0 : 0.8 * smoothstep(1.1, 1.5, t) * (1 - smoothstep(2.65, reactionDuration, t))
  state.morphs.bochechas = t === null || options.mouthAnimation === false ? 0 : 0.2 * smoothstep(1.23, 1.5, t) * (1 - smoothstep(1.65, 2.7, t))

  // Touch targets are only active while a finger is interacting with the avatar.
  const following = target.active
  const idleStrength = (options.finePointer ? 1 : 0.45) * (following ? 0.3 : 1)
  const idlePitch = Math.sin(state.time * 0.73) * radians(0.24) * idleStrength
  const idleYaw = Math.sin(state.time * 0.41 + 0.2) * radians(0.3) * idleStrength
  const idleRoll = Math.sin(state.time * 0.57) * radians(0.16) * idleStrength
  const pitchLimit = radians(options.rigged ? 18 : 2)
  const yawLimit = radians(options.rigged ? 30 : 3)
  const x = following ? normalized(target.x) : 0
  const y = following ? normalized(target.y) : 0
  const pitchTarget = clamp(y * pitchLimit + idlePitch - breath * radians(0.8), -pitchLimit, pitchLimit)
  const yawTarget = clamp(x * yawLimit + idleYaw, -yawLimit, yawLimit)

  // Eyes lead; the neck/head catch up without snapping, at any refresh rate.
  const alpha = 1 - Math.exp(-6 * dt)
  const eyeAlpha = 1 - Math.exp(-14 * dt)
  state.pitch += (pitchTarget - state.pitch) * alpha
  state.yaw += (yawTarget - state.yaw) * alpha
  state.roll += (idleRoll - state.roll) * alpha
  state.eyePitch += (y * radians(8) - state.eyePitch) * eyeAlpha
  state.eyeYaw += (x * radians(12) - state.eyeYaw) * eyeAlpha
}
