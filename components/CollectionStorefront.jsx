'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header, Footer } from './BrandShell';
import CartDrawer from './CartDrawer';
import CollectionShowcase from './CollectionShowcase';
import Icon from './Icons';
import { siteConfig, formatPrice } from '@/lib/siteConfig';
import { useStorefrontCart } from './useStorefrontCart';
import styles from './Collection.module.css';

export default function CollectionStorefront({ content }) {
  const cart = useStorefrontCart();
  const [activeTier, setActiveTier] = useState(0);
  const phone = (siteConfig.whatsapp || '').replace(/\D/g, '');

  return <>
    <Header catalog count={cart.count} onOpenCart={() => cart.setDrawerOpen(true)} />
    <main className={styles.storefront} id="main-content">
      {/* ── 1. STOREFRONT SPLIT HERO ── */}
      <section className={styles.hero} aria-labelledby="collection-title">
        <div className={styles.heroGlowLeft} aria-hidden="true" />
        <div className={`shell ${styles.heroLayout}`}>
          <div className={styles.heroCopy}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <span>/</span>
              <span aria-current="page">Collection</span>
            </nav>
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-stroke" />THE MR. KINOOW COLLECTION
            </span>
            <h1 id="collection-title">
              Two selections.<br />
              <em>One orchard.</em>
            </h1>
            <p className={styles.heroLead}>
              Harvested on our own farm in Sargodha and packed at a dedicated 10 KG net fruit weight. Choose your preferred kinnow size below.
            </p>
            <div className={styles.heroActions}>
              <a href="#collection" className="btn btn-solid">
                Shop Collection <Icon name="arrowDown" size={14} />
              </a>
              <a href="#compare" className="btn btn-outline">
                Compare Sizes
              </a>
            </div>
          </div>

          <div className={styles.heroMoodGallery}>
            <figure className={styles.heroPrimaryPhoto}>
              <img
                src="/images/farm/kinnow-closeup.webp"
                alt="Fresh kinnow hanging naturally among orchard leaves in sunlight"
                width="1868"
                height="4000"
                fetchPriority="high"
              />
              <figcaption>Sargodha Orchard &middot; Natural Peel</figcaption>
            </figure>
            <figure className={styles.heroSecondaryInset}>
              <img
                src="/images/editorial/peel-reveal-premium.png"
                alt="Glossy peeled kinnow sections revealing orchard juiciness"
                width="2106"
                height="747"
                fetchPriority="high"
              />
              <span>No Wax &middot; No Preservatives</span>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 2. FLAGSHIP PRODUCT EXHIBITION (THE ONLY PRODUCT CARDS) ── */}
      <CollectionShowcase onAdd={cart.add} showHeading={false} />

      {/* ── 3. ANIMATED SIZE CLARITY COMPARATOR ── */}
      <section className={styles.compare} id="compare" aria-labelledby="compare-title">
        <div className="shell">
          <div className={styles.compareIntro}>
            <div>
              <span className="eyebrow"><span className="small-index">02</span>SIZE CLARITY</span>
              <h2 id="compare-title">
                Distinguished solely<br />
                <em>by fruit size.</em>
              </h2>
            </div>
            <div className={styles.compareIntroAside}>
              <p>
                Both selections grow in the same Sargodha orchard under identical standards—never a difference in sweetness, juice, or nutrition.
              </p>
              <div className={styles.compareSwitch} role="tablist" aria-label="Highlight kinnow size">
                {['Royal · Larger', 'Golden · Classic'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={activeTier === idx}
                    className={`${styles.compareSwitchBtn} ${activeTier === idx ? styles.compareSwitchActive : ''}`}
                    onClick={() => setActiveTier(idx)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.comparisonStage}>
            {siteConfig.products.map((product, i) => {
              const title = i ? 'Golden' : 'Royal';
              const tag = i ? 'Classic Caliber' : 'Generous Caliber';
              const note = i
                ? 'Classic everyday orchard size with the exact same sweetness and juice.'
                : 'Generously sized, hand-picked fruit ideal for dining & gifting.';
              const caliberPct = i ? '64%' : '90%';
              const isActive = activeTier === i;
              return (
                <article
                  key={product.id}
                  className={`${styles.comparisonPanel} ${isActive ? styles.comparisonPanelActive : ''}`}
                  onMouseEnter={() => setActiveTier(i)}
                  onClick={() => setActiveTier(i)}
                >
                  <div className={styles.comparisonSweep} aria-hidden="true" />
                  <div className={styles.comparisonTopline}>
                    <span className={styles.comparisonIndex}>0{i + 1}</span>
                    <span className={styles.comparisonTag}>{tag}</span>
                  </div>

                  <div className={styles.comparisonBody}>
                    <div className={styles.orbShowcase} aria-hidden="true">
                      <span className={styles.orbRingOuter} />
                      <span className={styles.orbRingInner} />
                      <span className={i ? styles.fruitOrbClassic : styles.fruitOrbLarge} />
                    </div>
                    <div className={styles.comparisonTitleWrap}>
                      <span className={styles.comparisonKicker}>THE {title.toUpperCase()} SELECTION</span>
                      <h3>{title}</h3>
                      <p>{note}</p>
                    </div>
                  </div>

                  <div className={styles.caliberMeter}>
                    <div className={styles.caliberMeta}>
                      <span>RELATIVE FRUIT CALIBER</span>
                      <strong>{i ? 'Classic Size' : 'Larger Size'} · {product.weight} Net</strong>
                    </div>
                    <div className={styles.caliberTrack}>
                      <span className={styles.caliberFill} style={{ '--caliber': caliberPct }} />
                    </div>
                  </div>

                  <footer className={styles.comparisonFoot}>
                    <div className={styles.comparisonPrice}>
                      {product.compareAtPrice > product.price && <del>{formatPrice(product.compareAtPrice)}</del>}
                      <strong>{formatPrice(product.price)}</strong>
                      <span>Per 10 KG Box</span>
                    </div>
                    <Link
                      href={`/products/${product.id}`}
                      className={`btn ${isActive ? 'btn-solid' : 'btn-outline'}`}
                    >
                      View {title} <Icon name="arrow" size={14} />
                    </Link>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. NATURAL UNPOLISHED ORCHARD PROOF ── */}
      <section className={styles.naturalFruit} aria-labelledby="natural-fruit-title">
        <div className={`shell ${styles.naturalGrid}`}>
          <div className={styles.naturalVisualWrap}>
            <figure className={styles.naturalMainImg}>
              <img
                src="/images/farm/natural-kinnows.webp"
                alt="Close-up natural skin and leaf of a fresh kinnow on the tree"
                width="1868"
                height="4000"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure className={styles.naturalOverlayImg}>
              <img
                src="/images/farm/kinnow-texture.webp"
                alt="Clustered ripe fruit nestled naturally among orchard branches"
                width="1868"
                height="4000"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
          <div className={styles.naturalCopy}>
            <span className="eyebrow"><span className="small-index">03</span>UNPOLISHED HONESTY</span>
            <h2 id="natural-fruit-title">
              Real texture tells<br />
              <em>the honest story.</em>
            </h2>
            <div className="line-gold" />
            <p>
              Industrial packing lines bathe citrus in synthetic wax to look shiny under fluorescent lights. We skip every artificial coating and preservative, letting natural orchard pores, fresh green calyx leaves, and authentic citrus aroma arrive untouched at your door.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. BUYER NOTES & DIRECT ORDER CONCIERGE ── */}
      <section className={styles.notes} aria-labelledby="notes-title">
        <div className={`shell ${styles.notesGrid}`}>
          <header className={styles.notesSticky}>
            <span className="eyebrow"><span className="small-index">04</span>BEFORE YOU ORDER</span>
            <h2 id="notes-title">
              Fruit, preparation<br />
              <em>and delivery.</em>
            </h2>
            <p className={styles.notesIntroCopy}>
              Need help deciding or ordering multiple gift boxes? Message us directly on WhatsApp and our orchard team will share availability and packing video details.
            </p>
            {phone && (
              <a
                href={`https://wa.me/${phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-outline ${styles.notesWhatsappBtn}`}
              >
                <Icon name="whatsapp" size={14} /> WhatsApp Concierge
              </a>
            )}
          </header>

          <div className={styles.notesList}>
            {content.sections.slice(1).map((section, i) => (
              <article key={section.heading}>
                <span className={styles.noteIdx}>0{i + 1}</span>
                <div>
                  <h3>{section.heading}</h3>
                  <p>{section.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <CartDrawer open={cart.drawerOpen} setOpen={cart.setDrawerOpen} cart={cart.cart} setCart={cart.setCart} />
    <div className="sr-only" aria-live="polite">{cart.announcement}</div>
  </>;
}
