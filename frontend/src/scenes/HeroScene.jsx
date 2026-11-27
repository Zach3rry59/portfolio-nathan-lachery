import { profilePath } from '../../../shared/public-pages.js';

const choices = [
  { key: 'dev', tone: 'dev', icon: '</>', title: 'Développement web', detail: 'React, Node.js et applications métier' },
  { key: 'industrie', tone: 'industry', icon: '⚙', title: 'Maintenance industrielle', detail: 'Mécanique, soudure et préventif' },
];

export default function HeroScene({ onSelect, onNavigate }) {
  return <section className="hero" id="home" aria-labelledby="home-title" tabIndex={-1}>
    <div className="hero-scene" aria-hidden="true"><div className="orbital"><div className="orbit orbit--one"/><div className="orbit orbit--two"/><div className="orbit orbit--three"/><div className="planet"><div className="planet-grid"/></div><span className="satellite"/><span className="orbital-cross">+</span></div></div>
    <div className="container hero-content">
      <div className="hero-topline"><span className="eyebrow"><span className="status-dot"/>En recherche d’emploi</span><span className="mono hero-coordinate">Douai (59) · Permis B</span></div>
      <div className="hero-heading">
        <h1 id="home-title">Nathan<br/><span className="gradient-text">Lachery<span className="title-dot">.</span></span></h1>
        <p className="hero-subtitle">Développeur d’applications diplômé,<br/>en formation de maintenance industrielle.</p>
      </div>
      <div className="hero-bottom">
        <p className="hero-choice-prompt">Quel parcours <br/>souhaitez-vous découvrir ?</p>
        <div className="profile-choices" aria-label="Choisir un profil">
          {choices.map(({ key, tone, icon, title, detail }) => <a key={key} className={`profile-choice choice-${tone}`} href={profilePath(key)} data-select={key} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onSelect(key);
          }}>
            <span className="choice-icon" aria-hidden="true">{icon}</span>
            <span className="choice-copy"><strong>{title}</strong><span>{detail}</span></span>
            <span className="choice-arrow" aria-hidden="true">→</span>
          </a>)}
        </div>
      </div>
      <div className="hero-baseline"><a href="#contact" onClick={event => { event.preventDefault(); onNavigate('contact'); }}>Me contacter <span aria-hidden="true">↗</span></a></div>
    </div>
  </section>;
}
