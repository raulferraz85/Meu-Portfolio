import { ProjectCaseStudy } from '../components/projects/ProjectCaseStudy'
import { ProjectText } from '../components/projects/ProjectText'
import { databaseProject } from '../data/databaseProject'

export function DatabaseProject() {
  return (
    <ProjectCaseStudy
      title={databaseProject.title}
      image={databaseProject.image}
      video={databaseProject.video}
      videoCaption="Demonstração do projeto de banco de dados"
      returnId="projeto-banco-de-dados"
      github={databaseProject.github}
    >
      {databaseProject.description.map((text) => <p key={text}><ProjectText text={text} /></p>)}
    </ProjectCaseStudy>
  )
}
