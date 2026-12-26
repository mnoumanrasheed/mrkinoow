import { notFound } from 'next/navigation';
import CitrusPage from '@/components/CitrusPage';
import CollectionStorefront from '@/components/CollectionStorefront';
import { citrusPages } from '@/lib/seoContent';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/lib/siteConfig';
import { absoluteUrl, breadcrumbs, pageMetadata, siteUrl } from '@/lib/seo.mjs';

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(citrusPages).map(citrus => ({ citrus })); }
export async function generateMetadata({ params }) {
  const { citrus } = await params;
  const content = citrusPages[citrus];
  if (!content) notFound();
  const metadata = pageMetadata({ title: content.title, description: content.description, path: `/${citrus}` });
  return content.legacy ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}
export default async function Page({ params }) {
  const { citrus } = await params;
  const content = citrusPages[citrus];
  if (!content) notFound();
  if (citrus === 'oranges') {
    const collection = siteUrl ? { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': absoluteUrl('/oranges#collection-page'), url: absoluteUrl('/oranges'), name: 'Kinnow 10 KG boxes from Mr. Kinoow', isPartOf: { '@id': absoluteUrl('/#website') }, mainEntity: { '@type': 'ItemList', itemListElement: siteConfig.products.map((product, index) => ({ '@type': 'ListItem', position: index + 1, url: absoluteUrl(`/products/${product.id}`), name: product.title })) } } : null;
    return <><JsonLd data={breadcrumbs([['Home', '/'], ['Collection', '/oranges']])}/><JsonLd data={collection}/><CollectionStorefront/></>;
  }
  return <CitrusPage slug={citrus} content={content}/>;
}
