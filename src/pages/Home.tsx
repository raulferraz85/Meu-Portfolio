import { Avatar } from '../components/Avatar'
import { GlassButton } from '../components/GlassButton'
import { profile } from '../data/profile'

export function Home() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Avatar />
      <div className="hero-copy">
        <p className="eyebrow"><span aria-hidden="true" /> Olá, eu sou</p>
        <h1 id="hero-title">Raul<br /><span>Ferraz<span className="title-dot">.</span></span></h1>
        <p className="hero-intro">{profile.introduction}</p>
        <p className="hero-description">{profile.description}</p>
        <div className="hero-actions">
          <GlassButton className="hero-projects" to="/projetos">Explorar projetos <span aria-hidden="true">↗</span></GlassButton>
          <div className="hero-secondary-actions">
            <GlassButton href={profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></GlassButton>
            <GlassButton href={profile.resume} target="_blank" rel="noopener noreferrer">Ver currículo <span aria-hidden="true">↗</span></GlassButton>
            <GlassButton href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></GlassButton>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span className="eyebrow">Áreas de interesse</span>
        <ul aria-label="Áreas de interesse">{profile.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
      </div>
    </section>
  )
}
