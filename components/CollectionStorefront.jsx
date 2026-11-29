'use client';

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
              Harvested on our own farm in Punjab and packed at a dedicated 10 KG net fruit weight. Choose your preferred kinnow size below.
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
              <figcaption>Punjab Orchard &middot; Natural Peel</figcaption>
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

      {/* ── 3. CONCISE SIZE COMPARISON MATRIX (NO DUPLICATE PRODUCT CARDS) ── */}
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
            <p>
              Both selections grow in the same Punjab orchard under identical standards. Royal offers larger kinnows; Golden offers classic smaller kinnows, never a difference in sweetness, nutrition, or quality.
            </p>
          </div>

          <div className={styles.comparisonCards}>
            {siteConfig.products.map((product, i) => {
              const title = i ? 'Golden' : 'Royal';
              const size = i ? 'Comparatively smaller kinnows' : 'Larger kinnows';
              return <article className={styles.comparisonCard} key={product.id}>
                <div className={styles.comparisonTopline}><span>0{i + 1}</span><span>Same orchard standard</span></div>
                <header>
                  <span className={i ? styles.fruitOrbClassic : styles.fruitOrbLarge} aria-hidden="true" />
                  <div><p>The {title} selection</p><h3>{title}</h3></div>
                </header>
                <dl>
                  <div><dt>Fruit size</dt><dd>{size}</dd></div>
                  <div><dt>Net fruit weight</dt><dd>{product.weight} fruit <span>Packaging excluded</span></dd></div>
                </dl>
                <footer><strong><del>{formatPrice(product.compareAtPrice)}</del>{formatPrice(product.price)} <span>sale · per box</span></strong><Link href={`/products/${product.id}`}>View selection <Icon name="arrow" size={15}/></Link></footer>
              </article>;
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
