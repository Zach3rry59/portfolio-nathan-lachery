export const publicSite = 'https://nathan-lachery.pages.dev';
export const landingIntro = 'Je recherche un poste en développement web junior ou en maintenance industrielle.';
export const landingEvidence = {
  dev: 'Chez SOFIP, j’ai réalisé en quatre semaines une application de gestion de clés avec React et des mises à jour en temps réel.',
  industrie: 'Titulaire du bac pro MEI, je prépare le TSMI à l’AFPI. Chez COMOTEQ, j’ai travaillé sur le remplacement d’un moteur thermique.',
};
export const publicPages = {
  '/': { title: 'Nathan Lachery — Développement web et maintenance industrielle', description: 'Nathan Lachery, à Douai. Découvrez mes candidatures en développement web junior et en maintenance industrielle, mes réalisations et le CV de chaque métier.' },
  '/dev': { title: 'Nathan Lachery — Développeur d’applications junior', description: 'Diplômé du titre de concepteur développeur d’applications à Douai, je recherche un poste junior en React et Node.js. Chez SOFIP, j’ai réalisé une application de gestion de clés.' },
  '/maintenance': { title: 'Nathan Lachery — Maintenance industrielle à Douai', description: 'Je recherche un poste en maintenance industrielle. Bac pro MEI, formation TSMI en cours, pratique mécanique chez COMOTEQ et maintenance préventive chez SEVEL NORD.' },
};
export function profileFromPath(path) { return path.replace(/\/$/, '') === '/maintenance' ? 'industrie' : 'dev'; }
export function profilePath(profile) { return profile === 'industrie' ? '/maintenance' : '/dev'; }
export function initialScene(path) { return ['/dev','/maintenance'].includes(path.replace(/\/$/, '')) ? 'profile' : 'home'; }
