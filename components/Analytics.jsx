'use client';

import { useEffect } from 'react';
import Script from 'next/script';

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const searchVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export function AnalyticsMetadata() {
  return searchVerification ? <meta name="google-site-verification" content={searchVerification}/> : null;
}

export default function Analytics() {
  useEffect(() => {
    if (!measurementId) return undefined;
    const productId = document.querySelector('[data-analytics-product]')?.dataset.analyticsProduct;
    if (productId) window.gtag?.('event', 'view_item', { items: [{ item_id: productId }] });
    const track = (event) => {
      const target = event.target.closest('a,button');
      if (!target) return;
      const isWhatsApp = target.href?.includes('wa.me');
      const isAdd = target.classList.contains('collection-add');
      const isCheckout = target.classList.contains('checkout-btn') || target.classList.contains('whatsapp-checkout');
      if (!isWhatsApp && !isAdd && !isCheckout) return;
      const eventName = isWhatsApp ? 'whatsapp_order_click' : isAdd ? 'add_to_cart' : 'begin_checkout';
      window.gtag?.('event', eventName, { item_name: target.getAttribute('aria-label') || target.textContent?.trim().slice(0, 80) });
    };
    document.addEventListener('click', track);
    return () => document.removeEventListener('click', track);
  }, []);
  if (!measurementId) return null;
  return <><Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive"/><Script id="mrkinoow-ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};window.gtag=gtag;gtag('js',new Date());gtag('config','${measurementId}',{anonymize_ip:true});`}</Script></>;
}
