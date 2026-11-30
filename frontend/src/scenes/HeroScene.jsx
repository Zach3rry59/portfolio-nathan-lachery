import { landingEvidence, landingIntro, profilePath } from '../../../shared/public-pages.js';

const choices = [
  { key: 'dev', tone: 'dev', icon: '</>', title: 'Développement web', detail: 'React, Node.js et applications métier' },
  { key: 'industrie', tone: 'industry', icon: '⚙', title: 'Maintenance industrielle', detail: 'Mécanique, soudure et préventif' },
];

export default function HeroScene({ landing, onSelect, onNavigate }) {
  return <section className={landing ? "hero landing-hero" : "hero"} id="home" aria-labelledby="home-title" tabIndex={-1}>
    <div className="hero-scene" aria-hidden="true"><div className="orbital"><div className="orbit orbit--one"/><div className="orbit orbit--two"/><div className="orbit orbit--three"/><div className="planet"/><span className="satellite"/><span className="orbital-cross">+</span></div></div>
    <div className="container hero-content">
      <div className="hero-topline"><span className="eyebrow"><span className="status-dot"/>En recherche d’emploi</span><span className="mono hero-coordinate">Douai (59) · Permis B</span></div>
      <div className="hero-heading">
        <h1 id="home-title">Nathan<br/><span className="gradient-text">Lachery<span className="title-dot">.</span></span></h1>
        <p className="hero-subtitle">{landing ? landingIntro : <>Développeur d’applications diplômé,<br/>en formation de maintenance industrielle.</>}</p>
        {landing && <nav className="landing-actions" aria-label="Contact et candidature">
          <a className="cv-action" href="#contact" onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onNavigate('contact');
          }}>Me contacter</a>
          <a href="/cv/dev.pdf" target="_blank" rel="noopener noreferrer">CV Dev <small>PDF</small></a>
          <a href="/cv/industrie.pdf" target="_blank" rel="noopener noreferrer">CV Maintenance <small>PDF</small></a>
          <a href="https://www.linkedin.com/in/nathan-lachery/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </nav>}
      </div>
      <div className="hero-bottom">
        {!landing && <a className="hero-contact" href="#contact" onClick={event => { event.preventDefault(); onNavigate('contact'); }}>Me contacter <span aria-hidden="true">↗</span></a>}
        <div className="profile-choices" aria-label="Choisir un profil">
          {choices.map(({ key, tone, icon, title, detail }) => <a key={key} className={`profile-choice choice-${tone}`} href={profilePath(key)} data-select={key} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onSelect(key);
          }}>
            <span className="choice-icon" aria-hidden="true">{icon}</span>
            <span className="choice-copy"><strong>{title}</strong><span>{landing ? landingEvidence[key] : detail}</span></span>
            <span className="choice-arrow" aria-hidden="true">→</span>
          </a>)}
        </div>
      </div>
    </div>
  </section>;
}
