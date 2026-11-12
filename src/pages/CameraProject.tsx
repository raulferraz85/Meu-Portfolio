import { ProjectCaseStudy } from '../components/projects/ProjectCaseStudy'
import { ProjectText } from '../components/projects/ProjectText'
import { cameraProject } from '../data/cameraProject'

export function CameraProject() {
  return (
    <ProjectCaseStudy
      title={cameraProject.detailTitle}
      image={cameraProject.image}
      video={cameraProject.video}
      videoCaption="Demonstração da contagem automática de ovos em ovitrampas"
      videoNotice={cameraProject.videoNotice}
      returnId="projeto-camera-contadora"
      github={cameraProject.github}
    >
      <p><ProjectText text={cameraProject.introduction} /></p>
      {cameraProject.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((text) => <p key={text}><ProjectText text={text} /></p>)}
        </section>
      ))}
    </ProjectCaseStudy>
  )
}
