export const publicSite = 'https://nathan-lachery.pages.dev';
export const publicPages = {
  '/': { title: 'Nathan Lachery — Développement × Maintenance', description: 'Nathan Lachery, à Douai. Découvrez mes candidatures en développement web junior et en maintenance industrielle, mes réalisations et le CV de chaque métier.' },
  '/dev': { title: 'Nathan Lachery — Développeur d’applications junior', description: 'Développeur d’applications junior à Douai, diplômé CDA. Projets React et Node.js, expériences, compétences et CV.' },
  '/maintenance': { title: 'Nathan Lachery — Maintenance industrielle à Douai', description: 'Je recherche un poste en maintenance industrielle. Bac pro MEI, formation TSMI en cours, pratique mécanique chez COMOTEQ et maintenance préventive chez SEVEL NORD.' },
};
export function profileFromPath(path) { return path.replace(/\/$/, '') === '/maintenance' ? 'industrie' : 'dev'; }
export function profilePath(profile) { return profile === 'industrie' ? '/maintenance' : '/dev'; }
export function initialScene(path) { return ['/dev','/maintenance'].includes(path.replace(/\/$/, '')) ? 'profile' : 'home'; }
