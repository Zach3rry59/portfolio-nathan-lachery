import Scene from '../components/Scene.jsx';
import ProjectCarousel from '../components/ProjectCarousel.jsx';
export default function PortfolioScene({ projects, status, retry, category }) {
  return <Scene id="portfolio" title="05 — PORTFOLIO" caption={category === 'dev' ? 'DE L’IDÉE À L’APPLICATION' : 'TECHNIQUE & RÉALISATIONS'} className="portfolio-section">
    {status === 'loading' && <span className="sr-only project-loading" role="status">Actualisation des projets…</span>}
    <div className="collection-heading"><h2 id="portfolio-title"><span>Mes</span> projets</h2>
      {category === 'dev' && <a className="career-cv" href="https://github.com/Zach3rry59" target="_blank" rel="noopener noreferrer">Mon GitHub <span aria-hidden="true">↗</span></a>}
    </div>
    {status === 'fallback' && <p className="api-notice" role="status">Connexion indisponible. La dernière sélection disponible reste consultable. <button onClick={retry}>Réessayer</button></p>}
    <ProjectCarousel projects={projects}/>
  </Scene>;
}
