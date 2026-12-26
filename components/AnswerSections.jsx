import Link from 'next/link';
import styles from './AnswerSections.module.css';

// Visible, answer-first Q&A copy rendered as ordinary crawlable HTML.
export default function AnswerSections({ id, eyebrow, heading, intro, items, nested = false }) {
  const titleId = `${id}-title`;
  return <section className={styles.answers} id={id} aria-labelledby={titleId}>
    <div className={`${nested ? '' : 'shell '}${styles.inner}`}>
      <header className={styles.header}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 id={titleId}>{heading}</h2>
        {intro && <p>{intro}</p>}
      </header>
      <div className={styles.list}>
        {items.map(({ q, a, link }) => <article key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
          {link && <Link href={link[1]}>{link[0]} <span aria-hidden="true">↗</span></Link>}
        </article>)}
      </div>
    </div>
  </section>;
}
