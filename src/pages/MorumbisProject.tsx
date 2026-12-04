import { ProjectCaseStudy } from '../components/projects/ProjectCaseStudy'
import { ProjectText } from '../components/projects/ProjectText'
import { morumbisProject } from '../data/morumbisProject'

export function MorumbisProject() {
  return (
    <ProjectCaseStudy
      title={morumbisProject.title}
      image={morumbisProject.image}
      video={morumbisProject.video}
      videoCaption={morumbisProject.videoCaption}
      returnId="projeto-morumbis"
    >
      <section>
        <h2>Sobre o projeto</h2>
        {morumbisProject.introduction.map((text) => <p key={text}><ProjectText text={text} /></p>)}
      </section>
      {morumbisProject.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((text) => <p key={text}><ProjectText text={text} /></p>)}
        </section>
      ))}
      <section>
        <h2>Tecnologias utilizadas</h2>
        <p>{morumbisProject.technologies.join(' · ')}.</p>
      </section>
    </ProjectCaseStudy>
  )
}
