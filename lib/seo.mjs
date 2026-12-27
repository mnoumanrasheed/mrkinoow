// Build-time only. Never infer the public origin from preview hosting or GitHub.
export function parseSiteUrl(value = '') {
  if (!value.trim()) return null;
  let url;
  try { url = new URL(value.trim()); } catch { throw new Error('SITE_URL must be a complete HTTPS origin.'); }
  if (url.protocol !== 'https:' || url.username || url.password || url.port || url.pathname !== '/' || url.search || url.hash || !url.hostname.includes('.') || /^(localhost|127\.)/.test(url.hostname)) {
    throw new Error('SITE_URL must be an HTTPS origin without a path, port, credentials, query or fragment.');
  }
  return url.origin;
}

export const siteUrl = parseSiteUrl(process.env.SITE_URL);
export const indexable = Boolean(siteUrl) && process.env.SEO_INDEXABLE !== 'false';
if (process.env.SEO_REQUIRE_SITE_URL === 'true' && !siteUrl) {
  throw new Error('Set the confirmed SITE_URL before building for public deployment.');
}
// Only for share-preview images: canonical links and indexing still need SITE_URL.
export const shareOrigin = siteUrl || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null);
export const shareUrl = (path) => shareOrigin ? new URL(path, `${shareOrigin}/`).href : undefined;
export const absoluteUrl = (path) => siteUrl ? new URL(path, `${siteUrl}/`).href : undefined;

// Dedicated 1200x630 share image; the logo stays inside the central square so WhatsApp crops do not cut it.
export const socialImage = '/og-image.jpg';
export const socialImageAlt = 'Mr. Kinoow logo: an orange citrus fruit with leaves and the letters MK on a cream background';

// Pass exactTitle to use a title verbatim; otherwise the brand suffix is appended.
export function pageMetadata({ title, exactTitle, description, path, image = socialImage, imageAlt = socialImageAlt }) {
  const fullTitle = exactTitle || `${title} | Mr. Kinoow`;
  const url = absoluteUrl(path);
  const images = shareOrigin ? [{ url: shareUrl(image), alt: imageAlt }] : [];
  return {
    title: { absolute: fullTitle }, description,
    alternates: url ? { canonical: url } : {},
    robots: { index: indexable, follow: true, ...(indexable ? { googleBot: { index: true, follow: true, 'max-image-preview': 'large' } } : {}) },
    openGraph: { type: 'website', locale: 'en_PK', siteName: 'Mr. Kinoow', title: fullTitle, description, ...(url ? { url } : {}), images: images.map(item => ({ ...item, width: 1200, height: 630, type: 'image/jpeg' })) },
    twitter: { card: images.length ? 'summary_large_image' : 'summary', title: fullTitle, description, images: images.map(item => item.url) },
  };
}

export function breadcrumbs(items) {
  if (!siteUrl) return null;
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(path) })) };
}
