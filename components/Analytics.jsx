'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { siteConfig } from '@/lib/siteConfig';

const rawMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';
const rawSearchVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '';
const measurementId = /^G-[A-Z0-9]{4,20}$/.test(rawMeasurementId) ? rawMeasurementId : '';
const searchVerification = /^[A-Za-z0-9_-]{20,128}$/.test(rawSearchVerification) ? rawSearchVerification : '';
const productIds = new Set(siteConfig.products.map(product => product.id));

export function AnalyticsMetadata() {
  return searchVerification ? <meta name="google-site-verification" content={searchVerification}/> : null;
}

export default function Analytics() {
  useEffect(() => {
    if (!measurementId) return undefined;
    const productId = document.querySelector('[data-analytics-product]')?.dataset.analyticsProduct;
    if (productIds.has(productId)) window.gtag?.('event', 'view_item', { items: [{ item_id: productId }] });
    const track = (event) => {
      const target = event.target instanceof Element ? event.target.closest('a,button') : null;
      if (!target) return;
      const isWhatsApp = target instanceof HTMLAnchorElement && target.hostname === 'wa.me';
      const isAdd = target.classList.contains('collection-add');
      const isCheckout = target.classList.contains('checkout-btn') || target.classList.contains('whatsapp-checkout');
      if (!isWhatsApp && !isAdd && !isCheckout) return;
      const eventName = isWhatsApp ? 'whatsapp_order_click' : isAdd ? 'add_to_cart' : 'begin_checkout';
      window.gtag?.('event', eventName, { interaction_type: eventName });
    };
    document.addEventListener('click', track);
    return () => document.removeEventListener('click', track);
  }, []);
  if (!measurementId) return null;
  const initialize = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      ads_data_redaction: true,
    });
  };
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" onLoad={initialize} />;
}
