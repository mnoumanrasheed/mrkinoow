import Link from 'next/link';
import { Header, Footer } from '@/components/BrandShell';
import Icon from '@/components/Icons';
import StoryCraftShowcase from '@/components/StoryCraftShowcase';
import StoryJournalMotion from '@/components/StoryJournalMotion';
import StoryReveal from '@/components/StoryReveal';
import { portraitAttributes } from '@/lib/portraitAssets';
import { pageMetadata } from '@/lib/seo.mjs';
import { siteConfig } from '@/lib/siteConfig';
import styles from './StoryPage.module.css';

export const metadata = pageMetadata({
  title: 'Our Story: From the Farm',
  description: 'Meet the people and farm behind Mr. Kinoow, where kinnows are selected and packed for homes across Pakistan.',
  path: '/our-story',
});

export default function StoryPage() {
  const phone = (siteConfig.whatsapp || '').replace(/\D/g, '');

  return <>
    <Header story />
    <StoryJournalMotion className={`story-page ${styles.page}`}>
      {/* ── 1. EDITORIAL SPLIT HERO ── */}
      <section className={styles.hero} aria-labelledby="story-title">
        <div className={styles.heroGlowPrimary} aria-hidden="true" />
        <div className={styles.heroGlowSecondary} aria-hidden="true" />
        <div className={`shell ${styles.heroGrid}`}>
          <StoryReveal className={styles.heroCopy}>
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-stroke" />OUR STORY &middot; PUNJAB, PAKISTAN
            </span>
            <h1 id="story-title">
              Good fruit<br />
              <em>begins at the farm.</em>
            </h1>
            <p className={styles.heroLead}>
              Grown on our own citrus orchard in Punjab. Thoughtfully selected by hand and packed without wax or preservatives for homes across Pakistan.
            </p>
            <div className={styles.heroActions}>
              <a href="#origin" className="btn btn-solid">
                Our Orchard Story <Icon name="arrowDown" size={14} />
              </a>
              <Link href="/oranges" className="btn btn-outline">
                Explore Collection <Icon name="arrow" size={14} />
              </Link>
            </div>
            <div className={styles.heroProvenance}>
              <div>
                <strong>Punjab Orchard</strong>
                <span>Direct Own-Farm Harvest</span>
              </div>
              <div>
                <strong>10 KG Net Fruit</strong>
                <span>Packaging Excluded</span>
              </div>
              <div>
                <strong>WhatsApp Video</strong>
                <span>Shown Before Dispatch</span>
              </div>
            </div>
          </StoryReveal>

          <div className={styles.heroGallery} data-story-parallax>
            <figure className={styles.heroMainFrame}>
              <img
                src="/images/farm/orchard-sky.webp"
                alt="Fresh yellow-orange kinnow on a leafy citrus tree under the Punjab sky"
                width="1868"
                height="4000"
                fetchPriority="high"
              />
              <figcaption>Punjab Sunlight &middot; Direct Farm Canopy</figcaption>
            </figure>
            <figure className={styles.heroInsetFrame}>
              <img
                src="/images/hero-home.webp"
                alt="Freshly sliced ripe citrus fruit on dark surface"
                width="1672"
                height="941"
                fetchPriority="high"
              />
              <span>Freshly Harvested</span>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 2. THE ORCHARD ORIGIN ── */}
      <section className={`story-origin ${styles.origin}`} id="origin" aria-labelledby="origin-title">
        <div className={styles.originBackdrop} aria-hidden="true" />
        <div className={`shell ${styles.originGrid}`}>
          <div className={styles.originVisuals}>
            <figure className={styles.originPrimaryPhoto} data-story-parallax>
              <img
                src="/images/farm/orchard-harvest.webp"
                alt="Young kinnow tree laden with golden fruit in Mr. Kinoow's Punjab orchard"
                width="1868"
                height="4000"
                loading="lazy"
                decoding="async"
              />
              <figcaption>The Orchard &middot; Punjab Harvest</figcaption>
            </figure>
            <figure className={styles.originDetailPhoto}>
              <img
                src="/images/farm/kinnow-on-tree.webp"
                alt="Sun-ripened kinnow hanging in deep green foliage"
                width="1868"
                height="4000"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <StoryReveal className={styles.originCopy}>
            <span className="eyebrow"><span className="small-index">01</span>OUR ORIGIN</span>
            <h2 id="origin-title">
              Close to the fruit,<br />
              <em>from the very start.</em>
            </h2>
            <div className="line-gold" />
            <p className={styles.dropCapParagraph}>
              Mr. Kinoow grows and selects kinnows directly from its own farm in Punjab. Keeping that single-farm link intact eliminates middlemen guesswork. We know every row, every tree, and every morning harvest before a single crate is packed.
            </p>
            <p className={styles.originSubParagraph}>
              Both our Royal and Golden boxes come from the exact same orchard and care standards. Their sole distinction is fruit size, allowing you to choose the size preference your household loves most.
            </p>

            <div className={styles.distinctionLedger}>
              <div>
                <span>Royal Selection</span>
                <strong>Larger kinnows</strong>
              </div>
              <div>
                <span>Golden Selection</span>
                <strong>Comparatively smaller kinnows</strong>
              </div>
            </div>
          </StoryReveal>
        </div>
      </section>

      {/* ── 3. INTERACTIVE PREPARATION ATELIER ── */}
      <section className={`story-preparation ${styles.preparation}`} aria-labelledby="prep-title">
        <div className="shell">
          <div className={styles.prepHeader}>
            <StoryReveal>
              <span className="eyebrow"><span className="small-index">02</span>FRUIT &amp; PREPARATION</span>
              <h2 id="prep-title">
                Nothing added<br />
                <em>just for show.</em>
              </h2>
            </StoryReveal>
            <StoryReveal tag="p" delay={80} className={styles.prepIntroText}>
              We believe genuine orchard fruit should look and feel untouched. Select any step below to see how every box is prepared before leaving the farm.
            </StoryReveal>
          </div>

          <StoryCraftShowcase />
        </div>
      </section>

      {/* ── 4. FOUNDERS SALOON ── */}
      <section className={styles.founders} aria-labelledby="founders-title">
        <div className="shell">
          <div className={styles.foundersHeader}>
            <StoryReveal>
              <span className="eyebrow"><span className="small-index">03</span>THE PEOPLE BEHIND MR. KINOOW</span>
              <h2 id="founders-title">
                Two founders.<br />
                <em>One honest standard.</em>
              </h2>
            </StoryReveal>
            <StoryReveal tag="p" delay={80} className={styles.foundersLead}>
              Hands-on farm stewardship paired with nationwide fulfillment accountability across Pakistan.
            </StoryReveal>
          </div>

          <div className={styles.foundersGrid}>
            {siteConfig.founders.map((founder, index) => (
              <StoryReveal
                tag="article"
                variant={index ? 'left' : 'right'}
                className={`story-founder ${styles.founderCard}`}
                key={founder.name}
              >
                <div className={styles.founderFrame}>
                  <div className={styles.founderHalo} aria-hidden="true" />
                  <span className={styles.founderWatermarkNum} aria-hidden="true">0{index + 1}</span>
                  <img
                    src={founder.image}
                    alt={`Portrait of ${founder.name}, ${founder.role} at Mr. Kinoow`}
                    loading="lazy"
                    decoding="async"
                    {...portraitAttributes(founder.image, '(max-width: 760px) 90vw, 40vw')}
                  />
                  <div className={styles.founderPlinthFade} aria-hidden="true" />
                </div>

                <div className={styles.founderMeta}>
                  <div className={styles.founderMetaTop}>
                    <span className={styles.founderRole}>{founder.role}</span>
                    <span className={styles.founderInitials}>{founder.initials}</span>
                  </div>
                  <h3>{founder.name}</h3>
                  <p>{founder.bio}</p>
                </div>
              </StoryReveal>
            ))}
          </div>

          <StoryReveal className={styles.quotePanel}>
            <span className={styles.quoteEyebrow}>FOUNDERS&apos; COMMITMENT</span>
            <blockquote>
              &ldquo;From our own farm to your doorstep, every box is packed with the same honesty and care we expect for our own family.&rdquo;
            </blockquote>
            <cite>Dr Ebbad Nazir &amp; M. Nouman &middot; Punjab, Pakistan</cite>
          </StoryReveal>
        </div>
      </section>

      {/* ── 5. ATMOSPHERIC HARVEST CLOSING ── */}
      <section className={styles.closing} aria-labelledby="closing-title">
        <img
          src="/images/orchard-sunset-premium.png"
          alt="Golden evening light shining across sunlit citrus orchard trees"
          width="2037"
          height="772"
          loading="lazy"
          decoding="async"
          className={styles.closingBg}
          data-story-parallax
        />
        <div className={styles.closingScrim} aria-hidden="true" />
        <div className={`shell ${styles.closingLayout}`}>
          <StoryReveal className={styles.closingCopy}>
            <span className="eyebrow">THE COLLECTION</span>
            <h2 id="closing-title">
              From our farm<br />
              <em>to your doorstep.</em>
            </h2>
          </StoryReveal>
          <StoryReveal className={styles.closingAction} delay={100}>
            <p>
              Select Royal for larger kinnows or Golden for classic size, always 10 KG net fruit weight, delivered free across Pakistan via Leopards Courier.
            </p>
            <div className={styles.closingButtons}>
              <Link href="/oranges" className="btn btn-solid">
                Explore Collection <Icon name="arrow" size={14} />
              </Link>
              {phone && (
                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Icon name="whatsapp" size={14} /> Chat on WhatsApp
                </a>
              )}
            </div>
          </StoryReveal>
        </div>
      </section>
    </StoryJournalMotion>
    <Footer />
  </>;
}
