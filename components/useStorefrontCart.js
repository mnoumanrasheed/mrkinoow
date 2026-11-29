'use client';

import { useEffect, useState } from 'react';
import { productIdAliases, siteConfig } from '@/lib/siteConfig';

const STORAGE_KEY = 'mrkinoow-bag';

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
          const qty = Number(savedQty);
          if (product && Number.isInteger(qty) && qty > 0) {
            sanitized[id] = Math.min((sanitized[id] || 0) + qty, 99);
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
  const add = (id) => {
    setCart((current) => ({ ...current, [id]: Math.min(99, (current[id] || 0) + 1) }));
    setAnnouncement('Added to your selection');
    setDrawerOpen(true);
  };

  return { cart, setCart, count, add, drawerOpen, setDrawerOpen, announcement };
}
