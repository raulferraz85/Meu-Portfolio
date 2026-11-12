import assert from 'node:assert/strict'
import test from 'node:test'
import { createAvatarMotion, stepAvatarMotion, triggerAvatarReaction } from '../src/lib/avatarMotion.ts'
import { AVATAR_CONFIG } from '../src/lib/avatarConfig.ts'

const options = { reducedMotion: false, finePointer: true, rigged: true, random: () => 0.5 }
const neutral = { x: 0, y: 0, active: false }
const radians = (degrees: number) => degrees * Math.PI / 180

test('active avatar keeps lips and cheeks neutral throughout repeated breaths while still blinking', () => {
  assert.equal(AVATAR_CONFIG.mouthAnimation, false)
  const state = createAvatarMotion(() => 0)
  let breath = 0
  let blink = 0
  for (let frame = 0; frame < 1200; frame++) {
    if (frame % 240 === 0) triggerAvatarReaction(state)
    stepAvatarMotion(state, neutral, 1 / 60, { ...options, mouthAnimation: AVATAR_CONFIG.mouthAnimation })
    assert.equal(state.morphs.boca_sopro, 0)
    assert.equal(state.morphs.bochechas, 0)
    breath = Math.max(breath, state.morphs.respirar)
    blink = Math.max(blink, state.morphs.piscar)
  }
  assert.ok(breath > 0.7)
  assert.ok(blink > 0.95)
})

test('extreme pointer inputs stay inside rigged and unrigged angle limits', () => {
  for (const rigged of [true, false]) {
    const state = createAvatarMotion()
    for (let frame = 0; frame < 1200; frame++) {
      if (frame % 120 === 0) triggerAvatarReaction(state)
      stepAvatarMotion(state, { x: 500, y: -500, active: true }, 1 / 60, { ...options, rigged })
      assert.ok(Math.abs(state.yaw) <= radians(rigged ? 30 : 3))
      assert.ok(Math.abs(state.pitch) <= radians(rigged ? 18 : 2))
      assert.ok(Math.abs(state.eyeYaw) <= radians(20))
      assert.ok(Math.abs(state.eyePitch) <= radians(12))
      for (const weight of Object.values(state.morphs)) assert.ok(weight >= 0 && weight <= 1)
    }
  }
})

test('cursor exit returns smoothly to subtle idle instead of snapping', () => {
  const state = createAvatarMotion()
  for (let frame = 0; frame < 180; frame++) {
    stepAvatarMotion(state, { x: 1, y: 1, active: true }, 1 / 60, options)
  }
  const priorYaw = state.yaw
  stepAvatarMotion(state, neutral, 1 / 60, options)
  assert.ok(state.yaw > 0 && state.yaw < priorYaw)
  assert.ok(priorYaw - state.yaw < radians(3))
  for (let frame = 0; frame < 180; frame++) stepAvatarMotion(state, neutral, 1 / 60, options)
  assert.ok(Math.abs(state.yaw) < radians(0.5))
  assert.ok(Math.abs(state.pitch) < radians(0.5))
})

test('breath inhales with closed lips, then exhales with mouth and cheeks, without restarting', () => {
  const state = createAvatarMotion()
  assert.equal(triggerAvatarReaction(state), true)
  for (let frame = 0; frame < 60; frame++) {
    assert.equal(triggerAvatarReaction(state), false)
    stepAvatarMotion(state, neutral, 1 / 60, options)
    assert.equal(state.morphs.boca_sopro, 0)
    assert.equal(state.morphs.bochechas, 0)
  }
  assert.ok(state.morphs.respirar > 0.7)
  assert.ok(state.morphs.narinas > 0.3)
  const fullLungs = state.morphs.respirar
  for (let frame = 0; frame < 45; frame++) stepAvatarMotion(state, neutral, 1 / 60, options)
  assert.ok(state.morphs.respirar < fullLungs)
  assert.ok(state.morphs.boca_sopro > 0.7)
  assert.ok(state.morphs.bochechas > 0.1)
  assert.equal(state.morphs.narinas, 0)
  assert.notEqual(state.reactionTime, null)
  for (let frame = 0; frame < 88; frame++) stepAvatarMotion(state, neutral, 1 / 60, options)
  assert.equal(state.reactionTime, null)
  assert.equal(state.morphs.boca_sopro, 0)
  assert.equal(state.morphs.bochechas, 0)
  assert.equal(state.morphs.narinas, 0)
  assert.ok(state.morphs.respirar <= 0.05)
  for (let frame = 0; frame < 180; frame++) stepAvatarMotion(state, neutral, 1 / 60, options)
  assert.ok(Math.abs(state.pitch) < radians(0.5))
  assert.ok(Math.abs(state.roll) < radians(0.3))
  assert.equal(triggerAvatarReaction(state), true)
})

test('reduced motion immediately resets movement and cancels gestures', () => {
  const state = createAvatarMotion()
  triggerAvatarReaction(state)
  state.nextBlinkAt = 0.01
  stepAvatarMotion(state, { x: 1, y: 1, active: true }, 0.05, options)
  assert.ok(state.morphs.piscar > 0)
  stepAvatarMotion(state, neutral, 1 / 60, { ...options, reducedMotion: true })
  assert.equal(state.pitch, 0)
  assert.equal(state.yaw, 0)
  assert.equal(state.eyePitch, 0)
  assert.equal(state.eyeYaw, 0)
  assert.equal(state.time, 0)
  assert.equal(state.reactionTime, null)
  assert.equal(state.blinkTime, null)
  assert.ok(Object.values(state.morphs).every((weight) => weight === 0))
  for (let frame = 0; frame < 600; frame++) stepAvatarMotion(state, neutral, 1 / 60, { ...options, reducedMotion: true })
  assert.ok(Object.values(state.morphs).every((weight) => weight === 0))
})

