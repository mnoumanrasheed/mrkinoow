import { preload } from 'react-dom';
import HomeExperience from '@/components/HomeExperience';
import JsonLd from '@/components/JsonLd';
import { formatPrice, siteConfig } from '@/lib/siteConfig';
import { absoluteUrl, pageMetadata, siteUrl } from '@/lib/seo.mjs';

const lowestPrice = Math.min(...siteConfig.products.map(product => product.price));
export const metadata = pageMetadata({ exactTitle: 'Buy Fresh Sargodha Kinnow Online in Pakistan | Mr. Kinoow', description: `Buy fresh kinnow online in Pakistan. Royal and Golden 10 KG boxes from our own Sargodha farm, from ${formatPrice(lowestPrice)}, with free delivery across Pakistan.`, path: '/' });

export default function HomePage() {
  // The hero photo is the largest paint: start fetching it with the HTML.
  preload('/images/editorial/hero-home.webp', { as: 'image', fetchPriority: 'high' });
  const graph = siteUrl ? {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: siteConfig.brand, url: absoluteUrl('/'), logo: absoluteUrl('/images/brand/mr-kinoow-logo.webp'), image: absoluteUrl('/images/brand/mr-kinoow-social-preview.png'), description: 'Mr. Kinoow sells Royal and Golden kinnow from its own farm in Sargodha, Pakistan, with free delivery across Pakistan.', address: { '@type': 'PostalAddress', addressLocality: 'Sargodha', addressCountry: 'PK' }, areaServed: { '@type': 'Country', name: 'Pakistan' }, telephone: '+' + siteConfig.whatsapp, contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: '+' + siteConfig.whatsapp, email: siteConfig.email, areaServed: 'PK', url: siteConfig.whatsappDirectUrl }], founder: siteConfig.founders.filter(p => p.role === 'Founder').map(p => ({ '@type': 'Person', name: p.name, jobTitle: p.role })), employee: siteConfig.founders.filter(p => p.role !== 'Founder').map(p => ({ '@type': 'Person', name: p.name, jobTitle: p.role })), ...(siteConfig.email ? { email: siteConfig.email } : {}), sameAs: [siteConfig.instagram, siteConfig.facebook, siteConfig.tiktok, siteConfig.linkedin].filter(Boolean) },
      { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: siteConfig.brand, url: absoluteUrl('/'), inLanguage: 'en-PK', publisher: { '@id': absoluteUrl('/#organization') } },
      { '@type': 'Store', '@id': absoluteUrl('/#store'), name: siteConfig.brand, url: absoluteUrl('/'), image: absoluteUrl('/images/brand/mr-kinoow-social-preview.png'), description: 'Royal and Golden kinnow from our own farm in Sargodha, sold in 10 KG net fruit boxes with free delivery across Pakistan.', address: { '@type': 'PostalAddress', addressLocality: 'Sargodha', addressCountry: 'PK' }, telephone: '+' + siteConfig.whatsapp, areaServed: { '@type': 'Country', name: 'Pakistan' }, priceRange: 'PKR ' + Math.min(...siteConfig.products.map(p => p.price)) + ' - ' + Math.max(...siteConfig.products.map(p => p.price)), parentOrganization: { '@id': absoluteUrl('/#organization') } },
      { '@type': 'ItemList', '@id': absoluteUrl('/#collections'), name: 'Mr. Kinoow collections', itemListElement: siteConfig.products.map((product, index) => ({ '@type': 'ListItem', position: index + 1, url: absoluteUrl(`/products/${product.id}`), name: product.title })) },
    ],
  } : null;
  return <><JsonLd data={graph}/><HomeExperience /></>;
}
