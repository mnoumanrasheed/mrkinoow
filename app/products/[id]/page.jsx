import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig, generateWhatsAppOrderMessage, getWhatsAppOrderUrl } from '@/lib/siteConfig';
import { productDetails, productAnswers } from '@/lib/seoContent';
import AnswerSections from '@/components/AnswerSections';
import { absoluteUrl, pageMetadata, siteUrl } from '@/lib/seo.mjs';
import { CitrusShell, Breadcrumbs, RelatedCitrus } from '@/components/CitrusPage';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icons';
import styles from '@/components/CitrusPage.module.css';

export const dynamicParams = false;
export function generateStaticParams() { return siteConfig.products.map(({ id }) => ({ id })); }
function findProduct(id) {
  const product = siteConfig.products.find(item => item.id === id);
  if (!product || !productDetails[id]) notFound();
  return { product, details: productDetails[id] };
}
export async function generateMetadata({ params }) {
  const { id } = await params;
  const { product, details } = findProduct(id);
  return pageMetadata({ title: details.title, description: details.description, path: `/products/${product.id}` });
}
export default async function ProductPage({ params }) {
  const { id } = await params;
  const { product, details } = findProduct(id);
  const singleOrderText = generateWhatsAppOrderMessage([{ ...product, qty: 1 }], product.price);
  const waProductUrl = getWhatsAppOrderUrl(singleOrderText);

  const schema = siteUrl ? {
    '@context': 'https://schema.org', '@type': 'Product', '@id': absoluteUrl(`/products/${id}#product`),
    name: product.title, url: absoluteUrl(`/products/${id}`), description: product.description,
    brand: { '@type': 'Brand', name: siteConfig.brand }, image: [absoluteUrl(product.image.replace(/\.svg$/, '.png')), absoluteUrl(product.image)], sku: product.id, category: 'Fresh kinnow (mandarin)', countryOfOrigin: { '@type': 'Country', name: 'Pakistan' },
    weight: { '@type': 'QuantitativeValue', value: 10, unitCode: 'KGM' },
    offers: { '@type': 'Offer', url: absoluteUrl(`/products/${id}`), priceCurrency: 'PKR', price: String(product.price), itemCondition: 'https://schema.org/NewCondition', seller: { '@type': 'Organization', name: siteConfig.brand, url: absoluteUrl('/') }, shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'PKR' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'PK' } } },
  } : null;

  return <CitrusShell>
    <JsonLd data={schema}/>
    <Breadcrumbs items={[['Home', '/'], ['Collection', '/oranges'], [product.title, `/products/${id}`]]}/>
    <article className={styles.productEditorial} data-analytics-product={product.id}>
      <section className={styles.productHero}>
        <figure className={styles.productVisual}>
          <span className={styles.productNumber} aria-hidden="true">{product.collectionNumber}</span>
          <span className={styles.productVisualLabel}>MR. KINOOW / ORCHARD KINNOW</span>
          <img src={product.image} alt={`Illustration of the ${product.title} 10 KG kinnow box`} width="700" height="530" decoding="async" fetchPriority="high"/>
          <figcaption>{details.imageNote}</figcaption>
        </figure>
        <div className={styles.productSummary}>
          <span className="eyebrow">{product.categoryEyebrow}</span>
          <h1>{product.title}<span className={styles.h1Sub}>10 KG Sargodha kinnow box</span></h1>
          <p className={styles.productLead}>{product.description}</p>
          <div className={styles.productPrice}><del>Rs. {product.compareAtPrice.toLocaleString('en-PK')}</del><span>Rs. {product.price.toLocaleString('en-PK')}</span><small>seasonal price · per 10 KG box</small></div>
          <div className={styles.productHighlights}>
            <div><span>Fruit selection</span><strong>{product.sizeDescription}</strong></div>
            <div><span>Net fruit weight</span><strong>10 KG</strong><small>Packaging excluded</small></div>
          </div>
          <div className={styles.actionRow}>
            {waProductUrl && (
              <a className={`btn btn-solid ${styles.action}`} href={waProductUrl} target="_blank" rel="noopener noreferrer">
                Order via WhatsApp <Icon name="arrow" size={14}/>
              </a>
            )}
            <Link className={`btn btn-outline ${styles.action}`} href="/oranges#collection">
              Back to Collection <Icon name="arrow" size={14}/>
            </Link>
          </div>
          <p className={styles.orderNote}>Free delivery across Pakistan. The Rs. {siteConfig.checkout.advancePayment.toLocaleString('en-PK')} advance is compulsory before order confirmation and dispatch.</p>
        </div>
      </section>

      <section className={styles.assuranceRail} aria-label="Order assurances">
        <div><span>01</span><h2>Our own farm</h2><p>Grown and selected at our own farm.</p></div>
        <div><span>02</span><h2>Naturally presented</h2><p>No artificial polishing or added preservatives.</p></div>
        <div><span>03</span><h2>See it prepared</h2><p>A harvesting and packing video is shared via WhatsApp.</p></div>
      </section>

      <section className={styles.productDetails}>
        <div className={styles.detailHeading}><span className="eyebrow">THE BOX, CONSIDERED</span><h2>Simple standards. Carefully kept.</h2><p>{product.packagingNote} {details.use}</p></div>
        <dl className={styles.specificationList}>
          <div><dt>Net fruit weight</dt><dd>10 KG <small>Packaging weight excluded</small></dd></div>
          <div><dt>Fruit selection</dt><dd>{product.sizeDescription}</dd></div>
          <div><dt>Delivery</dt><dd>Complimentary delivery across Pakistan</dd></div>
          <div><dt>Farm and presentation</dt><dd>From our own farm; no artificial polishing or added preservatives</dd></div>
        </dl>
      </section>

      <section className={styles.orderingPanel}>
        <div><span className="eyebrow">ORDERING, MADE PERSONAL</span><h2>From orchard to doorstep.</h2><p>Review your order directly with Mr. Kinoow on WhatsApp, then receive your packing reference and courier updates in the same conversation.</p></div>
        <ol>
          <li><span>01</span>Choose your box and open WhatsApp.</li>
          <li><span>02</span>Share your name, city, full delivery address and contact number.</li>
          <li><span>03</span>Pay the compulsory Rs. {siteConfig.checkout.advancePayment.toLocaleString('en-PK')} advance before confirmation and dispatch.</li>
        </ol>
        <Link className={styles.guideLink} href={`/${details.guide}`}>Compare Royal and Golden kinnow <Icon name="arrow" size={14}/></Link>
      </section>
    </article>
    <AnswerSections id="product-answers" nested {...productAnswers(id)}/>
    <RelatedCitrus current={details.guide}/>
  </CitrusShell>;
}
