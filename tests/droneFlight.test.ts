import assert from 'node:assert/strict'
import test from 'node:test'
import { advanceDroneArrival, sampleDroneFlight } from '../src/lib/droneFlight.ts'

const anchors = [
  { scroll: 0, x: 1050, y: 420 },
  { scroll: 850, x: 1180, y: 320 },
  { scroll: 1500, x: 210, y: 450 },
  { scroll: 2300, x: 1190, y: 450 },
  { scroll: 3100, x: 1190, y: 430 },
  { scroll: 4200, x: 430, y: 450 },
  { scroll: 5100, x: 1030, y: 405 },
  { scroll: 6000, x: 1190, y: 470 },
]

test('celebration waits for settling, stays quiet at the end and fires again on a new arrival', () => {
  const state = { fired: false, settled: 0 }
  const end = { scroll: 6000, x: 1190, y: 470 }
  for (let i = 0; i < 60; i++) assert.equal(advanceDroneArrival(state, end, end, 3000, 1 / 60, true), false)
  for (let i = 0; i < 60; i++) assert.equal(advanceDroneArrival(state, end, { x: 1180, y: 470 }, 6000, 1 / 60, true), false)
  for (let i = 0; i < 10; i++) assert.equal(advanceDroneArrival(state, end, end, 6000, 1 / 60, true), false)
  assert.equal(advanceDroneArrival(state, end, end, 6000, 1 / 60, true), true)
  for (let i = 0; i < 120; i++) assert.equal(advanceDroneArrival(state, end, end, 6000, 1 / 60, true), false)
  assert.equal(advanceDroneArrival(state, end, end, 0, 1 / 60, true), false)
  assert.equal(advanceDroneArrival(state, end, end, 6000, 1, true), false)
  let repeats = 0
  for (let i = 0; i < 120; i++) repeats += Number(advanceDroneArrival(state, end, end, 6000, 1 / 60, true))
  assert.equal(repeats, 1)
  for (let i = 0; i < 120; i++) assert.equal(advanceDroneArrival(state, end, end, 6000, 1 / 60, true), false)
})

test('tiny end-zone scroll movements do not restart fireworks, but a deliberate exit rearms them', () => {
  const state = { fired: true, settled: 0.2 }
  const end = { scroll: 6000, x: 1190, y: 470 }
  for (const scroll of [5990, 5970, 5995, 6000]) assert.equal(advanceDroneArrival(state, end, end, scroll, 0.05, true), false)
  assert.equal(state.fired, true)
  assert.equal(advanceDroneArrival(state, end, end, 5900, 0.05, true), false)
  assert.equal(state.fired, false)
  for (let i = 0; i < 3; i++) assert.equal(advanceDroneArrival(state, end, end, 6000, 0.05, true), false)
  assert.equal(advanceDroneArrival(state, end, end, 6000, 0.05, true), true)
})

test('reduced motion, hidden tabs and leaving the arrival zone prevent premature celebration', () => {
  const state = { fired: false, settled: 0 }
  const end = { scroll: 6000, x: 1190, y: 470 }
  for (let i = 0; i < 120; i++) assert.equal(advanceDroneArrival(state, end, end, 6000, 1 / 60, false), false)
  assert.equal(advanceDroneArrival(state, end, end, 6000, 120, true), false)
  assert.equal(advanceDroneArrival(state, end, end, 6000, Number.NaN, true), false)
  assert.equal(advanceDroneArrival(state, end, end, 6000, -1, true), false)
  advanceDroneArrival(state, end, end, 6000, 0.05, true)
  advanceDroneArrival(state, end, end, 5900, 0.05, true)
  assert.equal(state.settled, 0)
  assert.equal(state.fired, false)
})

test('flight reaches every measured waypoint exactly and clamps outside the page', () => {
  for (const anchor of anchors) assert.deepEqual(sampleDroneFlight(anchors, anchor.scroll), { x: anchor.x, y: anchor.y })
  assert.deepEqual(sampleDroneFlight(anchors, -500), { x: 1050, y: 420 })
  assert.deepEqual(sampleDroneFlight(anchors, 9000), { x: 1190, y: 470 })
  assert.deepEqual(sampleDroneFlight([], 0), { x: 0, y: 0 })
})

test('reversing scroll retraces the same curve without horizontal overshoot or discontinuity', () => {
  const forward = new Map<number, { x: number; y: number }>()
  for (let scroll = 0; scroll <= 6000; scroll += 5) {
    const point = sampleDroneFlight(anchors, scroll)
    assert.ok(point.x >= 210 && point.x <= 1190)
    assert.ok(point.y >= 278 && point.y <= 470)
    if (scroll > 0) {
      const previous = forward.get(scroll - 5)!
      assert.ok(Math.hypot(point.x - previous.x, point.y - previous.y) < 16)
    }
    forward.set(scroll, point)
  }
  for (let scroll = 6000; scroll >= 0; scroll -= 5) assert.deepEqual(sampleDroneFlight(anchors, scroll), forward.get(scroll))
})

test('longer project content moves later waypoints without losing blank-section or closing positions', () => {
  const reflowed = anchors.map((anchor, index) => ({ ...anchor, scroll: anchor.scroll + (index >= 3 ? 1750 : 0) }))
  assert.deepEqual(sampleDroneFlight(reflowed, 7750), { x: 1190, y: 470 })
  assert.deepEqual(sampleDroneFlight(reflowed, 5950), { x: 430, y: 450 })
  const midway = sampleDroneFlight(reflowed, 3100)
  assert.ok(midway.x > 210 && midway.x < 1190)
})

test('reduced motion uses static waypoints with no intermediate flight arc', () => {
  for (let scroll = 0; scroll <= 6000; scroll += 23) {
    const point = sampleDroneFlight(anchors, scroll, true)
    assert.ok(anchors.some((anchor) => anchor.x === point.x && anchor.y === point.y))
  }
})
