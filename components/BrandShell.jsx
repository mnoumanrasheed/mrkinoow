'use client';
import { useEffect, useState, Fragment } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import { getWhatsAppOrderUrl, siteConfig } from '@/lib/siteConfig';

export function Header({ count = 0, onOpenCart = () => {}, story = false, catalog = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const cb = () => setScrolled(window.scrollY > 30);
    cb(); window.addEventListener('scroll', cb, { passive: true });
    return () => window.removeEventListener('scroll', cb);
  }, []);
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  const whatsappUrl = getWhatsAppOrderUrl();
  return <header id="top" className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <div className="announcement-bar" role="note" aria-label="Free delivery across Pakistan. Farm to doorstep. Ten kilogram net fruit per box. Packing video included.">
      <span className="sr-only">Free delivery across Pakistan. Farm to doorstep. 10 KG net fruit per box. Packing video included.</span>
      <div className="announcement-track" aria-hidden="true">
        {/* Two identical halves for a seamless loop. Each repeats the messages so it is wider than any screen. */}
        {[0, 1].map((group) => <div className="announcement-group" key={group}>
          {[0, 1, 2, 3].map((copy) => <Fragment key={copy}>
            <span className="announcement-lead"><Icon name="truck" size={13}/><strong>Free Delivery Across Pakistan</strong></span>
            <i />
            <span>Farm to Doorstep</span>
            <i />
            <span>10 KG Net Fruit per Box</span>
            <i />
            <span>Packing Video Included</span>
            <i />
          </Fragment>)}
        </div>)}
      </div>
    </div>
    <div className="nav-inner shell">
      <Link href="/" aria-label="Mr. Kinoow home" className="wordmark">
        <img src="/images/brand/mr-kinoow-logo-sm.webp" width="190" height="240" alt="Mr. Kinoow" className="brand-logo brand-logo-header" />
      </Link>
      <nav id="primary-navigation" className={`nav-links ${mobileOpen ? 'mobile-active' : ''}`} aria-label="Primary navigation">
        <Link className={story ? 'nav-active' : ''} aria-current={story ? 'page' : undefined} href="/our-story" onClick={() => setMobileOpen(false)}>Our Story</Link>
        <Link className={catalog ? 'nav-active' : ''} aria-current={catalog ? 'page' : undefined} href="/oranges" onClick={() => setMobileOpen(false)}>Collection</Link>
      </nav>
      <div className="nav-actions">
        {whatsappUrl && (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="nav-whatsapp-btn" aria-label={`Contact Mr. Kinoow on WhatsApp at ${siteConfig.whatsappDisplay}`} title={`WhatsApp: ${siteConfig.whatsappDisplay}`}>
            <Icon name="whatsapp" size={18}/><span className="nav-action-label">WhatsApp</span>
          </a>
        )}
        {!story && <button type="button" onClick={onOpenCart} className="cart-button" aria-label={`Open shopping bag with ${count} items`}><Icon name="shopping" size={20}/><span className="nav-action-label">Bag</span><span className="cart-count">{count}</span></button>}
        <button className="mobile-menu" type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-controls="primary-navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)}><Icon name={mobileOpen ? 'close' : 'menu'} size={26}/></button>
      </div>
    </div>
  </header>;
}

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = getWhatsAppOrderUrl();
  return <footer className="footer">
    <div className="footer-aura" aria-hidden="true" />
    <span className="footer-watermark" aria-hidden="true">KINOOW</span>
    <div className="footer-marquee">
      <span className="sr-only">Sargodha Farms. Picked with care. Delicious by nature. Free delivery across Pakistan.</span>
      <div className="footer-marquee-track" aria-hidden="true">
        <div className="footer-marquee-group">
          <span>Sargodha Farms</span><i />
          <span>Picked with care</span><i />
          <span><em>Delicious</em> by nature</span><i />
          <span>From our farm to your doorstep</span><i />
          <span>Free delivery across Pakistan</span><i />
        </div>
        <div className="footer-marquee-group">
          <span>Sargodha Farms</span><i />
          <span>Picked with care</span><i />
          <span><em>Delicious</em> by nature</span><i />
          <span>From our farm to your doorstep</span><i />
          <span>Free delivery across Pakistan</span><i />
        </div>
      </div>
    </div>
    <div className="shell footer-shell">
      <div className="footer-main">
        <div className="footer-brand-col">
          <Link href="/" className="footer-brand" aria-label="Mr. Kinoow home">
            <img src="/images/brand/mr-kinoow-logo.webp" width="759" height="960" alt="Mr. Kinoow" className="brand-logo brand-logo-footer" />
          </Link>
          <p className="footer-tagline">Nature&apos;s brightest gift, kept close to its source.</p>
          <div className="footer-origin-seal"><Icon name="leaf" size={15} /><span>Sargodha Farms<br /><small>Thoughtfully selected &amp; packed</small></span></div>
        </div>

        <div className="footer-col footer-discover">
          <span className="footer-col-title">Discover</span>
          <div className="footer-col-links">
            <Link href="/our-story">Our Story</Link>
            <Link href="/oranges">The Collections</Link>
            <Link href="/kinnow">Kinnow Guide</Link>
            <Link href="/guides">Orchard Guides</Link>
            <Link href="/delivery">Delivery Information</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/privacy">Privacy & Payment Policy</Link>
            <Link href="/our-story#founders">Our Founders</Link>
          </div>
        </div>

        <div className="footer-col footer-connect">
          <span className="footer-col-title">Follow the orchard</span>
          <div className="footer-social-grid">
            {siteConfig.instagram && <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Mr. Kinoow on Instagram"><Icon name="instagram" size={16} /><span>Instagram</span></a>}
            {siteConfig.facebook && <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Mr. Kinoow on Facebook"><Icon name="facebook" size={16} /><span>Facebook</span></a>}
            {siteConfig.tiktok && <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Mr. Kinoow on TikTok"><Icon name="tiktok" size={16} /><span>TikTok</span></a>}
            {siteConfig.linkedin && <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Mr. Kinoow on LinkedIn"><Icon name="linkedin" size={16} /><span>LinkedIn</span></a>}
          </div>
        </div>

        <div className="footer-col footer-contact">
          <span className="footer-col-title">Contact the orchard</span>
          <div className="footer-contact-list">
            <a href={`mailto:${siteConfig.email}`}><span className="footer-contact-icon"><Icon name="mail" size={16} /></span><span><small>Email</small><strong>{siteConfig.email}</strong></span></a>
            {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><span className="footer-contact-icon"><Icon name="whatsapp" size={16} /></span><span><small>WhatsApp</small><strong>{siteConfig.whatsappDisplay}</strong></span></a>}
          </div>
        </div>
      </div>

      <div className="footer-bottom-luxury">
        <span>&copy; {year} Mr. Kinoow. All rights reserved.</span>
        <span className="footer-bottom-mark">Sargodha, Pakistan <i /> Orchard to doorstep</span>
        <a href="#top" className="footer-to-top" aria-label="Back to top">Back to top</a>
      </div>
    </div>
  </footer>;
}
