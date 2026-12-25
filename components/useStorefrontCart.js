'use client';

import { useEffect, useState } from 'react';
import { productIdAliases, siteConfig } from '@/lib/siteConfig';

const STORAGE_KEY = 'mrkinoow-bag';
const MAX_QUANTITY = 99;
const productIds = new Set(siteConfig.products.map(product => product.id));

function validQuantity(value) {
  const quantity = Number(value);
  return Number.isInteger(quantity) ? Math.min(MAX_QUANTITY, Math.max(0, quantity)) : 0;
}

export function useStorefrontCart() {
  const [cart, setCart] = useState({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cartReady, setCartReady] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        const sanitized = {};
        for (const [savedId, savedQty] of Object.entries(saved)) {
          const id = productIdAliases[savedId] || savedId;
          const product = siteConfig.products.find((item) => item.id === id);
          const qty = validQuantity(savedQty);
          if (product && qty > 0) {
            sanitized[id] = Math.min((sanitized[id] || 0) + qty, MAX_QUANTITY);
          }
        }
        setCart(sanitized);
      }
    } catch {}
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (!cartReady) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch {}
  }, [cart, cartReady]);

  const count = Object.values(cart).reduce((total, qty) => total + qty, 0);
  // Lifts the product photo off the card and flies it along a curved path into the bag button,
  // leaving a golden trail; a ripple and spark burst mark the landing. Cart updates when it lands.
  const flyToBag = (source) => {
    const card = source?.closest?.('article');
    const image = card?.querySelector('img');
    const target = document.querySelector('.cart-button');
    if (!image || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !image.animate) return Promise.resolve();
    const from = image.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width || !to.width) return Promise.resolve();

    const startX = from.left + from.width / 2;
    const startY = from.top + from.height / 2;
    const endX = to.left + to.width / 2;
    const endY = to.top + to.height / 2;
    const ctrlX = startX + (endX - startX) * 0.25;
    const ctrlY = Math.min(startY, endY) - Math.max(140, Math.abs(endY - startY) * 0.45);
    const endScale = Math.min(0.1, 40 / from.width);
    const steps = 18;
    const frames = Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps;
      const x = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * ctrlX + t * t * endX - startX;
      const y = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * ctrlY + t * t * endY - startY;
      const lift = Math.sin(Math.min(1, t * 4) * Math.PI / 2);
      const scale = 1 + 0.14 * lift - (1 + 0.14 * lift - endScale) * Math.pow(t, 1.6);
      return { transform: `translate(${x}px,${y}px) scale(${scale}) rotate(${-14 * Math.sin(t * Math.PI) + 340 * t * t}deg)`, opacity: t > 0.9 ? 1 - (t - 0.9) * 6 : 1, offset: t };
    });

    const makeGhost = (extra) => {
      const ghost = image.cloneNode(false);
      ghost.removeAttribute('loading');
      ghost.setAttribute('aria-hidden', 'true');
      ghost.alt = '';
      Object.assign(ghost.style, { position: 'fixed', zIndex: 2147483000, left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px', margin: 0, padding: 0, pointerEvents: 'none', objectFit: 'contain', transformOrigin: 'center', willChange: 'transform, opacity', ...extra });
      document.body.appendChild(ghost);
      return ghost;
    };

    const duration = 1150;
    const easing = 'cubic-bezier(.55,.05,.25,1)';
    // Trail: three fading, glowing copies that follow the lead photo.
    [0.09, 0.18, 0.27].forEach((lag, index) => {
      const echo = makeGhost({ filter: 'blur(' + (2 + index * 2) + 'px) drop-shadow(0 0 18px rgba(255,160,60,.9)) saturate(1.4)', opacity: 0 });
      const trail = echo.animate(frames.map((frame) => ({ ...frame, opacity: frame.opacity * (0.34 - index * 0.09) })), { duration, delay: lag * duration, easing, fill: 'both' });
      trail.finished.catch(() => undefined).then(() => echo.remove());
    });
    const lead = makeGhost({ filter: 'drop-shadow(0 26px 30px rgba(0,0,0,.5)) drop-shadow(0 0 22px rgba(255,170,70,.55))' });
    const flight = lead.animate(frames, { duration, easing, fill: 'forwards' });

    return flight.finished.catch(() => undefined).then(() => {
      lead.remove();
      target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)', offset: 0.35 }, { transform: 'scale(.94)', offset: 0.65 }, { transform: 'scale(1)' }], { duration: 640, easing: 'cubic-bezier(.34,1.56,.64,1)' });
      const ring = document.createElement('span');
      Object.assign(ring.style, { position: 'fixed', zIndex: 2147483000, left: endX - 24 + 'px', top: endY - 24 + 'px', width: '48px', height: '48px', borderRadius: '50%', border: '2px solid #f0c371', boxShadow: '0 0 22px rgba(255,158,56,.8)', pointerEvents: 'none' });
      document.body.appendChild(ring);
      ring.animate([{ transform: 'scale(.4)', opacity: 1 }, { transform: 'scale(2.6)', opacity: 0 }], { duration: 720, easing: 'cubic-bezier(.16,1,.3,1)' }).finished.catch(() => undefined).then(() => ring.remove());
      for (let i = 0; i < 9; i += 1) {
        const spark = document.createElement('span');
        const angle = (i / 9) * Math.PI * 2 + Math.random() * 0.4;
        const distance = 26 + Math.random() * 26;
        Object.assign(spark.style, { position: 'fixed', zIndex: 2147483000, left: endX - 2 + 'px', top: endY - 2 + 'px', width: '4px', height: '4px', borderRadius: '50%', background: i % 2 ? '#ffe4ad' : '#ff9e38', boxShadow: '0 0 8px 2px rgba(255,170,70,.8)', pointerEvents: 'none' });
        document.body.appendChild(spark);
        spark.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance}px) scale(.2)`, opacity: 0 }], { duration: 620 + Math.random() * 240, easing: 'cubic-bezier(.16,1,.3,1)' }).finished.catch(() => undefined).then(() => spark.remove());
      }
    });
  };

  const add = (id, source) => {
    if (!productIds.has(id)) return;
    flyToBag(source).then(() => {
      setCart((current) => ({ ...current, [id]: Math.min(MAX_QUANTITY, validQuantity(current[id]) + 1) }));
      setAnnouncement('Added to your selection');
      window.setTimeout(() => setDrawerOpen(true), 380);
    });
  };

  return { cart, setCart, count, add, drawerOpen, setDrawerOpen, announcement };
}
