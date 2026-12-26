import Link from 'next/link';
import { Header, Footer } from '@/components/BrandShell';
import Icon from '@/components/Icons';
import StoryCraftShowcase from '@/components/StoryCraftShowcase';
import StoryJournalMotion from '@/components/StoryJournalMotion';
import StoryReveal from '@/components/StoryReveal';
import { portraitAttributes } from '@/lib/portraitAssets';
import JsonLd from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/lib/seo.mjs';
import { getWhatsAppOrderUrl, siteConfig } from '@/lib/siteConfig';
import styles from './StoryPage.module.css';

export const metadata = pageMetadata({
  title: 'Our Story: From the Farm',
  description: 'Discover Mr. Kinoow’s mission, vision, Sargodha orchard standards, and the founders connecting honest farm stewardship with thoughtful technology.',
  path: '/our-story',
});

export default function StoryPage() {
  const whatsappUrl = getWhatsAppOrderUrl();

  return <>
    <JsonLd data={breadcrumbs([['Home', '/'], ['Our Story', '/our-story']])}/>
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
              Grown on our own citrus orchard in Sargodha. Thoughtfully selected by hand and packed without wax or preservatives for homes across Pakistan.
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
                <strong>Sargodha Orchard</strong>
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
                alt="Fresh yellow-orange kinnow on a leafy citrus tree under the Sargodha sky"
                width="1868"
                height="4000"
                fetchPriority="high"
              />
              <figcaption>Sargodha Sunlight &middot; Direct Farm Canopy</figcaption>
            </figure>
            <figure className={styles.heroInsetFrame}>
              <img
                src="/images/editorial/hero-home.webp"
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
      <section className={styles.purpose} aria-labelledby="purpose-title">
        <div className={styles.purposeGlow} aria-hidden="true" />
        <span className={styles.purposeWatermark} aria-hidden="true">PURPOSE</span>
        <div className={`shell ${styles.purposeShell}`}>
          <StoryReveal className={styles.purposeIntro}>
            <span className="eyebrow"><span className="eyebrow-stroke" />MISSION &amp; VISION</span>
            <h2 id="purpose-title">Trust should travel<br /><em>with the fruit.</em></h2>
            <p>A promise should not become less visible as it moves farther from the farm. Our purpose is to keep the orchard, the people and the proof inside every customer experience.</p>
          </StoryReveal>

          <div className={styles.purposeGrid}>
            <StoryReveal tag="article" variant="right" className={`${styles.purposeCard} ${styles.missionCard}`}>
              <div className={styles.purposeCardTop}><span>OUR MISSION</span><i aria-hidden="true" /><span className={styles.purposeCardEmblem} aria-hidden="true"><Icon name="leaf" size={20} strokeWidth={1.25} /></span></div>
              <h3>Make the orchard <em>visible.</em></h3>
              <p>To return trust to buying fruit online by keeping every box connected to our own Sargodha orchard, selected honestly, weighed transparently and prepared with nothing added merely for appearance.</p>
              <div className={styles.purposePrinciples}><span>Own-farm origin</span><span>Honest net weight</span><span>Visible preparation</span></div>
            </StoryReveal>

            <StoryReveal tag="article" variant="left" delay={100} className={`${styles.purposeCard} ${styles.visionCard}`}>
              <div className={styles.purposeCardTop}><span>OUR VISION</span><i aria-hidden="true" /><span className={styles.purposeCardEmblem} aria-hidden="true"><Icon name="sun" size={20} strokeWidth={1.15} /></span></div>
              <h3>Shorten the distance<br /><em>between grower and home.</em></h3>
              <p>To become Pakistan&apos;s most trusted orchard-to-door citrus house, using thoughtful technology not to replace the human relationship with food, but to bring every family closer to its source.</p>
              <div className={styles.purposeSignature}>Less distance. More truth in every box.</div>
            </StoryReveal>
          </div>
        </div>
      </section>

      <section className={`story-origin ${styles.origin}`} id="origin" aria-labelledby="origin-title">
        <div className={styles.originBackdrop} aria-hidden="true" />
        <div className={`shell ${styles.originGrid}`}>
          <div className={styles.originVisuals}>
            <svg className={styles.originSeal} viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="origin-seal-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
              <circle cx="60" cy="60" r="58" />
              <circle cx="60" cy="60" r="31" />
              <text><textPath href="#origin-seal-ring" textLength="270">OUR OWN FARM · SARGODHA ·</textPath></text>
              <text className={styles.originSealMark} x="60" y="68" textAnchor="middle">MK</text>
            </svg>
            <figure className={styles.originPrimaryPhoto} data-story-parallax>
              <img
                src="/images/farm/orchard-harvest.webp"
                alt="Young kinnow tree laden with golden fruit in Mr. Kinoow's Sargodha orchard"
                width="1868"
                height="4000"
                loading="lazy"
                decoding="async"
              />
              <figcaption>The Orchard &middot; Sargodha Harvest</figcaption>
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
              Mr. Kinoow grows and selects kinnows directly from its own farm in Sargodha. Keeping that single-farm link intact eliminates middlemen guesswork. We know every row, every tree, and every morning harvest before a single crate is packed.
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
      <section className={styles.founders} id="founders" aria-labelledby="founders-title">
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
                  <a className={styles.founderPortfolio} href={founder.portfolio} target="_blank" rel="noopener noreferrer">
                    <span>{founder.portfolioLabel}</span>
                    <small>PERSONAL PORTFOLIO</small>
                  </a>
                </div>
              </StoryReveal>
            ))}
          </div>

          <StoryReveal className={styles.quotePanel}>
            <span className={styles.quoteEyebrow}>FOUNDERS&apos; COMMITMENT</span>
            <blockquote>
              &ldquo;From our own farm to your doorstep, every box is packed with the same honesty and care we expect for our own family.&rdquo;
            </blockquote>
            <cite>Dr. Ebbad Nazir &amp; M. Nouman &middot; Sargodha, Pakistan</cite>
          </StoryReveal>
        </div>
      </section>

      {/* ── 5. ATMOSPHERIC HARVEST CLOSING ── */}
      <section className={styles.closing} aria-labelledby="closing-title">
        <img
          src="/images/orchard-sunset-premium.webp"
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
              Select Royal for larger kinnows or Golden for classic size, always 10 KG net fruit weight, delivered free across Pakistan.
            </p>
            <div className={styles.closingButtons}>
              <Link href="/oranges" className="btn btn-solid">
                Explore Collection <Icon name="arrow" size={14} />
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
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
