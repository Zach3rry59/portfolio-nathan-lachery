export const entryLabels = Object.freeze({ home: 'Accueil', dev: 'Développement', maintenance: 'Maintenance' });
export const actionLabels = Object.freeze({
  cv: 'Ouvrir un CV', linkedin: 'Voir LinkedIn', certificate: 'Vérifier le certificat C1',
  contactForm: 'Ouvrir le formulaire', email: 'Écrire par email',
});
export const audienceKeys = [...Object.keys(entryLabels), ...Object.keys(actionLabels)];
