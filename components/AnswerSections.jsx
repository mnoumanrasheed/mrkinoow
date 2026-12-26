import Link from 'next/link';
import styles from './AnswerSections.module.css';

// Visible, answer-first Q&A copy rendered as ordinary crawlable HTML.
// collapsible: native <details> accordion (no JavaScript); the first answer starts open.
export default function AnswerSections({ id, eyebrow, heading, intro, items, nested = false, collapsible = false }) {
  const titleId = `${id}-title`;
  const answer = ({ a, link }) => <>
    <p>{a}</p>
    {link && <Link href={link[1]}>{link[0]} <span aria-hidden="true">↗</span></Link>}
  </>;
  return <section className={styles.answers} id={id} aria-labelledby={titleId}>
    <div className={`${nested ? '' : 'shell '}${styles.inner}`}>
      <header className={styles.header}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 id={titleId}>{heading}</h2>
        {intro && <p>{intro}</p>}
      </header>
      <div className={styles.list}>
        {items.map((item, index) => collapsible
          ? <details key={item.q} className={styles.item} open={index === 0}>
              <summary><span className={styles.num} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{item.q}</h3><span className={styles.icon} aria-hidden="true"/></summary>
              <div className={styles.panel}>{answer(item)}</div>
            </details>
          : <article key={item.q} className={styles.static}><h3>{item.q}</h3>{answer(item)}</article>)}
      </div>
    </div>
  </section>;
}
