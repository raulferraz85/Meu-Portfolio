import { lazy, Suspense, useState } from 'react'
import { profile } from '../data/profile'
import { AvatarErrorBoundary } from './home/AvatarErrorBoundary'

const Avatar3D = lazy(() => import('./home/Avatar3D'))

function AvatarFallback() {
  const [failed, setFailed] = useState(false)
  const avatar = profile.avatar

  return (
    <>
      {avatar && !failed ? (
        <img className="avatar-image" src={avatar.src} alt={avatar.alt} width={avatar.width} height={avatar.height} fetchPriority="high" onError={() => setFailed(true)} />
      ) : (
        <div className="avatar-placeholder" role="img" aria-label="Espaço reservado para o avatar de Raul Ferraz; imagem ainda não disponível">
          <span className="avatar-monogram" aria-hidden="true">rf<span>.</span></span>
          <span className="avatar-caption">Retrato em breve</span>
        </div>
      )}
    </>
  )
}

export function Avatar() {
  return (
    <div className="avatar-stage">
      <AvatarErrorBoundary fallback={<AvatarFallback />}>
        <Suspense fallback={<AvatarFallback />}>
          <Avatar3D fallback={<AvatarFallback />} />
        </Suspense>
      </AvatarErrorBoundary>
      <span className="avatar-note">
        <span>Interativo<br />animado no Blender</span>
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true">
          <path d="M4 34C27 36 45 28 51 8M42 13L51 8L54 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="stage-label" aria-hidden="true">RAUL FERRAZ / PORTFÓLIO</span>
    </div>
  )
}
