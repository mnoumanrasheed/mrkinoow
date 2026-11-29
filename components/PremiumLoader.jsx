'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './PremiumLoader.module.css';

const STORAGE_KEY = 'mrkinoow-cinematic-loader-v2';
const STATUS_STAGES = [
  'Entering the orchard',
  'Selecting seasonal harvest',
  'Preparing 10 KG collections',
];

export default function PremiumLoader() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [phase, setPhase] = useState('visible');
  const [progress, setProgress] = useState(0);
  const [routeKey, setRouteKey] = useState(0);

  useEffect(() => {
    const alreadySeen = document.documentElement.dataset.loader === 'seen';
    if (alreadySeen) {
      setPhase('hidden');
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (reducedMotion) {
      setProgress(100);
      const leaveTimer = window.setTimeout(() => setPhase('leaving'), 140);
      const hideTimer = window.setTimeout(() => {
        setPhase('hidden');
        document.body.style.overflow = previousOverflow;
        document.documentElement.dataset.loader = 'seen';
        try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch {}
      }, 280);
      return () => {
        window.clearTimeout(leaveTimer);
        window.clearTimeout(hideTimer);
        document.body.style.overflow = previousOverflow;
      };
    }

    const fillDuration = 1150;
    const startTime = performance.now();
    let rafId = 0;
    let leaveTimer = 0;
    let hideTimer = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / fillDuration);
      // Smooth ease-in-out cubic curve
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        leaveTimer = window.setTimeout(() => setPhase('leaving'), 140);
        hideTimer = window.setTimeout(() => {
          setPhase('hidden');
          document.body.style.overflow = previousOverflow;
          document.documentElement.dataset.loader = 'seen';
          try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch {}
        }, 960);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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

  const stageLabel =
    progress < 38 ? STATUS_STAGES[0] : progress < 76 ? STATUS_STAGES[1] : STATUS_STAGES[2];

  return (
    <>
      {routeKey > 0 && <div key={routeKey} className={styles.routeBar} aria-hidden="true" />}
      {phase !== 'hidden' && (
        <div
          className={`${styles.loader} ${phase === 'leaving' ? styles.leaving : ''}`}
          role="status"
          aria-label="Loading Mr. Kinoow storefront"
        >
          <div className={styles.curtainTop} aria-hidden="true" />
          <div className={styles.curtainBottom} aria-hidden="true" />
          <div className={styles.aura} aria-hidden="true" />
          <div className={styles.filmGrain} aria-hidden="true" />

          <div className={`${styles.cornerRow} ${styles.cornerTop}`} aria-hidden="true">
            <span>Mr. Kinoow &middot; Sargodha</span>
            <span>Direct Orchard Collection</span>
          </div>

          <div className={styles.stage}>
            <div className={styles.crestScene} aria-hidden="true">
              <span className={`${styles.orbit} ${styles.orbitOuter}`} />
              <span className={`${styles.orbit} ${styles.orbitInner}`} />
              <span className={styles.crestAxis} />
              <div className={styles.crestWrap}>
                <span className={styles.crestRing} />
                <img
                  className={styles.crestMark}
                  src="/images/brand/mr-kinoow-mark.webp"
                  alt=""
                  width="120"
                  height="120"
                  decoding="async"
                />
              </div>
            </div>

            <div className={styles.titleRule} aria-hidden="true">
              <i />
              <p className={styles.eyebrow}>From Our Farm to Your Doorstep</p>
              <i />
            </div>
            <div className={styles.wordmark}>
              Mr. <em>Kinoow</em>
            </div>

            <div className={styles.progressPanel} aria-hidden="true">
              <div className={styles.progressMeta}>
                <span className={styles.statusLine}>{stageLabel}</span>
                <span className={styles.percent}>{String(progress).padStart(2, '0')}%</span>
              </div>
              <div className={styles.track}>
                <div
                  className={styles.fill}
                  style={{ transform: `scaleX(${Math.max(0.02, progress / 100)})` }}
                />
              </div>
            </div>
          </div>

          <div className={`${styles.cornerRow} ${styles.cornerBottom}`} aria-hidden="true">
            <span>10 KG Net Fruit Boxes</span>
            <span>Free Delivery &middot; Across Pakistan</span>
          </div>

          <span className="sr-only">Loading</span>
        </div>
      )}
    </>
  );
}
