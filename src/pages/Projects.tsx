import { useRef } from 'react'
import { GlassButton } from '../components/GlassButton'
import { ArrowUpRight } from '../components/ArrowUpRight'
import { ProjectDrone } from '../components/projects/ProjectDrone'
import { ProjectMoreLink } from '../components/projects/ProjectMoreLink'
import { ProjectText } from '../components/projects/ProjectText'
import { databaseProject } from '../data/databaseProject'
import { cameraProject } from '../data/cameraProject'
import { graphProject, projectsClosing } from '../data/projects'
import './projects.css'

export function Projects() {
  const root = useRef<HTMLDivElement>(null)
  const [intro, airports, music, algorithms] = graphProject.paragraphs
  const airportLead = airports.indexOf('.') + 1
  const musicLead = music.indexOf('.') + 1
  return (
    <div ref={root} className="projects-experience">
      <ProjectDrone root={root} />
      <section className="projects-opening projects-screen" data-flight-section aria-labelledby="projects-title">
        <div className="container"><h1 id="projects-title">Projetos</h1></div>
        <span className="flight-anchor flight-opening" data-flight-anchor data-flight-y="0.48" data-flight-mobile-y="0.63" />
      </section>

      <section id="projeto-grafos" tabIndex={-1} className="graph-project" data-flight-section aria-labelledby="graph-title">
        <div className="container project-inner">
          <h2 id="graph-title">{graphProject.title}</h2>
          <div className="graph-lead">
            <figure className="graph-art-frame">
              <img src={graphProject.image} alt="Rede de nós e conexões luminosas em tons de azul, violeta e rosa." width="1376" height="768" loading="lazy" />
            </figure>
            <p>{intro}</p>
            <span className="flight-anchor flight-cover" data-flight-anchor data-flight-y="0.35" />
          </div>
          <div className="graph-detail graph-airports">
            <p><strong>{airports.slice(0, airportLead)}</strong>{airports.slice(airportLead)}</p>
            <span className="flight-anchor flight-left" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-detail graph-music">
            <p><strong>{music.slice(0, musicLead)}</strong>{music.slice(musicLead)}</p>
            <span className="flight-anchor flight-right" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-detail graph-algorithms">
            <p>{algorithms}</p>
            <span className="flight-anchor flight-right" data-flight-anchor data-flight-y="0.48" />
          </div>
          <div className="graph-more">
            <ProjectMoreLink to="/projetos/grafos" projectId="projeto-grafos" />
          </div>
        </div>
      </section>

      <section id="projeto-banco-de-dados" tabIndex={-1} className="graph-project database-project" data-flight-section aria-labelledby="database-title">
        <div className="container project-inner">
          <h2 id="database-title">{databaseProject.title}</h2>
          <div className="graph-lead">
            <figure className="graph-art-frame">
              <img src={databaseProject.image} alt={databaseProject.imageAlt} width="1376" height="768" loading="lazy" />
            </figure>
            <p><ProjectText text={databaseProject.summary[0]} /></p>
            <span className="flight-anchor flight-cover" data-flight-anchor data-flight-y="0.35" />
          </div>
          <div className="graph-detail graph-airports">
            <p><ProjectText text={databaseProject.summary[1]} /></p>
            <span className="flight-anchor flight-left" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-detail">
            <p><ProjectText text={databaseProject.summary[2]} /></p>
            <span className="flight-anchor flight-right" data-flight-anchor data-flight-y="0.5" />
          </div>
          <div className="graph-more">
            <ProjectMoreLink to={databaseProject.route} projectId="projeto-banco-de-dados" />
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
