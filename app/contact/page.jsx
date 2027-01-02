import { Header, Footer } from '@/components/BrandShell';
import { Breadcrumbs } from '@/components/CitrusPage';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icons';
import { absoluteUrl, pageMetadata, siteUrl } from '@/lib/seo.mjs';
import { getWhatsAppOrderUrl, siteConfig } from '@/lib/siteConfig';
import styles from '@/components/ContactPage.module.css';

export const metadata = pageMetadata({ title: 'Contact Us', description: 'Contact Mr. Kinoow with questions about Sargodha kinnow, your order or delivery across Pakistan. Send a message, email us or reach us on WhatsApp.', path: '/contact' });

export default function ContactPage() {
  const whatsapp = getWhatsAppOrderUrl();
  const page = siteUrl ? { '@context': 'https://schema.org', '@type': 'ContactPage', '@id': absoluteUrl('/contact#page'), url: absoluteUrl('/contact'), name: 'Contact Mr. Kinoow', isPartOf: { '@id': absoluteUrl('/#website') }, about: { '@id': absoluteUrl('/#organization') } } : null;
  return <><Header/><main className={styles.page} id="main-content"><JsonLd data={page}/>
    <PageHero image="/images/farm/kinnow-closeup-premium.webp" index="04" eyebrow="Mr. Kinoow / Contact" title={<>Let&apos;s talk<em>kinnow.</em></>} lead="Questions about our Sargodha kinnow, your order or delivery? Send us a message, email us, or reach us on WhatsApp." actions={<>{whatsapp && <a className="btn btn-solid" href={whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>}<a className="btn btn-outline" href="#content">Send a message</a></>} facts={[['Email', siteConfig.email], ['WhatsApp', siteConfig.whatsappDisplay], ['From', 'Sargodha, Pakistan']]} cue="#content"><Breadcrumbs items={[['Home', '/'], ['Contact Us', '/contact']]}/></PageHero>
    <section id="content" className="shell">
      <div className={styles.layout}>
        <div className={styles.card}><ContactForm/></div>
        <aside className={styles.side} aria-label="Other ways to reach us">
          <a className={styles.contactCard} href={`mailto:${siteConfig.email}`}><span className={styles.contactIcon}><Icon name="mail" size={20}/></span><span><small>Email</small><strong>{siteConfig.email}</strong></span></a>
          {whatsapp && <a className={styles.contactCard} href={whatsapp} target="_blank" rel="noopener noreferrer"><span className={styles.contactIcon}><Icon name="whatsapp" size={20}/></span><span><small>WhatsApp</small><strong>{siteConfig.whatsappDisplay}</strong></span></a>}
          <div className={styles.contactCard}><span className={styles.contactIcon}><Icon name="leaf" size={20}/></span><span><small>From</small><strong>Sargodha, Pakistan</strong></span></div>
          <p className={styles.note}>To place an order, use WhatsApp from any collection page. This form is for general questions and support.</p>
        </aside>
      </div>
    </section>
  </main><Footer/></>;
}
