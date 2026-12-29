import Link from 'next/link';
import { Header, Footer } from '@/components/BrandShell';
import { Breadcrumbs } from '@/components/CitrusPage';
import { pageMetadata } from '@/lib/seo.mjs';
import { ORDER_ADVANCE_PAYMENT, formatPrice } from '@/lib/siteConfig';
import styles from '@/components/EditorialHub.module.css';

export const metadata = pageMetadata({ title: 'Privacy & Payment Policy', description: 'How Mr. Kinoow handles your order details, and our advance payment policy: the order advance is non-refundable.', path: '/privacy' });

export default function PrivacyPage() {
  const advance = formatPrice(ORDER_ADVANCE_PAYMENT);
  const items = [
    ['Your order details', 'Your name, phone number, city and delivery address are used only to prepare your WhatsApp order request. They are not stored on this website.'],
    ['How we use them', 'We use these details only to confirm, pack and deliver your order, and to reply to you on WhatsApp. We do not sell your details.'],
    ['Advance payment is non-refundable', `A fixed ${advance} advance is compulsory for every order. Your order is confirmed and dispatched only after the advance has been received and verified. The advance is non-refundable.`],
    ['Balance on delivery', 'The remaining order balance is settled as shown in your WhatsApp order summary.'],
    ['Contact form', 'If you use the contact form, we receive your name, email address, optional phone number, subject and message, together with the time you sent it. We use them only to reply to you. The form is protected by Cloudflare Turnstile, and your message is sent by our server as an email to our business inbox through Cloudflare Email Routing. We do not keep it in a website database; it is held in that inbox like any other email, and we do not sell it or use it for marketing.'],
    ['Analytics', 'Where enabled, anonymous usage analytics help us understand which pages are useful. They do not include your order details.'],
    ['Questions', 'For any question about your details or your order, message us on WhatsApp and we will help.'],
  ];
  return <><Header/><main className={styles.page} id="main-content"><section className={`shell ${styles.hero}`}><Breadcrumbs items={[['Home', '/'], ['Privacy & Payment Policy', '/privacy']]}/><span className="eyebrow">MR. KINOOW / PRIVACY &amp; PAYMENT</span><h1>Clear terms,<br/><em>kept simple.</em></h1><p>How we handle your details, and one important payment note: the {advance} order advance is non-refundable.</p><Link className="btn btn-solid" href="/oranges">Explore the collections</Link></section><section className={`shell ${styles.grid}`} aria-label="Privacy and payment policy">{items.map(([title, copy], index) => <article key={title} id={title === 'Contact form' ? 'contact-form' : undefined}><span>0{index + 1}</span><h2>{title}</h2><p>{copy}</p></article>)}</section></main><Footer/></>;
}
