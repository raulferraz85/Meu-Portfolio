export interface FlightAnchor {
  scroll: number
  x: number
  y: number
}

export interface DroneMotion {
  x: number
  y: number
  bank: number
  pitch: number
}

/** Hold a mobile drone in its free side lane until it clears the reading block. */
export function mobileBlockAnchors(top: number, bottom: number, x: number, viewportHeight: number, droneSize: number): FlightAnchor[] {
  const y = viewportHeight * 0.5
  const clearance = droneSize / 2 + 24
  return [{ scroll: top - clearance - y, x, y }, { scroll: bottom + clearance - y, x, y }]
}

export interface DroneArrival {
  fired: boolean
  settled: number
}

/** Fire on each settled arrival; leaving the end zone rearms the celebration. */
export function advanceDroneArrival(
  state: DroneArrival, end: FlightAnchor | undefined, position: Pick<DroneMotion, 'x' | 'y'>,
  scroll: number, delta: number, enabled: boolean,
): boolean {
  // A separate exit threshold prevents tiny scroll movements from retriggering.
  if (end && scroll < end.scroll - 48) {
    state.fired = false
    state.settled = 0
    return false
  }
  if (state.fired) return false
  if (!enabled || !end || scroll < end.scroll - 8 || Math.hypot(position.x - end.x, position.y - end.y) >= 2) {
    state.settled = 0
    return false
  }
  state.settled += Number.isFinite(delta) ? Math.max(0, Math.min(delta, 0.05)) : 0
  if (state.settled < 0.18) return false
  state.fired = true
  return true
}

/** Reversible, bounded curves between anchors measured from the actual layout. */
export function sampleDroneFlight(anchors: readonly FlightAnchor[], scroll: number, reducedMotion = false) {
  if (!anchors.length) return { x: 0, y: 0 }
  if (scroll <= anchors[0].scroll) return { x: anchors[0].x, y: anchors[0].y }
  for (let i = 1; i < anchors.length; i++) {
    const end = anchors[i]
    if (scroll > end.scroll) continue
    const start = anchors[i - 1]
    const t = Math.min(1, Math.max(0, (scroll - start.scroll) / Math.max(1, end.scroll - start.scroll)))
    if (reducedMotion) {
      const anchor = t < 0.5 ? start : end
      return { x: anchor.x, y: anchor.y }
    }
    const blend = t * t * (3 - 2 * t)
    const arc = Math.sin(Math.PI * t) ** 2 * Math.min(42, Math.abs(end.x - start.x) * 0.08)
    return { x: start.x + (end.x - start.x) * blend, y: start.y + (end.y - start.y) * blend - arc }
  }
  const last = anchors[anchors.length - 1]
  return { x: last.x, y: last.y }
}
