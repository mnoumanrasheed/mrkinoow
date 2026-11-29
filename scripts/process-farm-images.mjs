import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source = 'C:/Users/mnoum/Downloads/current data/New folder';
const destination = path.join(process.cwd(), 'public', 'images', 'farm');
const files = {
  'WhatsApp Image 2026-11-22 at 3.33.06 PM.jpeg': 'kinnow-on-tree.webp',
  'WhatsApp Image 2026-11-22 at 3.33.07 PM (1).jpeg': 'kinnow-closeup.webp',
  'WhatsApp Image 2026-11-22 at 3.33.08 PM (1).jpeg': 'orchard-sky.webp',
  'WhatsApp Image 2026-11-22 at 3.33.10 PM.jpeg': 'kinnow-texture.webp',
  'WhatsApp Image 2026-11-22 at 3.33.12 PM.jpeg': 'natural-kinnows.webp',
  'WhatsApp Image 2026-11-22 at 3.33.13 PM.jpeg': 'orchard-harvest.webp',
};

await fs.mkdir(destination, { recursive: true });
for (const [input, output] of Object.entries(files)) {
  await sharp(path.join(source, input)).rotate().modulate({ brightness: 0.99, saturation: 0.94 }).sharpen({ sigma: 0.35 }).webp({ quality: 88, smartSubsample: true }).toFile(path.join(destination, output));
}
