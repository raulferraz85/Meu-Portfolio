import { useEffect, useLayoutEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { GlassButton } from './components/GlassButton'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'
import { MorumbisProject } from './pages/MorumbisProject'
import { CenaStudioProject } from './pages/CenaStudioProject'
import { CameraProject } from './pages/CameraProject'
import { readProjectReturn } from './lib/projectNavigation'

export function App() {
  const { pathname, hash, state, key } = useLocation()
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Início', '/projetos': 'Projetos', '/projetos/morumbis': 'MorumBIS 3D',
      '/projetos/cena-studio': 'Cena Studio', '/projetos/camera-contadora': 'Câmera Contadora',
    }
    document.title = `${titles[pathname] ?? 'Página não encontrada'} — Raul Ferraz`
  }, [pathname])

  useLayoutEffect(() => {
    if (pathname === '/projetos' && hash) {
      const id = hash.slice(1)
      const section = document.getElementById(id)
      if (section) {
        section.focus({ preventScroll: true })
        const saved = readProjectReturn(state, id)
        if (saved) window.scrollTo(0, saved.projectReturn.y)
        else section.scrollIntoView({ block: 'start' })
        return
      }
    }
    document.getElementById('main-content')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname, hash, state, key])

  return (
    <>
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <main id="main-content" className={pathname === '/projetos' ? 'projects-main' : 'container'} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projects />} />
          <Route path="/projetos/morumbis" element={<MorumbisProject />} />
          <Route path="/projetos/grafos" element={<Navigate to="/projetos/morumbis" replace />} />
          <Route path="/projetos/banco-de-dados" element={<Navigate to="/projetos/cena-studio" replace />} />
          <Route path="/projetos/cena-studio" element={<CenaStudioProject />} />
          <Route path="/projetos/camera-contadora" element={<CameraProject />} />
          <Route path="*" element={<section className="placeholder-page"><h1>Página não encontrada</h1><GlassButton to="/">Voltar ao início</GlassButton></section>} />
        </Routes>
      </main>
      {pathname !== '/projetos' && <footer className="footer container"><span>Raul Ferraz</span><span>Software, ideias e aprendizado.</span></footer>}
    </>
  )
}
