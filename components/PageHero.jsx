// Full-viewport editorial hero with a premium orchard photograph, shared by the footer pages.
export default function PageHero({ image, position = 'center', index, eyebrow, title, lead, actions, facts = [], cue = '#content', children }) {
  return <section className="page-hero">
    <img className="page-hero-image" src={image} alt="" width="2000" height="1125" fetchPriority="high" decoding="async" style={{ objectPosition: position }} />
    <div className="page-hero-shade" aria-hidden="true" />
    <div className="page-hero-frame" aria-hidden="true" />
    <div className="shell page-hero-inner">
      <div className="page-hero-top">{children}{index && <span className="page-hero-index" aria-hidden="true">{index}</span>}</div>
      <div className="page-hero-copy">
        <span className="page-hero-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {actions && <div className="page-hero-actions">{actions}</div>}
      </div>
      {facts.length > 0 && <dl className="page-hero-facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
    </div>
    <a className="page-hero-cue" href={cue} aria-label="Scroll to content"><i aria-hidden="true" /></a>
  </section>;
}
