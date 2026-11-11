import assert from 'node:assert/strict'
import test from 'node:test'
import { sampleDroneFlight } from '../src/lib/droneFlight.ts'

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
