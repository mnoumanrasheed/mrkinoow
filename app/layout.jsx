import './globals.css';
import { absoluteUrl, siteUrl, indexable } from '@/lib/seo.mjs';
import PremiumLoader from '@/components/PremiumLoader';
import KinoowConcierge from '@/components/KinoowConcierge';
import Analytics, { AnalyticsMetadata } from '@/components/Analytics';

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: 'Mr. Kinoow', template: '%s | Mr. Kinoow' },
  applicationName: 'Mr. Kinoow',
  robots: { index: indexable, follow: true },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website', locale: 'en_PK', siteName: 'Mr. Kinoow',
    ...(siteUrl ? { url: absoluteUrl('/'), images: [{ url: absoluteUrl('/images/brand/mr-kinoow-social-preview.png'), width: 1200, height: 630, alt: 'Mr. Kinoow' }] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    ...(siteUrl ? { images: [absoluteUrl('/images/brand/mr-kinoow-social-preview.png')] } : {}),
  },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#07140e' };

export default function RootLayout({ children }) {
  const loaderBootstrap = `try{var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];var isReload=nav&&nav.type==='reload';document.documentElement.dataset.loader=!isReload&&sessionStorage.getItem('mrkinoow-cinematic-loader-v2')?'seen':'show'}catch(e){document.documentElement.dataset.loader='show'}`;
  return <html lang="en-PK" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:loaderBootstrap}}/><AnalyticsMetadata/><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/></head><body><PremiumLoader/>{children}<KinoowConcierge/><Analytics/></body></html>;
}
