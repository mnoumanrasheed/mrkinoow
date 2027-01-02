import Link from 'next/link';
import { Header, Footer } from './BrandShell';
import { Breadcrumbs } from './CitrusPage';
import PageHero from './PageHero';
import AnswerSections from './AnswerSections';
import { pageMetadata } from '@/lib/seo.mjs';
import { deliveryAnswers } from '@/lib/seoContent';
import { formatPrice, siteConfig } from '@/lib/siteConfig';
import styles from './EditorialHub.module.css';

const advance = formatPrice(siteConfig.checkout.advancePayment);
const price = id => formatPrice(siteConfig.products.find(product => product.id === id).price);

// Long-form guides. Statements are limited to approved business facts or general, non-medical household advice.
const articles = [
  { id: 'royal-vs-golden', title: 'Royal vs Golden Kinnow: Understanding the Difference', answer: 'The difference is fruit size. Royal kinnows are larger; Golden kinnows are comparatively smaller, the classic size. Both come from the same Sargodha farm and each box holds 10 KG of net fruit.',
    body: [
      `The Royal Kinnow Collection (${price('premium-kinnow-10kg')}) is selected for generously sized fruit. The Golden Kinnow Collection (${price('orchard-select-10kg')}) holds comparatively smaller kinnows from the same farm. Prices are per 10 KG box, with free delivery across Pakistan.`,
      'We do not describe one as sweeter, juicier or better than the other, because the difference we can stand behind is size. Fruit size also varies naturally within a box, so we do not publish or guarantee a number of kinnows per box.',
      'Choose Royal if you prefer larger fruit to peel and share. Choose Golden if you prefer the familiar classic size. If you are unsure, ask us on WhatsApp before ordering.',
    ],
    links: [['The Royal Kinnow Collection', '/products/premium-kinnow-10kg'], ['The Golden Kinnow Collection', '/products/orchard-select-10kg'], ['Full Royal and Golden comparison', '/kinnow']] },
  { id: 'buy-sargodha-kinnow-online', title: 'How to Buy Fresh Sargodha Kinnow Online', answer: 'Choose Royal or Golden, send your order on WhatsApp, and pay the fixed ' + advance + ' advance so that it can be confirmed. Delivery is free across Pakistan.',
    body: [
      'Add your preferred 10 KG box to the bag and enter your name, phone number, city and full delivery address. These details are used only to prepare your WhatsApp order request; they are not stored on this website.',
      `Send the prepared message on WhatsApp. Your order is confirmed and dispatched only after the ${advance} advance has been received and verified. The advance is non-refundable, and the remaining balance is shown in your order summary.`,
      'Before buying kinnow from any online seller, look for a clear net fruit weight, the full price, any delivery charge, the origin of the fruit and a working way to contact the seller. We state each of these on this site. We do not publish a fixed delivery time, so please confirm timing for your city on WhatsApp when you order.',
    ],
    links: [['Delivery information', '/delivery'], ['Privacy and payment policy', '/privacy'], ['Choose a 10 KG box', '/oranges']] },
  { id: 'selection-and-packing', title: 'How Mr. Kinoow Selects and Packs Kinnow', answer: 'Our kinnows are grown and selected on our own farm in Sargodha and packed as 10 KG of net fruit. We do not use artificial polishing, synthetic wax or added preservatives.',
    body: [
      'Because the fruit is left naturally presented, natural pores, subtle marks and seasonal variation remain visible. That is the character of orchard-grown fruit, not a flaw we have hidden.',
      'The stated 10 KG is the weight of the fruit alone; the carton, liner and other packing materials are excluded.',
      'With every order we share a harvesting and packing video through WhatsApp, so you can see your order being prepared.',
    ],
    links: [['Our story and farm standards', '/our-story'], ['See the 10 KG boxes', '/oranges']] },
  { id: 'storing-kinnow', title: 'How to Store Kinnow at Home', answer: 'Keep kinnows dry, in a cool, shaded and ventilated place, and eat them within a few days if you can. For longer keeping, store dry fruit in the refrigerator.',
    body: [
      'This is general household guidance for citrus, not a shelf-life guarantee; Mr. Kinoow does not publish a fixed shelf life.',
      'Keep fruit out of direct sun and away from heat. Do not seal it wet in a plastic bag, because trapped moisture encourages mould. Check the fruit every few days and remove any that is soft or mouldy so it does not affect the rest.',
      'To keep fruit longer, dry it, then store it in the refrigerator, ideally in a ventilated bag or the vegetable drawer.',
    ],
    links: [['Choose a 10 KG box', '/oranges']] },
  { id: 'is-kinnow-an-orange', title: 'Is Kinnow an Orange?', answer: 'Not exactly. Kinnow is a mandarin hybrid, made by crossing the King and Willow Leaf mandarins. It is widely grown in Pakistan and is one of the most common mandarin types here.',
    body: [
      'The cross was made in 1915 at the University of California Citrus Research Center in Riverside and the variety was released in 1935, according to the university’s citrus variety collection.',
      'Many people in Pakistan search for fresh oranges when they mean kinnow. Mr. Kinoow currently sells kinnow only (the Royal and Golden collections), not other oranges, Malta or unrelated fruit.',
    ],
    links: [['University of California citrus variety collection: Kinnow', 'https://citrusvariety.ucr.edu/crc3021'], ['See the kinnow collections', '/oranges']] },
];

