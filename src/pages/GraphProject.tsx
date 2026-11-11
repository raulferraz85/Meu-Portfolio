import { GlassButton } from '../components/GlassButton'
import { graphProject } from '../data/projects'
import { graphProjectDetails } from '../data/graphProjectDetails'
import './graphProject.css'

function Emphasis({ text }: { text: string }) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) => (
    part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part
  ))
}

export function GraphProject() {
  return (
    <article className="graph-case" aria-labelledby="graph-case-title">
      <GlassButton className="project-small-button" to="/projetos"><span aria-hidden="true">←</span> Voltar aos projetos</GlassButton>
      <header className="graph-case-header">
        <h1 id="graph-case-title">{graphProjectDetails.title}</h1>
      </header>

      <figure className="graph-screencast">
        <figcaption id="graph-video-title">
          <h2>Screencast do projeto</h2>
          <p>Aproximadamente 4 minutos sobre o projeto</p>
        </figcaption>
        <div className="graph-video-frame">
          <video controls playsInline preload="none" poster={graphProject.image} aria-labelledby="graph-video-title">
            <source src={graphProjectDetails.video} type="video/mp4" />
            Seu navegador não suporta este vídeo. <a href={graphProjectDetails.video}>Abrir screencast</a>.
          </video>
        </div>
      </figure>

      <div className="graph-case-copy">
        {graphProjectDetails.introduction.map((text) => <p key={text}><Emphasis text={text} /></p>)}
        {graphProjectDetails.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((text) => <p key={text}><Emphasis text={text} /></p>)}
          </section>
        ))}
        <GlassButton className="project-small-button" href={graphProjectDetails.github} target="_blank" rel="noopener noreferrer">Ver projeto no GitHub <span aria-hidden="true">↗</span></GlassButton>
      </div>
    </article>
  )
}
