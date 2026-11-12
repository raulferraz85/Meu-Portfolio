import { ProjectCaseStudy } from '../components/projects/ProjectCaseStudy'
import { ProjectText } from '../components/projects/ProjectText'
import { graphProject } from '../data/projects'
import { graphProjectDetails } from '../data/graphProjectDetails'

export function GraphProject() {
  return (
    <ProjectCaseStudy title={graphProjectDetails.title} image={graphProject.image} video={graphProjectDetails.video} videoCaption="Aproximadamente 4 minutos sobre o projeto" returnId="projeto-grafos" github={graphProjectDetails.github}>
        {graphProjectDetails.introduction.map((text) => <p key={text}><ProjectText text={text} /></p>)}
        {graphProjectDetails.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((text) => <p key={text}><ProjectText text={text} /></p>)}
          </section>
        ))}
    </ProjectCaseStudy>
  )
}
