'use client';

import { useState } from 'react';
import styles from '../app/our-story/StoryPage.module.css';

const STANDARDS = [
  {
    id: 'natural',
    step: '01',
    title: 'Natural presentation',
    tag: 'UNPOLISHED PEEL',
    text: 'Every kinnow arrives in its natural orchard skin with zero artificial waxing, synthetic dyes, or added preservatives.',
    image: '/images/farm/kinnow-closeup.webp',
    alt: 'Naturally sun-ripened kinnow photographed on our own Sargodha farm',
    caption: 'Our Sargodha farm · Naturally ripened on the branch',
    objectPosition: 'center 52%',
  },
  {
    id: 'selection',
    step: '02',
    title: 'Selected by fruit size',
    tag: 'ROYAL & GOLDEN',
    text: 'Royal and Golden are picked from the exact same Sargodha trees, carefully separated by fruit size alone, never varying in freshness or care.',
    image: '/images/farm/kinnow-on-tree.webp',
    alt: 'A naturally ripened kinnow photographed on our own Sargodha farm',
    caption: 'Our Sargodha orchard · Same freshness · Size-graded by hand',
  },
  {
    id: 'weight',
    step: '03',
    title: 'True 10 KG net weight',
    tag: 'PACKAGING EXCLUDED',
    text: 'Every box holds a dedicated 10 KG of fresh kinnows measured net of the carton and protective liner, so weight stays honest.',
    image: '/images/farm/kinnow-texture.webp',
    alt: 'Cluster of sun-ripened kinnows nestled among foliage',
    caption: '10 KG Net Fruit Weight · Packaging weight excluded',
  },
  {
    id: 'video',
    step: '04',
    title: 'Visible preparation on WhatsApp',
    tag: 'ORDER PROOF',
    text: 'Before dispatch, we record and share a personal harvesting and packing reference video directly on WhatsApp.',
    image: '/images/farm/orchard-harvest.webp',
    alt: 'Kinnows photographed on our own orchard tree in Sargodha',
    caption: 'Our own orchard · WhatsApp reference video · Free delivery',
  },
];

export default function StoryCraftShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(null);
  const current = STANDARDS[activeIndex];
  const select = (index) => {
    if (index === activeIndex) return;
    setPreviousIndex(activeIndex);
    setActiveIndex(index);
  };

  return (
    <div className={styles.craftAtelier}>
      <div className={styles.craftStage}>
        <div className={styles.craftMediaFrame}>
          {STANDARDS.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt={index === activeIndex ? item.alt : ''}
              width="1200"
              height="1400"
              loading="lazy"
              decoding="async"
              className={`${styles.craftImage} ${index === activeIndex ? styles.craftImageActive : index === previousIndex ? styles.craftImagePrevious : ''}`}
              style={{ objectPosition: item.objectPosition || 'center 45%' }}
            />
          ))}
          <div className={styles.craftImageOverlay} aria-hidden="true" />
          <div className={styles.craftMetaPill}>
            <span>{current.step} / 04</span>
            <span>{current.tag}</span>
          </div>
          <p className={styles.craftImageCaption} key={current.id}>{current.caption}</p>
        </div>
      </div>

      <ol className={styles.craftList} aria-label="Four orchard preparation standards">
        {STANDARDS.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={item.id} className={isActive ? styles.craftItemActive : styles.craftItem}>
              <button
                type="button"
                className={styles.craftButton}
                aria-expanded={isActive}
                onClick={() => select(index)}
                onMouseEnter={() => select(index)}
              >
                <span className={styles.craftNum}>{item.step}</span>
                <span className={styles.craftTextBlock}>
                  <span className={styles.craftTitleRow}>
                    <span className={styles.craftTitle}>{item.title}</span>
                    <span className={styles.craftTag}>{item.tag}</span>
                  </span>
                  <span className={styles.craftDesc}>{item.text}</span>
                </span>
              </button>
              {/* The line fills up, then the next standard opens. */}
              {isActive && <span className={styles.craftProgress} aria-hidden="true" onAnimationEnd={() => select((index + 1) % STANDARDS.length)} />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

