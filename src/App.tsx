import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { GlassButton } from './components/GlassButton'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'
import { GraphProject } from './pages/GraphProject'
import { DatabaseProject } from './pages/DatabaseProject'
import { CameraProject } from './pages/CameraProject'

export function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Início', '/projetos': 'Projetos', '/projetos/grafos': 'Projeto Grafos',
      '/projetos/banco-de-dados': 'Projeto Banco de Dados', '/projetos/camera-contadora': 'Câmera Contadora',
    }
    document.title = `${titles[pathname] ?? 'Página não encontrada'} — Raul Ferraz`
    document.getElementById('main-content')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <main id="main-content" className={pathname === '/projetos' ? 'projects-main' : 'container'} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projects />} />
          <Route path="/projetos/grafos" element={<GraphProject />} />
          <Route path="/projetos/banco-de-dados" element={<DatabaseProject />} />
          <Route path="/projetos/camera-contadora" element={<CameraProject />} />
          <Route path="*" element={<section className="placeholder-page"><h1>Página não encontrada</h1><GlassButton to="/">Voltar ao início</GlassButton></section>} />
        </Routes>
      </main>
      {pathname !== '/projetos' && <footer className="footer container"><span>Raul Ferraz</span><span>Software, ideias e aprendizado.</span></footer>}
    </>
  )
}
