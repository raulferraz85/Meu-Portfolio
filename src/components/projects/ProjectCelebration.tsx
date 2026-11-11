import { useEffect, useRef } from 'react'

const palette = ['#a89aff', '#8b7cf6', '#6daaf7', '#dad5ff', '#e6d9b8']

interface Particle {
  kind: 'spark' | 'confetti'
  delay: number
  vx: number
  vy: number
  color: string
  size: number
  phase: number
  originX: number
  originY: number
}

/** A short, silent burst from the viewport center; no idle animation loop. */
export function ProjectCelebration({ onComplete }: { onComplete: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) { onComplete(); return }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || document.hidden) { onComplete(); return }
    const width = window.innerWidth
    const height = window.innerHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
    element.width = Math.round(width * ratio)
    element.height = Math.round(height * ratio)
    context.scale(ratio, ratio)
    const mobile = width <= 700
    const speed = Math.min(width, height) * 0.5
    const sparks = mobile ? 90 : 162
    const confetti = mobile ? 28 : 44
    const launchDuration = 0.55
    const bursts = [
      { x: width * 0.29, y: height * 0.3, launch: 0, color: '#b4a2ff' },
      { x: width * 0.72, y: height * 0.24, launch: 0.5, color: '#8fc6ff' },
      { x: width * 0.5, y: height * 0.36, launch: 1, color: '#ead6a6' },
    ]
    const particles: Particle[] = Array.from({ length: sparks + confetti }, (_, index) => {
      const kind = index < sparks ? 'spark' : 'confetti'
      const burst = bursts[Math.min(2, Math.floor(index / (sparks / 3)))]
      const angle = kind === 'spark' ? index / (sparks / 3) * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 2.4
      const velocity = speed * (kind === 'spark' ? 0.9 + Math.random() * 0.6 : 0.45 + Math.random() * 0.65)
      return {
        kind, delay: kind === 'spark' ? burst.launch + launchDuration : 0.12 + Math.random() * 0.18,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - (kind === 'confetti' ? speed * 0.3 : 0),
        color: kind === 'spark' ? (index % 9 === 0 ? '#f3edff' : burst.color) : palette[index % palette.length], size: kind === 'spark' ? 1.6 : 3 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
        originX: kind === 'spark' ? burst.x : width / 2,
        originY: kind === 'spark' ? burst.y : height / 2,
      }
    })
    let frame = 0
    let last = 0
    let elapsed = 0
    const stop = () => { cancelAnimationFrame(frame); onComplete() }
    const draw = (now: number) => {
      elapsed += last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      context.clearRect(0, 0, width, height)
      // Each rocket launches from the center, then opens into a radial firework.
      for (const burst of bursts) {
        const age = elapsed - burst.launch
        if (age < 0 || age >= launchDuration) continue
        const progress = age / launchDuration
        const head = 1 - (1 - progress) ** 2
        const tail = 1 - (1 - Math.max(0, progress - 0.22)) ** 2
        context.save()
        context.globalCompositeOperation = 'lighter'
        context.strokeStyle = context.fillStyle = burst.color
        context.shadowColor = burst.color
        context.shadowBlur = 12
        context.lineWidth = 2
        context.beginPath()
        context.moveTo(width / 2 + (burst.x - width / 2) * tail, height / 2 + (burst.y - height / 2) * tail)
        const x = width / 2 + (burst.x - width / 2) * head
        const y = height / 2 + (burst.y - height / 2) * head
        context.lineTo(x, y)
        context.stroke()
        context.beginPath()
        context.arc(x, y, 2.5, 0, Math.PI * 2)
        context.fill()
        context.restore()
      }
      for (const particle of particles) {
        const age = elapsed - particle.delay
        const life = particle.kind === 'spark' ? 1.8 : 3.2
        if (age < 0 || age >= life) continue
        const travel = (1 - Math.exp(-age * 1.2)) / 1.2
        const x = particle.originX + particle.vx * travel
        const y = particle.originY + particle.vy * travel + (particle.kind === 'spark' ? 34 : 62) * age * age
        context.globalAlpha = Math.min(1, age / 0.08) * (1 - age / life) * 0.85
        context.fillStyle = context.strokeStyle = particle.color
        if (particle.kind === 'spark') {
          context.save()
          context.globalCompositeOperation = 'lighter'
          context.shadowBlur = 7
          context.shadowColor = particle.color
          context.lineWidth = particle.size
          const tailAge = Math.max(0, age - 0.07)
          const tailTravel = (1 - Math.exp(-tailAge * 1.2)) / 1.2
          context.beginPath()
          context.moveTo(x, y)
          context.lineTo(particle.originX + particle.vx * tailTravel, particle.originY + particle.vy * tailTravel + 34 * tailAge * tailAge)
          context.stroke()
          context.beginPath()
          context.arc(x, y, 1.6, 0, Math.PI * 2)
          context.fill()
          context.restore()
        } else {
          context.save()
          context.translate(x + Math.sin(age * 4 + particle.phase) * 10, y)
          context.rotate(particle.phase + age * 3)
          context.scale(1, 0.4 + Math.abs(Math.cos(age * 5 + particle.phase)) * 0.6)
          context.fillRect(-particle.size / 2, -particle.size, particle.size, particle.size * 2)
          context.restore()
        }
      }
      context.globalAlpha = 1
      if (elapsed < 3.8) frame = requestAnimationFrame(draw)
      else stop()
    }
    const onVisibility = () => { if (document.hidden) stop() }
    const onPreference = () => { if (preference.matches) stop() }
    frame = requestAnimationFrame(draw)
    document.addEventListener('visibilitychange', onVisibility)
    preference.addEventListener('change', onPreference)
    window.addEventListener('resize', stop, { once: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', onVisibility)
      preference.removeEventListener('change', onPreference)
      window.removeEventListener('resize', stop)
    }
  }, [onComplete])
  return <canvas ref={canvas} className="project-celebration" aria-hidden="true" />
}
