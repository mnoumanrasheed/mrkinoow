'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icons';

const scenes = [
  { number: '01', small: 'THE ORIGIN', title: <>Rooted <i>in</i><br />Nature.</>, text: 'Where warmth, good soil and patience bring our favourite citrus to life.', image: '/images/farm/orchard-harvest-premium.webp', alt: 'Kinnows growing in Mr. Kinoow’s Punjab orchard', className: 'orchard', cap: 'GROWN WITH THE SEASONS' },
  { number: '02', small: 'THE FRUIT', title: <>Meet the<br /><i>Kinnow.</i></>, text: 'A bright burst of flavour. A moment worth slowing down for.', image: '/images/farm/kinnow-closeup-premium.webp', alt: 'Fresh kinnow naturally growing among green leaves', className: 'peel', cap: 'NATURALLY FULL OF LIFE' },
  { number: '03', small: 'THE SENSATION', title: <>A little<br /><i>Sunshine.</i></>, text: 'The colour. The fragrance. That first, unforgettable juicy bite.', image: '/images/farm/natural-kinnows-premium.webp', alt: 'Natural kinnow texture in the orchard', className: 'splash', cap: 'TASTE THE MOMENT' },
  { number: '04', small: 'THE PROMISE', title: <>Made to<br /><i>Delight.</i></>, text: 'Beautifully presented. Thoughtfully selected. Ready to be shared.', image: '/images/farm/kinnow-texture-premium.webp', alt: 'Ripe kinnows nestled among orchard branches', className: 'harvest', cap: 'THE MR. KINOOW EXPERIENCE' },
];

export default function ScrollNarrative() {
  const [progress, setProgress] = useState(0);
  const narrativeRef = useRef(null);
  const scenePosition = progress * (scenes.length - 1);
  const current = Math.min(scenes.length - 1, Math.round(scenePosition));
  const goToChapter = useCallback((index) => {
    if (index >= scenes.length) document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    else {
      const section = narrativeRef.current;
      if (!section) return;
      const viewportHeight = section.querySelector('.narrative-sticky')?.getBoundingClientRect().height || window.visualViewport?.height || window.innerHeight;
      const range = Math.max(section.offsetHeight - viewportHeight, 0);
      const target = section.getBoundingClientRect().top + window.scrollY + (range * index) / (scenes.length - 1);
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  // Entrance of this section as it scrolls up over the hero: --enter goes 0 to 1.
  // Eased every frame so that stepped mouse-wheel scrolling still looks smooth.
  useEffect(() => {
    const section = narrativeRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    let value;
    const tick = () => {
      frame = undefined;
      const target = Math.min(1, Math.max(0, 1 - section.getBoundingClientRect().top / window.innerHeight));
      value = value === undefined || Math.abs(target - value) < 0.002 ? target : value + (target - value) * 0.11;
      section.style.setProperty('--enter', value.toFixed(4));
      if (value !== target) frame = window.requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
      section.style.removeProperty('--enter');
    };
  }, []);

  useEffect(() => {
    let frame;
    let shown;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const updateChapter = () => {
      frame = undefined;
      const section = narrativeRef.current;
      if (!section) return;
      const viewportHeight = section.querySelector('.narrative-sticky')?.getBoundingClientRect().height || window.visualViewport?.height || window.innerHeight;
      const range = Math.max(section.offsetHeight - viewportHeight, 1);
      const travelled = window.scrollY - (section.getBoundingClientRect().top + window.scrollY);
      const target = Math.min(1, Math.max(0, travelled / range));
      shown = !smooth || shown === undefined || Math.abs(target - shown) < 0.001 ? target : shown + (target - shown) * 0.14;
      setProgress(shown);
      if (shown !== target) frame = window.requestAnimationFrame(updateChapter);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateChapter);
    };
    updateChapter();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.visualViewport?.addEventListener('resize', onScroll);
    window.addEventListener('orientationchange', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.visualViewport?.removeEventListener('resize', onScroll);
      window.removeEventListener('orientationchange', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={narrativeRef} className="narrative" aria-label="The Mr. Kinoow experience">
    <div className="narrative-sticky">
      <div className="chapter-guide" role="status" aria-live="polite"><span>THE JOURNEY</span><div className="guide-track"><i style={{ transform: `scaleX(${(current + 1) / scenes.length})` }} /></div><span>0{current + 1} / 04</span></div>
      {scenes.map((scene, index) => {
        // Each chapter is a solid layer that slides over the one before it.
        const wipe = Math.min(1, Math.max(0, scenePosition - index + 1));
        const cover = index < scenes.length - 1 ? Math.min(1, Math.max(0, scenePosition - index)) : 0;
        return <article
          className={`chapter chapter-motion chapter-${scene.className} ${current === index ? 'active' : ''}`}
          key={scene.number}
          aria-hidden={current !== index}
          style={{ '--chapter-opacity': wipe > 0 && cover < 1 ? 1 : 0, '--chapter-shift': '0%', '--chapter-scale': 1, '--wipe': wipe, '--cover': cover, '--layer': index + 1 }}
        >
          <div className="chapter-bg" style={{ backgroundImage: `linear-gradient(90deg,rgba(5,14,10,.94) 0%,rgba(5,14,10,.30) 64%,rgba(5,14,10,.18) 100%),url('${scene.image}')` }} />
          <div className="chapter-art-wrap"><img className="chapter-art" src={scene.image} alt={current === index ? scene.alt : ''} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" fetchPriority={index === 0 ? 'high' : 'auto'} /></div>
          <div className="shell chapter-copy"><div className="eyebrow"><span className="small-index">{scene.number} / 04</span>{scene.small}</div><h2>{scene.title}</h2><div className="line-gold" /><p>{scene.text}</p>{index < scenes.length - 1 ? <button type="button" className="circle-link" tabIndex={current === index ? 0 : -1} onClick={() => goToChapter(index + 1)} aria-label={`Advance to chapter ${scenes[index + 1].number}: ${scenes[index + 1].small}`}><Icon name="arrow" size={25} /></button> : <button type="button" className="circle-link" tabIndex={current === index ? 0 : -1} onClick={() => goToChapter(scenes.length)} aria-label="Discover the collection"><Icon name="arrow" size={25} /></button>}</div>
          <div className="chapter-caption">{scene.cap}</div>
        </article>;
      })}
      <div className="scene-indicator" aria-label="Chapter navigation">{scenes.map((scene, index) => <button key={scene.number} type="button" className={`scene-dot ${current === index ? 'active' : ''}`} onClick={() => goToChapter(index)} aria-label={`Show chapter ${scene.number}: ${scene.small}`} />)}</div>
    </div>
  </section>;
}
