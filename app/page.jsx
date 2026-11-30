import HomeExperience from '@/components/HomeExperience';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { absoluteUrl, pageMetadata, siteUrl } from '@/lib/seo.mjs';

export const metadata = pageMetadata({ title: 'Buy Fresh Oranges & Kinnow Online in Pakistan', description: 'Shop Royal and Golden kinnow collections: 10 KG net fruit boxes from Sargodha with free delivery across Pakistan.', path: '/' });

export default function HomePage() {
  const graph = siteUrl ? {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: siteConfig.brand, url: absoluteUrl('/'), logo: absoluteUrl('/images/brand/mr-kinoow-logo.webp'), image: absoluteUrl('/images/brand/mr-kinoow-social-preview.png'), ...(siteConfig.email ? { email: siteConfig.email } : {}), sameAs: [siteConfig.instagram, siteConfig.facebook, siteConfig.tiktok, siteConfig.linkedin].filter(Boolean) },
      { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: siteConfig.brand, url: absoluteUrl('/'), inLanguage: 'en-PK', publisher: { '@id': absoluteUrl('/#organization') } },
      { '@type': 'ItemList', '@id': absoluteUrl('/#collections'), name: 'Mr. Kinoow collections', itemListElement: siteConfig.products.map((product, index) => ({ '@type': 'ListItem', position: index + 1, url: absoluteUrl(`/products/${product.id}`), name: product.title })) },
    ],
  } : null;
  return <><JsonLd data={graph}/><HomeExperience /></>;
}
