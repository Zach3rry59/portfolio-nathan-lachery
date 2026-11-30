import Scene, { Certificate } from '../components/Scene.jsx';
import { relevantToProfile } from '../data/cv-focus.js';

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
  const entries = profile.experiences.filter(entry => relevantToProfile(entry, profileKey)).slice(0, 2);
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
          <a className="contact-action" href="https://www.linkedin.com/in/nathan-lachery/" target="_blank" rel="noopener noreferrer">Mon LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
        <Certificate/>
      </div>
      {hasEvidence && <aside className="candidate-evidence" aria-label={project ? 'Projet à découvrir' : 'Expériences sélectionnées'}>
        {project ? <ProjectPreview project={project}/> : <ExperiencePreview entries={entries}/>}
        <a className="evidence-link" href={`#${target}`} onClick={follow(target)}>{project ? 'Voir mes projets' : 'Voir mes expériences'} <span aria-hidden="true">→</span></a>
      </aside>}
    </div>
  </Scene>;
}
export function SkillsScene({ profile }) {
  return <Scene id="skills" title="COMPÉTENCES" caption={profile.caption}>
    <div className="career-spread">
      <div className="career-intro">
        <h2 id="skills-title"><span>Mes</span> compétences</h2>
        <p>{profile.skillsNote}</p>
        <Certificate/>
      </div>
      <div className="skill-catalog">{profile.skills.map(group => <section key={group._id || group.label}>
        <h3>{group.label.replace(/^\d+\s*\/\s*/, '')}</h3>
        <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
      </section>)}</div>
    </div>
  </Scene>;
}

const journeyTabs = [['experience', 'Expériences'], ['training', 'Formations']];

export function JourneyScene({ profile, profileKey, training = false, onNavigate }) {
  const id = training ? 'training' : 'experience';
  const entries = training ? profile.training : profile.experiences;
  return <Scene id={id} title="PARCOURS PROFESSIONNEL" caption={profile.caption}>
    <div className="career-spread">
      <div className="career-intro">
        <h2 id={id + '-title'}><span>Mes</span> {training ? 'formations' : 'expériences'}</h2>
        <nav className="career-switch" aria-label="Rubriques du parcours">
          {journeyTabs.map(([scene, label]) => <a key={scene} href={'#' + scene} aria-current={scene === id ? 'location' : undefined}
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate(scene);
            }}>{label}</a>)}
        </nav>
        <a className="career-cv" href={'/cv/' + profileKey + '.pdf'} target="_blank" rel="noopener noreferrer">Consulter mon CV <span>PDF ↗</span></a>
      </div>
      <ol className="career-records">{entries.map(entry => <li className="career-record" key={entry._id} data-relevant={relevantToProfile(entry, profileKey)}>
        <div className="record-date">{entry.date}</div>
        <div className="record-copy">
          <h3>{entry.title}</h3>
          <p className="record-place">{entry.organization}</p>
          <p className="record-detail">{training ? entry.detail : entry.description}</p>
        </div>
      </li>)}</ol>
    </div>
  </Scene>;
}
