import { newestFirst } from './chronology.js';
import { referenceCv } from '../../../shared/cv.js';
export const profiles = {
  dev: {
    label: 'Dev', icon: '</>', caption: 'CONCEPTION & DÉVELOPPEMENT',
    title: ['Développeur web', 'full-stack junior.'],
    objective: 'Diplômé du titre de concepteur développeur d’applications (niveau 6), je recherche un poste junior pour développer des applications avec React et Node.js.',
    skills: referenceCv.skills.filter(group => group.category === 'dev'),
    skillsNote: 'Chez SOFIP, j’ai réalisé une application de gestion de clés avec SQL et Socket.IO. Pour ce portfolio, j’ai conteneurisé l’API avec Docker et déployé le site sur Cloudflare Pages et Render.',
    experiences: newestFirst(referenceCv.experiences),
    training: newestFirst(referenceCv.training),
    cv: "Nathan Lachery - Concepteur développeur d'applications  - CV professionnel.pdf",
  },
  industrie: {
    label: 'Industrie', icon: '⚙', caption: 'MAINTENANCE & INDUSTRIE',
    title: ['Maintenance', 'industrielle.'],
    objective: 'Je recherche un poste en maintenance industrielle. Titulaire du bac pro MEI, je prépare le titre de technicien supérieur de maintenance industrielle à l’AFPI de Hénin-Beaumont.',
    skills: referenceCv.skills.filter(group => group.category === 'industry'),
    skillsNote: 'Je consolide mes acquis du bac pro MEI à l’AFPI. Chez COMOTEQ, j’ai remplacé un moteur thermique et réalisé des travaux de soudure. Chez SEVEL NORD, j’ai participé à la maintenance préventive et systématique. Je suis habilitable BR, B2V et BC.',
    experiences: newestFirst(referenceCv.experiences),
    training: newestFirst(referenceCv.training),
    cv: 'Nathan Lachery - Maintenance industrielle - CV professionnel.pdf',
  },
};

export const project = {
  title: 'Gestion de clés', date: '2024', context: 'SOFIP · Stage de 4 semaines',
  description: 'Une application réalisée seul pour la SOFIP, pour suivre les clés, les utilisateurs et leurs droits d’accès.',
  stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js / Express', 'MySQL / MariaDB', 'Socket.io'],
  features: [
    ['Interface', 'Interfaces React / TypeScript et Tailwind CSS.'],
    ['Accès & données', 'API REST, authentification et gestion des droits d’accès.'],
    ['Temps réel', 'Mises à jour avec Socket.io.'],
  ],
  repository: 'https://github.com/Zach3rry59/projet_stage',
};
