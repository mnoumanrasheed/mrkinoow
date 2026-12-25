'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './PremiumLoader.module.css';

const STORAGE_KEY = 'mrkinoow-cinematic-loader-v2';
const MIN_MS = 1700;
const STAGES = ['Entering the orchard', 'Selecting the harvest', 'Packing your 10 KG box'];
const RING = 2 * Math.PI * 92;

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function PremiumLoader() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [phase, setPhase] = useState('visible');
  const [progress, setProgress] = useState(0);
  const [routeKey, setRouteKey] = useState(0);

  useEffect(() => {
    if (document.documentElement.dataset.loader === 'seen') {
      setPhase('hidden');
      return undefined;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let raf = 0;
    let leaveTimer = 0;
    let hideTimer = 0;
    let cancelled = false;

    const done = () => {
      setPhase('hidden');
      document.body.style.overflow = previousOverflow;
      document.documentElement.dataset.loader = 'seen';
      try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch {}
    };

    if (reduced) {
      setProgress(100);
      leaveTimer = window.setTimeout(() => setPhase('leaving'), 140);
      hideTimer = window.setTimeout(done, 300);
    } else {
      const start = performance.now();
      const assets = Promise.race([
        Promise.all([
          new Promise((resolve) => {
            const mark = document.querySelector(`img.${styles.mark}`);
            if (!mark || mark.complete) resolve();
            else { mark.addEventListener('load', resolve, { once: true }); mark.addEventListener('error', resolve, { once: true }); }
          }),
          document.fonts?.ready?.catch(() => undefined) || Promise.resolve(),
        ]),
        new Promise((resolve) => window.setTimeout(resolve, 1200)),
      ]);
      let ready = false;
      assets.then(() => { ready = true; });
      const tick = (now) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / MIN_MS);
        // Never claim 100% before the logo and fonts are really loaded.
        const value = Math.round(easeInOut(t) * (ready || t < 0.8 ? 100 : 92));
        setProgress(value);
        if (t < 1 || !ready) { raf = requestAnimationFrame(tick); return; }
        setProgress(100);
        leaveTimer = window.setTimeout(() => setPhase('leaving'), 250);
        hideTimer = window.setTimeout(done, 250 + 1050);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setRouteKey((k) => k + 1);
    }
  }, [pathname]);

  const stage = progress < 34 ? STAGES[0] : progress < 72 ? STAGES[1] : STAGES[2];

  return (
    <>
      {routeKey > 0 && <div key={routeKey} className={styles.routeBar} aria-hidden="true" />}
      {phase !== 'hidden' && (
        <div className={`${styles.loader} ${phase === 'leaving' ? styles.leaving : ''}`} role="status" aria-label="Loading Mr. Kinoow storefront">
          <div className={`${styles.curtain} ${styles.curtainTop}`} aria-hidden="true" />
          <div className={`${styles.curtain} ${styles.curtainBottom}`} aria-hidden="true" />
          <div className={styles.content}>
            <div className={styles.glow} aria-hidden="true" />
            <span className={styles.corners} aria-hidden="true"><i /><i /><i /><i /></span>
            <span className={styles.rings} aria-hidden="true"><i /><i /><i /></span>
            <span className={styles.dust} aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--d': `${(i % 7) * -1.1}s`, '--s': `${4.5 + (i % 5) * 0.8}s` }} />)}</span>

            <div className={styles.topline} aria-hidden="true"><span>Mr. Kinoow &middot; Sargodha</span><span>Direct orchard collection</span></div>

            <div className={styles.emblem} aria-hidden="true">
              <svg viewBox="0 0 200 200" className={styles.ringSvg}>
                <circle cx="100" cy="100" r="92" className={styles.ringTrack} />
                <circle cx="100" cy="100" r="92" className={styles.ringFill} style={{ strokeDasharray: RING, strokeDashoffset: RING * (1 - progress / 100) }} />
                <circle cx="100" cy="100" r="78" className={styles.ringThin} />
              </svg>
              <span className={styles.ticks} />
              <span className={styles.spinner} />
              <span className={styles.head} style={{ transform: `rotate(${progress * 3.6}deg)` }}><i /></span>
              <img className={styles.mark} src="/images/brand/mr-kinoow-mark.webp" alt="" width="120" height="120" decoding="sync" fetchPriority="high" />
            </div>

            <div className={styles.wordmark} aria-hidden="true">
              {'Mr. Kinoow'.split('').map((char, index) => (
                <span key={index} className={`${styles.letter} ${index > 3 ? styles.gold : ''}`} style={{ animationDelay: `${0.2 + index * 0.045}s` }}>{char === ' ' ? '\u00A0' : char}</span>
              ))}
            </div>
            <p className={styles.tagline} aria-hidden="true">From our farm to your doorstep</p>

            <div className={styles.bottom} aria-hidden="true">
              <div className={styles.counter}><b>{String(progress).padStart(3, '0')}</b><span>%</span></div>
              <div className={styles.status}>{stage}</div>
            </div>
            <div className={styles.bar} aria-hidden="true"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
          </div>
          <span className="sr-only">Loading</span>
        </div>
      )}
    </>
  );
}
