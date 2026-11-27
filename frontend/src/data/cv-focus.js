const subjects = {
  industrie: /\b(?:mei|tsmi|maintenance|mecani(?:que|cien|cienne)s?)\b/,
  dev: /\b(?:cda|dwwm|developpe(?:ment|ur|use)s?)\b/,
};

function normalize(text = '') {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function relevantToProfile(entry, profile) {
  const title = normalize(entry.title);
  const pattern = subjects[profile];
  if (Object.values(subjects).some(subject => subject.test(title))) return pattern.test(title);
  return pattern.test(normalize(entry.detail));
}
