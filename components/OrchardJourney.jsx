'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import styles from './OrchardJourney.module.css';

const scenes = [
  { number: '01', label: 'The Origin', title: <>Rooted <i>in</i> nature.</>, text: 'Where warmth, good soil and patience bring our favourite citrus to life.', image: '/images/farm/orchard-harvest-premium-md.webp', alt: 'Kinnows growing in Mr. Kinoow’s Punjab orchard', cap: 'Grown with the seasons' },
  { number: '02', label: 'The Fruit', title: <>Meet the <i>Kinnow.</i></>, text: 'A bright burst of flavour. A moment worth slowing down for.', image: '/images/farm/kinnow-closeup-premium-md.webp', alt: 'Fresh kinnow naturally growing among green leaves', cap: 'Naturally full of life' },
  { number: '03', label: 'The Sensation', title: <>A little <i>sunshine.</i></>, text: 'The colour. The fragrance. That first, unforgettable juicy bite.', image: '/images/farm/natural-kinnows-premium-md.webp', alt: 'Natural kinnow texture in the orchard', cap: 'Taste the moment' },
  { number: '04', label: 'The Promise', title: <>Made to <i>delight.</i></>, text: 'Beautifully presented. Thoughtfully selected. Ready to be shared.', image: '/images/farm/kinnow-texture-premium-md.webp', alt: 'Ripe kinnows nestled among orchard branches', cap: 'The Mr. Kinoow experience' },
];

const AUTO_MS = 6500;

// One-screen replacement for the old scroll-jacked chapters: four panels, the active one opens up.
export default function OrchardJourney() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !('IntersectionObserver' in window)) { setInView(true); return undefined; }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % scenes.length), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, inView]);

  return (
    <section
      ref={rootRef}
      className={styles.journey}
      aria-label="The Mr. Kinoow experience"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPaused(true); }}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={`shell ${styles.head}`}>
        <div>
          <span className="eyebrow">THE JOURNEY</span>
          <h2>From the branch,<br /><em>to your table.</em></h2>
        </div>
        <div className={styles.counter} aria-hidden="true"><b>{scenes[active].number}</b><span>/ 04</span></div>
      </div>

      <div className={`shell ${styles.panels}`}>
        {scenes.map((scene, index) => {
          const open = active === index;
          return (
            <article
              key={scene.number}
              className={`${styles.panel} ${open ? styles.open : ''}`}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(index); }}
            >
              <img className={styles.photo} src={scene.image} alt={open ? scene.alt : ''} loading="lazy" decoding="async" />
              <span className={styles.shade} aria-hidden="true" />
              <button type="button" className={styles.tab} onClick={() => setActive(index)} aria-expanded={open} aria-label={`Show ${scene.label}`}>
                <span className={styles.tabNumber}>{scene.number}</span>
                <span className={styles.tabLabel}>{scene.label}</span>
              </button>
              <div className={styles.copy} aria-hidden={!open}>
                <span className={styles.kicker}>{scene.number} · {scene.label}</span>
                <h3>{scene.title}</h3>
                <p>{scene.text}</p>
                <span className={styles.cap}>{scene.cap}</span>
              </div>
              {open && <span className={styles.progress} key={`${index}-${paused}`} style={{ animationDuration: `${AUTO_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} aria-hidden="true" />}
            </article>
          );
        })}
      </div>

      <div className={`shell ${styles.foot}`}>
        <Link className="text-link" href="/our-story">Read our story <Icon name="arrow" size={20} /></Link>
      </div>
    </section>
  );
}
