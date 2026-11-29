import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const source = path.join(root, 'logo.png');
const output = path.join(root, 'public', 'images', 'brand');
const faviconOutput = path.join(root, 'public');
const markCrop = { left: 310, top: 72, width: 1010, height: 610 };

await fs.mkdir(output, { recursive: true });

await sharp(source)
  .resize({ width: 960, withoutEnlargement: true })
  .webp({ quality: 92, smartSubsample: true })
  .toFile(path.join(output, 'mr-kinoow-logo.webp'));

const markPng = await sharp(source).extract(markCrop)
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9, palette: false })
  .toBuffer();
await sharp(markPng)
  .webp({ quality: 92, alphaQuality: 100 })
  .toFile(path.join(output, 'mr-kinoow-mark.webp'));

for (const size of [16, 32, 48]) {
  await sharp(markPng)
    .resize(size, size, { fit: 'contain', background: { r: 7, g: 20, b: 14, alpha: 1 } })
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(faviconOutput, `favicon-${size}x${size}.png`));
}

await sharp(markPng)
  .resize(180, 180, { fit: 'contain', background: { r: 7, g: 20, b: 14, alpha: 1 } })
  .png({ compressionLevel: 9, palette: false })
  .toFile(path.join(faviconOutput, 'apple-touch-icon.png'));

const ogLogo = await sharp(source).resize({ width: 1000, height: 600, fit: 'contain', background: '#07140e' }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07140e' } })
  .composite([{ input: ogLogo, left: 100, top: 15 }])
  .png({ compressionLevel: 9, palette: false })
  .toFile(path.join(output, 'mr-kinoow-social-preview.png'));
