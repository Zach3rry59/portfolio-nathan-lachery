import { devSkillAdditions, deliverySkills } from './dev-skills.js';

export const referenceCv = {
  "experiences": [
    {
      "_id": "100000000000000000000001",
      "date": "2024 · 4 semaines",
      "title": "Développeur d’applications stagiaire",
      "organization": "SOFIP · Douai",
      "description": "Réalisation en autonomie d’une application de gestion de clés : suivi des clés, utilisateurs et droits d’accès. Interfaces React / TypeScript, API REST et mises à jour en temps réel."
    },
    {
      "_id": "100000000000000000000002",
      "date": "2014 et 2015",
      "title": "Mécanicien",
      "organization": "COMOTEQ",
      "description": "Remplacement d’un moteur thermique et de pièces défaillantes. Travaux de soudure."
    },
    {
      "_id": "100000000000000000000003",
      "date": "Mai – juin 2013",
      "title": "Stagiaire en maintenance industrielle",
      "organization": "SEVEL NORD",
      "description": "Participation à la maintenance préventive et systématique. Observation d’interventions de maintenance curative."
    }
  ],
  "training": [
    {
      "_id": "200000000000000000000001",
      "date": "En cours",
      "title": "Technicien supérieur de maintenance industrielle",
      "organization": "AFPI · Hénin-Beaumont",
      "detail": "TSMI · Fin prévue : mai 2027"
    },
    {
      "_id": "200000000000000000000002",
      "date": "2024",
      "title": "Concepteur développeur d’applications",
      "organization": "SOFIP · Douai",
      "detail": "Titre professionnel · Niveau 6"
    },
    {
      "_id": "200000000000000000000003",
      "date": "2022",
      "title": "Développeur web et web mobile",
      "organization": "SOFIP · Douai",
      "detail": "Titre professionnel · Niveau 5"
    },
    {
      "_id": "200000000000000000000004",
      "date": "2016",
      "title": "BTS Maintenance industrielle",
      "organization": "Lycée La Salle Deforest de Lewarde · Douai",
      "detail": "Première année suivie"
    },
    {
      "_id": "200000000000000000000005",
      "date": "2015",
      "title": "Bac professionnel MEI",
      "organization": "Lycée La Salle Deforest de Lewarde · Douai",
      "detail": "Maintenance des équipements industriels"
    }
  ],
  "skills": [
    {
      "_id": "300000000000000000000001",
      "label": "01 / Interface",
      "items": [
        "React",
        "TypeScript",
        "JavaScript",
        "HTML / CSS",
        "Tailwind CSS",
        ...devSkillAdditions['300000000000000000000001']
      ],
      "category": "dev"
    },
    {
      "_id": "300000000000000000000002",
      "label": "02 / Application & données",
      "items": [
        "Node.js",
        "Express",
        "API REST",
        "SQL",
        "MySQL / MariaDB",
        "Socket.io",
        ...devSkillAdditions['300000000000000000000002']
      ],
      "category": "dev"
    },
    {
      "_id": "300000000000000000000003",
      "label": "03 / Méthode & outils",
      "items": [
        "Git",
        "Agile / Kanban",
        "Authentification",
        "Droits d’accès",
        ...devSkillAdditions['300000000000000000000003']
      ],
      "category": "dev"
    },
    deliverySkills,
    {
      "_id": "300000000000000000000004",
      "label": "01 / Maintenance",
      "items": [
        "Maintenance préventive",
        "Maintenance corrective",
        "Diagnostic de panne"
      ],
      "category": "industry"
    },
    {
      "_id": "300000000000000000000005",
      "label": "02 / Systèmes industriels",
      "items": [
        "Mécanique",
        "Électricité industrielle",
        "Pneumatique",
        "Hydraulique",
        "Automatismes"
      ],
      "category": "industry"
    },
    {
      "_id": "300000000000000000000006",
      "label": "03 / Compétences complémentaires",
      "items": [
        "Programmation",
        "Bases de données"
      ],
      "category": "industry"
    }
  ]
};
