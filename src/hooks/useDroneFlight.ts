import { useEffect, useRef, useSyncExternalStore } from 'react'
import type { RefObject } from 'react'
import { advanceDroneArrival, mobileBlockAnchors, sampleDroneFlight } from '../lib/droneFlight'
import type { DroneMotion, FlightAnchor } from '../lib/droneFlight'

const reducedQuery = '(prefers-reduced-motion: reduce)'
function subscribeReduced(notify: () => void) {
  const query = window.matchMedia(reducedQuery)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}
function subscribeVisibility(notify: () => void) {
  document.addEventListener('visibilitychange', notify)
  return () => document.removeEventListener('visibilitychange', notify)
}

export function useDroneFlight(root: RefObject<HTMLDivElement | null>, onArrival: () => void) {
  const layer = useRef<HTMLDivElement>(null)
  const motion = useRef<DroneMotion>({ x: 0, y: 0, bank: 0, pitch: 0 })
  const arrival = useRef({ fired: false, settled: 0 })
  const reducedMotion = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false)
  const visible = useSyncExternalStore(subscribeVisibility, () => !document.hidden, () => true)

  useEffect(() => {
    const page = root.current
    const element = layer.current
    if (!page || !element) return
    let anchors: FlightAnchor[] = []
    let size = 0
    let mobile = false
    let frame = 0
    let lastTime = 0
    let disposed = false

    const measure = () => {
      mobile = window.innerWidth <= 700
      size = element.getBoundingClientRect().width
      anchors = Array.from(page.querySelectorAll<HTMLElement>('[data-flight-anchor]')).flatMap((anchor) => {
        const rect = anchor.getBoundingClientRect()
        const x = Math.min(window.innerWidth - size / 2 - 4, Math.max(size / 2 + 4, rect.left))
        const readingBlock = mobile ? anchor.closest<HTMLElement>('.graph-lead, .graph-detail') : null
        if (readingBlock) {
          const bounds = readingBlock.getBoundingClientRect()
          return mobileBlockAnchors(bounds.top + window.scrollY, bounds.bottom + window.scrollY, x, window.innerHeight, size)
        }
        const y = Number(mobile ? anchor.dataset.flightMobileY ?? anchor.dataset.flightY : anchor.dataset.flightY) * window.innerHeight
        return [{
          scroll: rect.top + window.scrollY - y,
          x,
          y,
        }]
      }).sort((a, b) => a.scroll - b.scroll)
      // Mobile browser chrome can make 100svh shorter than the current viewport.
      const end = anchors.at(-1)
      if (end) end.scroll = Math.min(end.scroll, Math.max(0, document.documentElement.scrollHeight - window.innerHeight))
    }
    const place = (now: number, immediate = false) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0
      lastTime = now
      const target = sampleDroneFlight(anchors, window.scrollY, reducedMotion)
      const current = motion.current
      // The scroll curve already eases mobile motion. Avoid lateral lag that
      // would carry the drone over the next paragraph during a fast swipe.
      const alpha = immediate || reducedMotion || mobile ? 1 : 1 - Math.exp(-11 * dt)
      const dx = (target.x - current.x) * alpha
      const dy = (target.y - current.y) * alpha
      current.x += dx
      current.y += dy
      current.bank = reducedMotion || immediate || dt === 0 ? 0 : Math.max(-0.24, Math.min(0.24, -dx / dt * 0.00035))
      current.pitch = reducedMotion || immediate || dt === 0 ? 0 : Math.max(-0.12, Math.min(0.12, dy / dt * 0.0003))
      element.style.transform = `translate3d(${current.x - size / 2}px, ${current.y - size / 2}px, 0)`
      element.style.opacity = '1'
      if (advanceDroneArrival(arrival.current, anchors.at(-1), current, window.scrollY, immediate ? 0 : dt, visible && !reducedMotion)) onArrival()
    }
    const tick = (now: number) => { place(now); frame = requestAnimationFrame(tick) }
    const onScroll = () => { if (reducedMotion && visible) place(performance.now(), true) }
    const onResize = () => { measure(); place(performance.now(), true) }
    measure()
    place(performance.now(), true)
    if (visible && !reducedMotion) frame = requestAnimationFrame(tick)
    const observer = new ResizeObserver(onResize)
    observer.observe(page)
    // Font/image reflow changes the route's real section offsets.
    page.querySelectorAll<HTMLElement>('[data-flight-section]').forEach((section) => observer.observe(section))
    void document.fonts.ready.then(() => { if (!disposed) onResize() })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [root, reducedMotion, visible, onArrival])

  return { layer, motion, reducedMotion, visible }
}
