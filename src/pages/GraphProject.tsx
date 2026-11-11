import { GlassButton } from '../components/GlassButton'
import { ProjectCaseStudy } from '../components/projects/ProjectCaseStudy'
import { ProjectText } from '../components/projects/ProjectText'
import { graphProject } from '../data/projects'
import { graphProjectDetails } from '../data/graphProjectDetails'

export function GraphProject() {
  return (
    <ProjectCaseStudy title={graphProjectDetails.title} image={graphProject.image} video={graphProjectDetails.video} videoCaption="Aproximadamente 4 minutos sobre o projeto">
        {graphProjectDetails.introduction.map((text) => <p key={text}><ProjectText text={text} /></p>)}
        {graphProjectDetails.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((text) => <p key={text}><ProjectText text={text} /></p>)}
          </section>
        ))}
        <GlassButton className="project-small-button" href={graphProjectDetails.github} target="_blank" rel="noopener noreferrer">Ver projeto no GitHub <span aria-hidden="true">↗</span></GlassButton>
    </ProjectCaseStudy>
  )
}
