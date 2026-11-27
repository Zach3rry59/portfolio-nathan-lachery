import Scene, { Tags, Certificate } from '../components/Scene.jsx';
function relevantToProfile(title, maintenance) {
  return maintenance ? /maintenance|mécanicien/i.test(title) : /développeur|développement/i.test(title);
}

function ExperiencePreview({ entries }) {
  return <>
    <h3 className="evidence-heading">{entries.length > 1 ? 'Expériences professionnelles' : 'Expérience professionnelle'}</h3>
    <ul className="field-notes">{entries.map(entry => <li key={entry._id}>
      <div className="field-heading"><strong>{entry.organization}</strong><span>{entry.date}</span></div>
      <p>{entry.description}</p>
    </li>)}</ul>
  </>;
}

function ProjectPreview({ project }) {
  const cover = project.screenshots[0];
  return <>
    <p className="evidence-kicker">{project.context || 'Projet de développement'}</p>
    <h3 className="evidence-heading">{project.title}</h3>
    {cover && <img key={cover.url} className="evidence-capture" src={cover.url} alt={cover.alt} loading="lazy" onError={event => { event.currentTarget.hidden = true; }}/>}
    <p className="evidence-description">{project.problem || project.description}</p>
  </>;
}

export function ProfileScene({ profile, profileKey, project, onNavigate }) {
  const maintenance = profileKey === 'industrie';
  const entries = profile.experiences.filter(entry => relevantToProfile(entry.title, maintenance)).slice(0, 2);
  const hasEvidence = Boolean(project) || entries.length > 0;
  const target = project ? 'portfolio' : 'experience';
  const follow = scene => event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(scene);
  };
  return <Scene id="profile" title="PROFIL" caption={profile.caption} className="profile-section">
    <div className="candidature-layout">
      <div className="candidate-summary">
        <p className="candidate-byline">Nathan Lachery <span>Douai (59) · Permis B</span></p>
        <h2 id="profile-title">{profile.title[0]}<br/><span className="gradient-text">{profile.title[1]}</span></h2>
        <p className="candidate-objective">{profile.objective}</p>
        <div className="candidate-actions">
          <a className="cv-action" href={`/cv/${profileKey}.pdf`} target="_blank" rel="noopener noreferrer">Consulter mon CV <span>PDF ↗</span></a>
          <a className="contact-action" href="#contact" onClick={follow('contact')}>Me contacter <span aria-hidden="true">→</span></a>
        </div>
      </div>
      {hasEvidence && <aside className="candidate-evidence" aria-label={project ? 'Projet à découvrir' : 'Expériences sélectionnées'}>
        {project ? <ProjectPreview project={project}/> : <ExperiencePreview entries={entries}/>}
        <a className="evidence-link" href={`#${target}`} onClick={follow(target)}>{project ? 'Voir mes projets' : 'Voir mes expériences'} <span aria-hidden="true">→</span></a>
      </aside>}
    </div>
  </Scene>;
}
export function SkillsScene({ profile }) {
  return <Scene id="skills" title="02 — LES COMPÉTENCES" caption={profile.caption}><div className="skills-block"><div className="subheading"><h2 id="skills-title">{profile.label === 'Dev' ? 'Développement web' : 'Maintenance industrielle'}</h2><p>{profile.skillsNote}</p><Certificate/></div><div className="skill-groups">{profile.skills.map(group => <div className="skill-group" key={group.label}><h3>{group.label}</h3><Tags items={group.items}/></div>)}</div></div></Scene>;
}
function Timeline({ entries, training, maintenance }) { return entries.map(entry => <article className="timeline-entry" data-relevant={relevantToProfile(entry.title, maintenance)} key={`${entry.date}-${entry.title}`}><div className="entry-date">{entry.date}</div><div><h3>{entry.title}</h3><p className="entry-organization">{entry.organization}</p><p className="entry-description">{training ? entry.detail : entry.description}</p></div></article>); }
export function JourneyScene({ profile, training = false, onNavigate }) {
  const id = training ? 'training' : 'experience';
  const otherScene = training ? 'experience' : 'training';
  return <Scene id={id} title={training ? '04 — LES FORMATIONS' : '03 — LES EXPÉRIENCES'} caption={profile.caption}>
    <div className="journey">
      <div className="journey-label">
        <h2 id={`${id}-title`}>{training ? 'Mes formations' : 'Mes expériences'}</h2>
        <a className="evidence-link" href={`#${otherScene}`} onClick={event => { event.preventDefault(); onNavigate(otherScene); }}>
          {training ? 'Voir mes expériences' : 'Voir mes formations'} <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="journey-content"><div className="timeline-group"><Timeline entries={training ? profile.training : profile.experiences} training={training} maintenance={profile.label === "Industrie"}/></div></div>
    </div>
  </Scene>;
}
