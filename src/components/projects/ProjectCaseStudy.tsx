import type { ReactNode } from 'react'
import { GlassButton } from '../GlassButton'
import '../../pages/graphProject.css'

interface ProjectCaseStudyProps {
  title: string
  image: string
  video: string
  videoCaption: string
  videoNotice?: string
  children: ReactNode
}

export function ProjectCaseStudy({ title, image, video, videoCaption, videoNotice, children }: ProjectCaseStudyProps) {
  return (
    <article className="graph-case" aria-labelledby="project-case-title">
      <GlassButton className="project-small-button" to="/projetos"><span aria-hidden="true">←</span> Voltar aos projetos</GlassButton>
      <header className="graph-case-header">
        <h1 id="project-case-title">{title}</h1>
      </header>
      <figure className="graph-screencast">
        <figcaption id="project-video-title">
          <h2>Screencast do projeto</h2>
          <p>{videoCaption}</p>
        </figcaption>
        <div className="graph-video-frame">
          <video controls playsInline preload="none" poster={image} aria-labelledby="project-video-title" aria-describedby={videoNotice ? 'project-video-notice' : undefined}>
            <source src={video} type="video/mp4" />
            Seu navegador não suporta este vídeo. <a href={video}>Abrir screencast</a>.
          </video>
        </div>
        {videoNotice && (
          <aside className="project-video-notice" id="project-video-notice" role="note">
            <strong>Sobre as imagens desta demonstração</strong>
            <p>{videoNotice}</p>
          </aside>
        )}
      </figure>
      <div className="graph-case-copy">{children}</div>
    </article>
  )
}
