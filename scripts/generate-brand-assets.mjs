// Builds every brand asset from the single source file "new logo.png" (root).
// The cream background is removed (transparent PNG/WebP); the cream letters inside the fruit are kept.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const source = path.join(root, 'new logo.png');
const brandDir = path.join(root, 'public', 'images', 'brand');
const pub = path.join(root, 'public');
const CREAM = { r: 253, g: 250, b: 241 };
const ORANGE = [251, 100, 0];
await fs.mkdir(brandDir, { recursive: true });

// ---- 1. remove the outer background (flood fill from the border) ----
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const bgLike = p => data[p * 4 + 2] > 120; // blue channel: cream ~240, orange ~0
const outside = new Uint8Array(W * H);
const stack = [];
const push = p => { if (!outside[p] && bgLike(p)) { outside[p] = 1; stack.push(p); } };
for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
while (stack.length) {
  const p = stack.pop(); const x = p % W, y = (p / W) | 0;
  if (x > 0) push(p - 1);
  if (x < W - 1) push(p + 1);
  if (y > 0) push(p - W);
  if (y < H - 1) push(p + W);
}
// dilate by 2px so anti-aliased edge pixels get a soft alpha instead of a cream halo
let region = outside;
for (let n = 0; n < 2; n++) {
  const next = Uint8Array.from(region);
  for (let p = 0; p < W * H; p++) if (region[p]) {
    const x = p % W, y = (p / W) | 0;
    if (x > 0) next[p - 1] = 1;
    if (x < W - 1) next[p + 1] = 1;
    if (y > 0) next[p - W] = 1;
    if (y < H - 1) next[p + W] = 1;
  }
  region = next;
}
const out = Buffer.from(data);
for (let p = 0; p < W * H; p++) {
  if (!region[p]) continue;
  const b = data[p * 4 + 2];
  const a = Math.max(0, Math.min(1, (CREAM.b - b) / (CREAM.b - 10)));
  out[p * 4] = ORANGE[0]; out[p * 4 + 1] = ORANGE[1]; out[p * 4 + 2] = ORANGE[2];
  out[p * 4 + 3] = a < 0.04 ? 0 : Math.round(a * 255);
}
const full = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
const logo = await sharp(full).trim({ threshold: 1 }).toBuffer(); // tight crop on transparency
const meta = await sharp(logo).metadata();
console.log('trimmed logo', meta.width, meta.height);

const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const square = (buf, size, pad, bg = clear) =>
  sharp(buf).resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: clear })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: bg });

// ---- 2. site logos ----
await sharp(logo).resize({ height: 960, withoutEnlargement: true }).webp({ quality: 94, alphaQuality: 100 }).toFile(path.join(brandDir, 'mr-kinoow-logo.webp'));
await sharp(logo).resize({ height: 240, withoutEnlargement: true }).webp({ quality: 94, alphaQuality: 100 }).toFile(path.join(brandDir, 'mr-kinoow-logo-sm.webp'));
await square(logo, 512, 24).webp({ quality: 94, alphaQuality: 100 }).toFile(path.join(brandDir, 'mr-kinoow-mark.webp'));

// ---- 3. favicons (transparent) + ico ----
const pngs = {};
for (const size of [16, 32, 48]) {
  pngs[size] = await square(logo, size, Math.round(size * 0.04)).png({ compressionLevel: 9 }).toBuffer();
  await fs.writeFile(path.join(pub, `favicon-${size}x${size}.png`), pngs[size]);
}
await fs.writeFile(path.join(pub, 'favicon-192x192.png'), await square(logo, 192, 8).png({ compressionLevel: 9 }).toBuffer());
await fs.writeFile(path.join(pub, 'favicon-512x512.png'), await square(logo, 512, 20).png({ compressionLevel: 9 }).toBuffer());
const sizes = [16, 32, 48];
const head = Buffer.alloc(6 + sizes.length * 16); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const o = 6 + i * 16;
  head[o] = s; head[o + 1] = s; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(pngs[s].length, o + 8); head.writeUInt32LE(offset, o + 12); offset += pngs[s].length;
});
await fs.writeFile(path.join(pub, 'favicon.ico'), Buffer.concat([head, ...sizes.map(s => pngs[s])]));
// iOS fills transparency with black, so the touch icon gets the cream brand background
await square(logo, 180, 18, { ...CREAM, alpha: 1 }).flatten({ background: CREAM }).png({ compressionLevel: 9 }).toFile(path.join(pub, 'apple-touch-icon.png'));

// ---- 4. social preview 1200x630: logo sits inside the central square, never cropped or upscaled ----
const og = await sharp(logo).resize({ height: 470, fit: 'inside' }).toBuffer();
const social = sharp({ create: { width: 1200, height: 630, channels: 3, background: CREAM } })
  .composite([{ input: og, gravity: 'centre' }]);
await social.clone().png({ compressionLevel: 9 }).toFile(path.join(brandDir, 'mr-kinoow-social-preview.png'));
await social.clone().jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(path.join(pub, 'og-image.jpg'));
console.log('Brand assets written');
