import { newestFirst } from './chronology.js';
import { referenceCv } from '../../../shared/cv.js';
export const profiles = {
  dev: {
    label: 'Dev', icon: '</>', caption: 'CONCEPTION & DÉVELOPPEMENT',
    title: ['Développeur web', 'full-stack junior.'],
    introduction: 'Chez SOFIP, j’ai réalisé en quatre semaines une application qui permet de retrouver les clés disponibles et de savoir à quel employé une clé a été confiée. J’ai développé l’interface React, l’API Express et les requêtes SQL.',
    objective: 'Titulaire du titre de concepteur développeur d’applications (niveau 6), je recherche un poste junior en développement web.',
    note: 'Une approche nourrie par un parcours technique, entre développement et industrie.',
    skills: referenceCv.skills.filter(group => group.category === 'dev'),
    skillsNote: 'De l’interface React aux données, les outils que j’ai utilisés pour développer mes applications.',
    experiences: newestFirst(referenceCv.experiences),
    training: newestFirst(referenceCv.training),
    cv: "Nathan Lachery - Concepteur développeur d'applications  - CV professionnel.pdf",
  },
  industrie: {
    label: 'Industrie', icon: '⚙', caption: 'MAINTENANCE & INDUSTRIE',
    title: ['Maintenance', 'industrielle.'],
    introduction: 'Chez COMOTEQ, j’ai remplacé un moteur thermique et des pièces défaillantes, et réalisé des travaux de soudure. Chez SEVEL NORD, j’ai participé à la maintenance préventive.',
    objective: 'Je recherche un poste en maintenance industrielle. Titulaire du bac pro MEI, je prépare le titre de technicien supérieur de maintenance industrielle à l’AFPI de Hénin-Beaumont.',
    note: 'Du diagnostic mécanique à la logique informatique, une même attention au fonctionnement des systèmes.',
    skills: referenceCv.skills.filter(group => group.category === 'industry'),
    skillsNote: 'Acquis du bac professionnel, en cours de consolidation en TSMI.',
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
