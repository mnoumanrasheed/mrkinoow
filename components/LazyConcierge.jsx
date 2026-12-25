'use client';
import dynamic from 'next/dynamic';

// The chat assistant is not needed for first paint: load it after the page is interactive.
const KinoowConcierge = dynamic(() => import('./KinoowConcierge'), { ssr: false });

export default function LazyConcierge() {
  return <KinoowConcierge />;
}
