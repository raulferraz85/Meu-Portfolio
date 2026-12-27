import { ProjectCaseStudy } from '../components/projects/ProjectCaseStudy'
import { ProjectText } from '../components/projects/ProjectText'
import { cenaStudioProject } from '../data/cenaStudioProject'

export function CenaStudioProject() {
  return (
    <ProjectCaseStudy
      title={cenaStudioProject.detailTitle}
      image={cenaStudioProject.image}
      video={cenaStudioProject.video}
      videoCaption="Demonstração do Cena Studio"
      returnId="projeto-cena-studio"
      externalLink={cenaStudioProject.externalLink}
    >
      {cenaStudioProject.description.map((text) => <p key={text}><ProjectText text={text} /></p>)}
      <section>
        <h2>Tecnologias</h2>
        <p>{cenaStudioProject.technologies}</p>
      </section>
      <section>
        <h2>Classificação do projeto</h2>
        <p>{cenaStudioProject.classification}</p>
      </section>
    </ProjectCaseStudy>
  )
}
