import './globals.css';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import { absoluteUrl, siteUrl, indexable, shareOrigin, shareUrl, socialImage, socialImageAlt } from '@/lib/seo.mjs';
import PremiumLoader from '@/components/PremiumLoader';
import LazyConcierge from '@/components/LazyConcierge';
import Analytics, { AnalyticsMetadata } from '@/components/Analytics';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-dm-sans',
});
const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-playfair-display',
});

export const metadata = {
  metadataBase: shareOrigin ? new URL(shareOrigin) : undefined,
  title: { default: 'Mr. Kinoow', template: '%s | Mr. Kinoow' },
  applicationName: 'Mr. Kinoow',
  robots: { index: indexable, follow: true },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website', locale: 'en_PK', siteName: 'Mr. Kinoow',
    ...(siteUrl ? { url: absoluteUrl('/') } : {}),
    ...(shareOrigin ? { images: [{ url: shareUrl(socialImage), width: 1200, height: 630, type: 'image/jpeg', alt: socialImageAlt }] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    ...(shareOrigin ? { images: [shareUrl(socialImage)] } : {}),
  },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#07140e' };

export default function RootLayout({ children }) {
  return <html lang="en-PK" className={`${dmSans.variable} ${playfairDisplay.variable}`} suppressHydrationWarning><head><script src="/loader-bootstrap.js"/><AnalyticsMetadata/></head><body><PremiumLoader/>{children}<LazyConcierge/><Analytics/></body></html>;
}
