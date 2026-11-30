export default function Scene({ id, title, caption, children, className = '' }) {
  return <section id={id} className={`section ${className}`} tabIndex={-1} aria-labelledby={`${id}-title`}><div className="container"><div className="section-label"><span>{title}</span><span>{caption}</span></div>{children}</div></section>;
}
export function Tags({ items }) { return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>; }
export function Certificate() {
  return <a className="language-certificate" href="https://cert.efset.org/ZL3F62" target="_blank" rel="noopener noreferrer">
    <strong>C1</strong><span>Anglais avancé · EF SET<small>63/100 · Voir le certificat ↗</small></span>
  </a>;
}
