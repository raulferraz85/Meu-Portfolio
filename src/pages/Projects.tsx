import { useRef } from 'react'
import { GlassButton } from '../components/GlassButton'
import { ArrowUpRight } from '../components/ArrowUpRight'
import { ProjectDrone } from '../components/projects/ProjectDrone'
import { ProjectMoreLink } from '../components/projects/ProjectMoreLink'
import { ProjectText } from '../components/projects/ProjectText'
import { cenaStudioProject } from '../data/cenaStudioProject'
import { cameraProject } from '../data/cameraProject'
import { morumbisProject } from '../data/morumbisProject'
import { projectsClosing } from '../data/projects'
import './projects.css'

export function Projects() {
  const root = useRef<HTMLDivElement>(null)
  const [intro, seats, match, technical] = morumbisProject.summary
  return (
    <div ref={root} className="projects-experience">
      <ProjectDrone root={root} />
      <section className="projects-opening projects-screen" data-flight-section aria-labelledby="projects-title">
        <div className="container"><h1 id="projects-title">Projetos</h1></div>
        <span className="flight-anchor flight-opening" data-flight-anchor data-flight-y="0.48" data-flight-mobile-y="0.63" />
      </section>

      <section id="projeto-morumbis" tabIndex={-1} className="graph-project" data-flight-section aria-labelledby="morumbis-title">
        <div className="container project-inner">
          <h2 id="morumbis-title">{morumbisProject.title}</h2>
          <div className="graph-lead">
            <figure className="graph-art-frame">
              <img src={morumbisProject.image} alt={morumbisProject.imageAlt} width="957" height="670" loading="lazy" />
            </figure>
            <p><ProjectText text={intro} /></p>
            <span className="flight-anchor flight-cover" data-flight-anchor data-flight-y="0.35" />
          </div>
          <div className="graph-detail graph-airports">
            <p><ProjectText text={seats} /></p>
            <span className="flight-anchor flight-left" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-detail graph-music">
            <p><ProjectText text={match} /></p>
            <span className="flight-anchor flight-right" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-detail graph-algorithms">
            <p><ProjectText text={technical} /></p>
            <span className="flight-anchor flight-right" data-flight-anchor data-flight-y="0.48" />
          </div>
          <div className="graph-more">
            <ProjectMoreLink to={morumbisProject.route} projectId="projeto-morumbis" />
          </div>
        </div>
      </section>

      <section id="projeto-cena-studio" tabIndex={-1} className="graph-project cena-studio-project" data-flight-section aria-labelledby="cena-studio-title">
        <div className="container project-inner">
          <h2 id="cena-studio-title">{cenaStudioProject.title}</h2>
          <div className="graph-lead">
            <figure className="graph-art-frame">
              <img src={cenaStudioProject.image} alt={cenaStudioProject.imageAlt} width="1254" height="1254" loading="lazy" />
            </figure>
            <p><ProjectText text={cenaStudioProject.summary[0]} /></p>
            <span className="flight-anchor flight-cover" data-flight-anchor data-flight-y="0.35" />
          </div>
          <div className="graph-detail graph-airports">
            <p><ProjectText text={cenaStudioProject.summary[1]} /></p>
            <span className="flight-anchor flight-left" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-detail">
            <p><ProjectText text={cenaStudioProject.summary[2]} /></p>
            <span className="flight-anchor flight-right" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-more">
            <ProjectMoreLink to={cenaStudioProject.route} projectId="projeto-cena-studio" />
          </div>
        </div>
      </section>
      <section id="projeto-camera-contadora" tabIndex={-1} className="graph-project camera-project" data-flight-section aria-labelledby="camera-title">
        <div className="container project-inner">
          <h2 id="camera-title">{cameraProject.title}</h2>
          <div className="graph-lead">
            <figure className="graph-art-frame">
              <img src={cameraProject.image} alt={cameraProject.imageAlt} width="1186" height="880" loading="lazy" />
            </figure>
            <p><ProjectText text={cameraProject.summary[0]} /></p>
            <span className="flight-anchor flight-cover" data-flight-anchor data-flight-y="0.35" />
          </div>
          <div className="graph-detail graph-airports">
            <p><ProjectText text={cameraProject.summary[1]} /></p>
            <span className="flight-anchor flight-left" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-detail">
            <p><ProjectText text={cameraProject.summary[2]} /></p>
            <span className="flight-anchor flight-right" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-more">
            <ProjectMoreLink to={cameraProject.route} projectId="projeto-camera-contadora" />
          </div>
        </div>
      </section>
      <section className="projects-screen projects-closing" data-flight-section aria-label="Encerramento">
        <div className="container">
          <div className="projects-closing-copy">
            <p>{projectsClosing}</p>
            <GlassButton className="project-small-button" to="/">Voltar ao início <ArrowUpRight /></GlassButton>
          </div>
        </div>
        <span className="flight-anchor flight-closing" data-flight-anchor data-flight-y="0.52" />
      </section>
    </div>
  )
}
