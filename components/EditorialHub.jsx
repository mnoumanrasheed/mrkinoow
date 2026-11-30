import Link from 'next/link';
import { Header, Footer } from './BrandShell';
import { pageMetadata } from '@/lib/seo.mjs';
import styles from './EditorialHub.module.css';

const guides = [
  ['Choosing fresh kinnows', 'Look for fruit that feels firm for its size, has a fresh citrus fragrance and retains its natural orchard character. Surface variation is natural.'],
  ['Kinnow and orange', 'Kinnow is a citrus variety with its own seasonal character. Mr. Kinoow currently offers kinnow collections only, not Malta or unrelated fruit.'],
  ['Royal or Golden', 'Royal is selected for larger kinnows; Golden is comparatively smaller. Both come from the same Sargodha farm and contain 10 KG net fruit.'],
  ['Keeping fruit at home', 'Store fruit in a cool, dry place for near-term use. Refrigerate only when you need to extend freshness, and keep fruit dry and ventilated.'],
  ['Understanding 10 KG net fruit', 'Each box contains 10 KG of fruit. The carton and protective packing are excluded from the stated weight.'],
  ['Following preparation', 'A harvesting and packing video is shared through WhatsApp with every order, so your order conversation can include its preparation reference.'],
];

export const guideMetadata = pageMetadata({ title: 'Kinnow Guides for Pakistan', description: 'Practical Mr. Kinoow guides on choosing, storing and comparing farm-fresh kinnows in Pakistan.', path: '/guides' });
export const deliveryMetadata = pageMetadata({ title: 'Kinnow Delivery Across Pakistan', description: 'Mr. Kinoow delivery information for 10 KG kinnow boxes across Pakistan, including the order and advance-payment process.', path: '/delivery' });

export function GuideHub() {
  return <><Header/><main className={styles.page} id="main-content"><section className={`shell ${styles.hero}`}><span className="eyebrow">MR. KINOOW / ORCHARD NOTES</span><h1>Useful guidance,<br/><em>kept close to the fruit.</em></h1><p>Simple, practical notes for choosing and enjoying farm-fresh kinnows in Pakistan—without overstating what nature can promise.</p><Link className="btn btn-solid" href="/oranges">Explore the collections</Link></section><section className={`shell ${styles.grid}`} aria-label="Kinnow guides">{guides.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{copy}</p></article>)}</section><section className={`shell ${styles.callout}`}><div><span className="eyebrow">ORDERING WITH CLARITY</span><h2>One orchard. Two sizes. A transparent order conversation.</h2></div><Link className="btn btn-outline" href="/delivery">Read delivery information</Link></section></main><Footer/></>;
}

export function DeliveryPage() {
  return <><Header/><main className={styles.page} id="main-content"><section className={`shell ${styles.hero}`}><span className="eyebrow">MR. KINOOW / DELIVERY INFORMATION</span><h1>From Sargodha,<br/><em>to your doorstep.</em></h1><p>Free delivery is available across Pakistan for Mr. Kinoow collections. Delivery coverage includes Islamabad, Rawalpindi, Lahore, Karachi, Faisalabad, Multan and Peshawar, subject to a complete address and WhatsApp order review.</p><Link className="btn btn-solid" href="/oranges">Choose a 10 KG box</Link></section><section className={`shell ${styles.grid}`} aria-label="Delivery information"><article><span>01</span><h2>Choose your collection</h2><p>Select Royal for larger kinnows or Golden for comparatively smaller kinnows. Each box contains 10 KG net fruit, excluding packaging.</p></article><article><span>02</span><h2>Share delivery details</h2><p>Add your name, phone number, city and complete address in the secure checkout flow. These details are included only in your WhatsApp order request.</p></article><article><span>03</span><h2>Confirm the advance</h2><p>A fixed Rs. 499 advance is compulsory per order. Confirmation and dispatch happen only after the payment has been received and verified.</p></article><article><span>04</span><h2>Follow preparation</h2><p>Harvesting and packing video details are shared through WhatsApp with every order. No delivery-time guarantee is published.</p></article></section><section className={`shell ${styles.callout}`}><div><span className="eyebrow">NEED A HAND?</span><h2>Compare Royal and Golden before you order.</h2></div><Link className="btn btn-outline" href="/kinnow">Read the kinnow guide</Link></section></main><Footer/></>;
}
