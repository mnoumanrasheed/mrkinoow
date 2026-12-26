'use client';

import Link from 'next/link';
import { Header, Footer } from './BrandShell';
import CartDrawer from './CartDrawer';
import CollectionShowcase from './CollectionShowcase';
import Icon from './Icons';
import AnswerSections from './AnswerSections';
import { collectionAnswers } from '@/lib/seoContent';
import { formatPrice, getWhatsAppOrderUrl, ORDER_ADVANCE_PAYMENT } from '@/lib/siteConfig';
import { useStorefrontCart } from './useStorefrontCart';
import styles from './Collection.module.css';

const orderSteps = [
  { icon: 'box', title: 'Choose your box', text: 'Add Royal or Golden to your bag and fill in your delivery details.' },
  { icon: 'whatsapp', title: 'Confirm on WhatsApp', text: `Send the prepared order. A ${formatPrice(ORDER_ADVANCE_PAYMENT)} advance confirms it.` },
  { icon: 'truck', title: 'Watch it leave the farm', text: 'We share your packing video, then deliver free across Pakistan.' },
];

export default function CollectionStorefront() {
  const cart = useStorefrontCart();
  const whatsappUrl = getWhatsAppOrderUrl();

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
              Grown on our own farm in Sargodha. Pick your kinnow size: every box holds 10 KG of fruit.
            </p>
            <div className={styles.heroActions}>
              <a href="#collection" className="btn btn-solid">
                Shop Collection <Icon name="arrowDown" size={14} />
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
                src="/images/editorial/peel-reveal-premium.webp"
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
      <CollectionShowcase onAdd={cart.add} showHeading={false} showAssurances={false} />

      {/* ── 3. HOW TO ORDER ── */}
      <section className={styles.steps} aria-labelledby="steps-title">
        <div className="shell">
          <header className={styles.stepsHeader}>
            <span className="eyebrow">HOW IT WORKS</span>
            <h2 id="steps-title">From bag <em>to doorstep.</em></h2>
          </header>
          <ol className={styles.stepsList}>
            {orderSteps.map((step, i) => (
              <li key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">0{i + 1}</span>
                <span className={styles.stepIcon} aria-hidden="true"><Icon name={step.icon} size={22} /></span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.stepsFoot}>
            <p>Fruit size varies naturally, so we don&apos;t promise a fixed number of kinnows per box.</p>
            {whatsappUrl && (
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <Icon name="whatsapp" size={14} /> Ask on WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>
      <AnswerSections id="box-details" {...collectionAnswers}/>
    </main>
    <Footer />
    <CartDrawer open={cart.drawerOpen} setOpen={cart.setDrawerOpen} cart={cart.cart} setCart={cart.setCart} />
    <div className="sr-only" aria-live="polite">{cart.announcement}</div>
  </>;
}
