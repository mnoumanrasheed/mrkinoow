'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import { siteConfig } from '@/lib/siteConfig';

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
  const phone = (siteConfig.whatsapp || '').replace(/\D/g, '');
  return <header id="top" className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <div className="nav-inner shell">
      <Link href="/" aria-label="Mr. Kinoow home" className="wordmark">
        <img src="/images/brand/mr-kinoow-logo.webp" width="960" height="640" alt="Mr. Kinoow" className="brand-logo brand-logo-header" />
      </Link>
      <nav id="primary-navigation" className={`nav-links ${mobileOpen ? 'mobile-active' : ''}`} aria-label="Primary navigation">
        <Link className={story ? 'nav-active' : ''} aria-current={story ? 'page' : undefined} href="/our-story" onClick={() => setMobileOpen(false)}>Our Story</Link>
        <Link className={catalog ? 'nav-active' : ''} aria-current={catalog ? 'page' : undefined} href="/oranges" onClick={() => setMobileOpen(false)}>Collection</Link>
      </nav>
      <div className="nav-actions">
        {phone && (
          <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="nav-whatsapp-btn" aria-label={`Contact Mr. Kinoow on WhatsApp at ${siteConfig.whatsappDisplay}`} title={`WhatsApp: ${siteConfig.whatsappDisplay}`}>
            <Icon name="whatsapp" size={19}/>
          </a>
        )}
        {!story && <button type="button" onClick={onOpenCart} className="cart-button" aria-label={`Open shopping bag with ${count} items`}><Icon name="shopping" size={24}/><span className="cart-count">{count}</span></button>}
        <button className="mobile-menu" type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-controls="primary-navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)}><Icon name={mobileOpen ? 'close' : 'menu'} size={26}/></button>
      </div>
    </div>
  </header>;
}

export function Footer() {
  const year = new Date().getFullYear();
  const phone = (siteConfig.whatsapp || '').replace(/\D/g, '');
  return <footer className="footer">
    <div className="footer-aura" aria-hidden="true" />
    <span className="footer-watermark" aria-hidden="true">KINOOW</span>
    <div className="shell footer-shell">
      <div className="footer-main">
        <div className="footer-brand-col">
          <Link href="/" className="footer-brand" aria-label="Mr. Kinoow home">
            <img src="/images/brand/mr-kinoow-logo.webp" width="960" height="640" alt="Mr. Kinoow" className="brand-logo brand-logo-footer" />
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
            {phone && <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer"><span className="footer-contact-icon"><Icon name="whatsapp" size={16} /></span><span><small>WhatsApp</small><strong>{siteConfig.whatsappDisplay}</strong></span></a>}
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
