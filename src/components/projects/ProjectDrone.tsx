import { Component, lazy, Suspense, useCallback, useState } from 'react'
import type { ReactNode, RefObject } from 'react'
import { useDroneFlight } from '../../hooks/useDroneFlight'
import { ProjectCelebration } from './ProjectCelebration'

const DroneScene = lazy(() => import('./DroneScene'))

function DroneFallback() {
  return (
    <svg className="drone-fallback" viewBox="0 0 220 180" fill="none">
      <g stroke="#50586b" strokeWidth="8">
        <path d="M110 90 48 48M110 90l62-42M110 90l-62 42M110 90l62 42" />
        {[[48, 48], [172, 48], [48, 132], [172, 132]].map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="30" ry="19" fill="#151923" strokeWidth="3" />)}
      </g>
      <rect x="77" y="57" width="66" height="67" rx="18" fill="#292d39" stroke="#697087" />
      <circle cx="110" cy="117" r="13" fill="#8b7cf6" stroke="#c0b4ff" strokeWidth="3" />
      <circle cx="110" cy="117" r="6" fill="#252044" />
    </svg>
  )
}

class DroneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <DroneFallback /> : this.props.children }
}

export function ProjectDrone({ root }: { root: RefObject<HTMLDivElement | null> }) {
  const [celebration, setCelebration] = useState({ id: 0, active: false })
  const onArrival = useCallback(() => setCelebration((state) => ({ id: state.id + 1, active: true })), [])
  const onComplete = useCallback(() => setCelebration((state) => ({ ...state, active: false })), [])
  const { layer, motion, reducedMotion, visible } = useDroneFlight(root, onArrival)
  const [failed, setFailed] = useState(false)
  const onFailure = useCallback(() => setFailed(true), [])
  return (
    <>
    <div ref={layer} className="projects-drone" aria-hidden="true">
      {failed ? <DroneFallback /> : (
        <DroneBoundary>
          <Suspense fallback={<DroneFallback />}>
            <DroneScene motion={motion} reducedMotion={reducedMotion} visible={visible} onFailure={onFailure} fallback={<DroneFallback />} />
          </Suspense>
        </DroneBoundary>
      )}
    </div>
    {celebration.active && <ProjectCelebration key={celebration.id} onComplete={onComplete} />}
    </>
  )
}