test('motion remains consistent at 30, 60, and 120 frames per second', () => {
  const results = [30, 60, 120].map((fps) => {
    const state = createAvatarMotion()
    for (let frame = 0; frame < fps * 2; frame++) {
      stepAvatarMotion(state, { x: 0.8, y: -0.5, active: true }, 1 / fps, options)
    }
    return state
  })
  for (const state of results) {
    assert.ok(Math.abs(state.yaw - results[0].yaw) < radians(0.03))
    assert.ok(Math.abs(state.pitch - results[0].pitch) < radians(0.03))
  }
})

test('suspended tabs and invalid inputs cannot introduce jumps or NaNs', () => {
  const state = createAvatarMotion()
  const target = { x: 1, y: 1, active: true }
  stepAvatarMotion(state, target, 120, options)
  assert.ok(state.time <= 0.05)
  assert.ok(state.yaw < radians(8))
  const before = structuredClone(state)
  stepAvatarMotion(state, target, -1, options)
  stepAvatarMotion(state, target, Number.NaN, options)
  assert.deepEqual(state, before)
  stepAvatarMotion(state, { x: Number.NaN, y: Infinity, active: true }, 1 / 60, options)
  assert.ok(Number.isFinite(state.pitch) && Number.isFinite(state.yaw))
})

test('touch devices follow an active finger, return after release, and have less idle movement', () => {
  const touch = createAvatarMotion()
  const desktop = createAvatarMotion()
  for (let frame = 0; frame < 180; frame++) {
    stepAvatarMotion(touch, neutral, 1 / 60, { ...options, finePointer: false })
    stepAvatarMotion(desktop, neutral, 1 / 60, options)
  }
  assert.ok(Math.abs(touch.yaw) < Math.abs(desktop.yaw))
  assert.ok(Math.abs(touch.pitch) < Math.abs(desktop.pitch))
  for (let frame = 0; frame < 60; frame++) {
    stepAvatarMotion(touch, { x: 1, y: -1, active: true }, 1 / 60, { ...options, finePointer: false })
  }
  assert.ok(touch.yaw > radians(25))
  assert.ok(touch.pitch < radians(-15))
  assert.ok(touch.eyeYaw > 0 && touch.eyePitch < 0)
  for (let frame = 0; frame < 180; frame++) stepAvatarMotion(touch, neutral, 1 / 60, { ...options, finePointer: false })
  assert.ok(Math.abs(touch.yaw) < radians(0.5))
  assert.ok(Math.abs(touch.eyeYaw) < radians(0.01))
})

test('blink intervals vary between 4.2 and 5.8 seconds, measured start-to-start', () => {
  const samples = [0, 1, 0.25, 0.75, 0.5]
  let index = 0
  const random = () => samples[index++ % samples.length]
  const state = createAvatarMotion(random)
  assert.equal(state.nextBlinkAt, 4.2)
  let previousStart = state.nextBlinkAt
  let count = 0
  let fullyClosed = false
  for (let frame = 0; frame < 120 * 30; frame++) {
    const next = state.nextBlinkAt
    stepAvatarMotion(state, neutral, 1 / 120, { ...options, random })
    if (state.nextBlinkAt !== next) {
      assert.ok(Math.abs(state.time - previousStart) <= 1 / 120 + 1e-9)
      const interval = state.nextBlinkAt - next
      assert.ok(interval >= 4.2 - 1e-9 && interval <= 5.8 + 1e-9)
      previousStart = state.nextBlinkAt
      count++
    }
    if (state.morphs.piscar === 1) fullyClosed = true
    if (state.blinkTime !== null) assert.ok(state.blinkTime < 0.14)
    else assert.equal(state.morphs.piscar, 0)
  }
  assert.ok(count >= 5)
  assert.ok(fullyClosed)
})

test('blink completes in 140 ms at 30, 60 and 120 fps, independently of breathing', () => {
  for (const fps of [30, 60, 120]) {
    const state = createAvatarMotion(() => 0.5)
    state.nextBlinkAt = 0.1
    triggerAvatarReaction(state)
    let peak = 0
    for (let frame = 0; frame < Math.ceil(fps * 0.3); frame++) {
      stepAvatarMotion(state, neutral, 1 / fps, options)
      peak = Math.max(peak, state.morphs.piscar)
    }
    assert.ok(peak > 0.95)
    assert.equal(state.morphs.piscar, 0)
    assert.equal(state.blinkTime, null)
    assert.ok(state.morphs.respirar > 0)
    assert.notEqual(state.reactionTime, null)
  }
})

test('eyes lead the head, with correct directions and no overshoot', () => {
  const state = createAvatarMotion()
  stepAvatarMotion(state, { x: -1, y: -1, active: true }, 1 / 60, options)
  assert.ok(state.yaw < 0 && state.pitch < 0)
  assert.ok(state.eyeYaw < 0 && state.eyePitch < 0)
  assert.ok(Math.abs(state.eyeYaw / radians(12)) > Math.abs(state.yaw / radians(30)))
  for (let frame = 0; frame < 240; frame++) stepAvatarMotion(state, { x: 1, y: 1, active: true }, 1 / 60, options)
  assert.ok(state.yaw > 0 && state.pitch > 0 && state.eyeYaw > 0 && state.eyePitch > 0)
})
