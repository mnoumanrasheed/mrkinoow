'use client';

import Link from 'next/link';
import Icon from './Icons';
import { formatPrice, generateWhatsAppOrderMessage, getWhatsAppOrderUrl, siteConfig } from '@/lib/siteConfig';
import styles from './Collection.module.css';

const summaries = {
  'premium-kinnow-10kg': 'Larger, hand-selected kinnows from our orchard.',
  'orchard-select-10kg': 'Classic-size kinnows from the same farm, picked with the same care.',
};

const assurances = [
  { icon: 'leaf', label: 'Picked in Sargodha', note: 'From our own orchard trees' },
  { icon: 'box', label: 'Naturally beautiful', note: 'No wax. Nothing artificial.' },
  { icon: 'truck', label: 'Delivered with care', note: 'Free across Pakistan' },
  { icon: 'check', label: 'Packed in your view', note: 'Video shared on WhatsApp' },
];

// Mouse only: tilts the card towards the pointer and moves its spotlight.
function handleCardMove(event) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  card.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
  card.style.setProperty('--tilt-y', `${(x - 0.5) * 6}deg`);
  card.style.setProperty('--spot-x', `${x * 100}%`);
  card.style.setProperty('--spot-y', `${y * 100}%`);
}

function handleCardLeave(event) {
  event.currentTarget.style.removeProperty('--tilt-x');
  event.currentTarget.style.removeProperty('--tilt-y');
}

export default function CollectionShowcase({ onAdd, showHeading = true, showAssurances = true, sectionId = 'collection' }) {
  return (
    <section
      className={`collection-section ${styles.showcase}`}
      id={sectionId}
      aria-labelledby={showHeading ? `${sectionId}-title` : undefined}
      aria-label={showHeading ? undefined : 'Kinnow collections'}
    >
      <div className={styles.showcaseBackdrop} aria-hidden="true" />
      <div className={`shell ${styles.showcaseShell}`}>
        {showHeading && (
          <header className={styles.showcaseHeader}>
            <div>
              <span className="eyebrow">THE ORCHARD SELECTION</span>
              <h2 id={`${sectionId}-title`}>
                The orchard,<br />
                <span>boxed with care.</span>
              </h2>
            </div>
            <p>
              Two fruit-size selections from our own farm, always 10 KG net fruit with complimentary nationwide delivery.
            </p>
          </header>
        )}

        <div className={styles.products}>
          {siteConfig.products.map((product, i) => {
            const orderText = generateWhatsAppOrderMessage([{ ...product, qty: 1 }], product.price);
            const whatsappUrl = getWhatsAppOrderUrl(orderText);
            const isRoyal = i === 0;

            return (
              <article
                className={`collection-product ${styles.productCard} ${isRoyal ? styles.royal : styles.golden}`}
                key={product.id}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
              >
                <div className={styles.cardTopBar}>
                  <span className={styles.cardCollectionIdx}>
                    0{i + 1} &middot; {isRoyal ? 'LARGER KINNOWS' : 'CLASSIC SIZE'}
                  </span>
                  <span className={styles.cardCategory}>{product.weight} NET</span>
                </div>

                <Link
                  href={`/products/${product.id}`}
                  className={styles.productStage}
                  aria-label={`View full details for ${product.title}`}
                >
                  <div className={styles.stageAura} aria-hidden="true" />
                  <span className={styles.stageHalo} aria-hidden="true" />
                  {product.compareAtPrice > product.price && (
                    <span className={styles.saveBadge}>Save {formatPrice(product.compareAtPrice - product.price)}</span>
                  )}
                  <img
                    src={product.image}
                    alt={product.imageAlt || product.title}
                    loading="lazy"
                    decoding="async"
                    width="700"
                    height="530"
                  />
                </Link>

                <div className={`collection-meta ${styles.productBody}`}>
                  <div className={styles.productHeaderRow}>
                    <h3>
                      <Link href={`/products/${product.id}`}>{product.title}</Link>
                    </h3>
                    <div className={styles.productPrice} aria-label={`${formatPrice(product.price)} sale price per box, previously ${formatPrice(product.compareAtPrice)}`}>
                      <del>{formatPrice(product.compareAtPrice)}</del>
                      <strong>{formatPrice(product.price)}</strong>
                      <span>SALE · PER 10 KG BOX</span>
                    </div>
                  </div>

                  <p className={styles.productDesc}>{summaries[product.id] || product.description}</p>

                  <div className={styles.productMetaLine} aria-label="Box specifications">
                    <span>Packaging excluded</span>
                    <i aria-hidden="true" />
                    <span>Zero wax or preservatives</span>
                  </div>

                  <div className={styles.productActions}>
                    <button
                      type="button"
                      className={`collection-add btn btn-solid ${styles.addBtn}`}
                      onClick={() => onAdd(product.id)}
                      aria-label={`Add ${product.weightLabel} to bag`}
                    >
                      <span>Add to Bag</span>
                      <Icon name="plus" size={14} />
                    </button>

                    <Link className={`btn btn-outline ${styles.secondaryBtn}`} href={`/products/${product.id}`}>
                      <span>Details</span>
                      <Icon name="arrow" size={13} />
                    </Link>

                    {whatsappUrl && (
                      <a
                        className={`btn btn-outline ${styles.secondaryBtn}`}
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Order ${product.title} directly on WhatsApp`}
                      >
                        <Icon name="whatsapp" size={13} />
                        <span>WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {showAssurances && (
          <div className={`collection-assurances ${styles.assurances}`} aria-label="Collection assurances">
            <span className={styles.assuranceGlow} aria-hidden="true" />
            <span className={styles.assuranceVine} aria-hidden="true" />
            {assurances.map((item, index) => (
              <div
                className={styles.assuranceItem}
                key={item.label}
                style={{ '--item-delay': `${index * -1.15}s` }}
              >
                <span className={styles.assuranceIcon} aria-hidden="true">
                  <Icon name={item.icon} size={17} />
                  <i />
                </span>
                <span className={styles.assuranceCopy}>
                  <strong>{item.label}</strong>
                  <small>{item.note}</small>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