const notes = [
  ['Choosing fresh kinnows', 'Look for fruit that feels firm for its size, has a fresh citrus fragrance and retains its natural orchard character. Surface variation is natural.'],
  ['Understanding 10 KG net fruit', 'Each box contains 10 KG of fruit. The carton and protective packing are excluded from the stated weight.'],
  ['Following preparation', 'A harvesting and packing video is shared through WhatsApp with every order, so your order conversation can include its preparation reference.'],
];

export const guideMetadata = pageMetadata({ title: 'Kinnow Guides: Buying, Choosing and Storing', description: 'Practical guides to Royal vs Golden kinnow, buying Sargodha kinnow online, how Mr. Kinoow packs fruit, and storing kinnow at home.', path: '/guides' });
export const deliveryMetadata = pageMetadata({ title: 'Fresh Kinnow Home Delivery Across Pakistan', description: 'Free home delivery of 10 KG kinnow boxes across Pakistan. How ordering works, the advance payment, and what we do and do not promise on timing.', path: '/delivery' });

export function GuideHub() {
  return <><Header/><main className={styles.page} id="main-content"><PageHero image="/images/farm/orchard-harvest-premium.webp" position="center 60%" index="01" eyebrow="Mr. Kinoow / Orchard Notes" title={<>Useful guidance,<em>kept close to the fruit.</em></>} lead="Simple, practical notes for choosing and enjoying farm-fresh kinnows in Pakistan, without overstating what nature can promise." actions={<Link className="btn btn-solid" href="/oranges">Explore the collections</Link>} facts={[['Guides', `${articles.length} short reads`], ['Covers', 'Buying, choosing, storing'], ['Grown in', 'Sargodha, Pakistan']]} cue="#content"><Breadcrumbs items={[['Home', '/'], ['Guides', '/guides']]}/></PageHero><nav id="content" className={`shell ${styles.toc}`} aria-label="In this guide"><ul>{articles.map(article => <li key={article.id}><a href={`#${article.id}`}>{article.title}</a></li>)}</ul></nav>{articles.map((article, index) => <article className={`shell ${styles.article}`} id={article.id} key={article.id}><span className={styles.num}>0{index + 1}</span><div><h2>{article.title}</h2><p className={styles.answer}>{article.answer}</p>{article.body.map(text => <p key={text}>{text}</p>)}<ul className={styles.links}>{article.links.map(([label, href]) => <li key={href}>{href.startsWith('http') ? <a href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a> : <Link href={href}>{label}</Link>}</li>)}</ul></div></article>)}<section className={`shell ${styles.grid}`} aria-label="More kinnow notes">{notes.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{copy}</p></article>)}</section><section className={`shell ${styles.callout}`}><div><span className="eyebrow">ORDERING WITH CLARITY</span><h2>One orchard. Two sizes. A transparent order conversation.</h2></div><Link className="btn btn-outline" href="/delivery">Read delivery information</Link></section></main><Footer/></>;
}

export function DeliveryPage() {
  return <><Header/><main className={styles.page} id="main-content"><PageHero image="/images/farm/natural-kinnows-premium.webp" position="center 40%" index="02" eyebrow="Mr. Kinoow / Delivery Information" title={<>From Sargodha,<em>to your doorstep.</em></>} lead="Free delivery is available across Pakistan for Mr. Kinoow collections, subject to a complete address and WhatsApp order review." actions={<Link className="btn btn-solid" href="/oranges">Choose a 10 KG box</Link>} facts={[['Delivery', 'Free across Pakistan'], ['Each box', '10 KG net fruit'], ['With every order', 'Packing video on WhatsApp']]} cue="#content"><Breadcrumbs items={[['Home', '/'], ['Delivery', '/delivery']]}/></PageHero><section id="content" className={`shell ${styles.grid}`} aria-label="Delivery information"><article><span>01</span><h2>Choose your collection</h2><p>Select Royal for larger kinnows or Golden for comparatively smaller kinnows. Each box contains 10 KG net fruit, excluding packaging.</p></article><article><span>02</span><h2>Share delivery details</h2><p>Add your name, phone number, city and complete address in the secure checkout flow. These details are included only in your WhatsApp order request.</p></article><article><span>03</span><h2>Confirm the advance</h2><p>A fixed Rs. 499 advance is compulsory per order. Confirmation and dispatch happen only after the payment has been received and verified.</p></article><article><span>04</span><h2>Follow preparation</h2><p>Harvesting and packing video details are shared through WhatsApp with every order. No delivery-time guarantee is published.</p></article></section><section className={`shell ${styles.callout}`}><div><span className="eyebrow">NEED A HAND?</span><h2>Compare Royal and Golden before you order.</h2></div><Link className="btn btn-outline" href="/kinnow">Read the kinnow guide</Link></section><AnswerSections id="delivery-answers" {...deliveryAnswers}/></main><Footer/></>;
}
