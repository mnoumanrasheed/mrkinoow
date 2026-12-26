// Builds public/og-image.jpg (1200x630). The logo sits inside the central 630px square,
// so WhatsApp/Telegram square crops and platform edge trimming do not cut it.
import sharp from 'sharp';
const source = 'public/images/brand/mr-kinoow-social-preview.png';
const { data } = await sharp(source).extract({ left: 4, top: 4, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
const background = { r: data[0], g: data[1], b: data[2] };
const crop = await sharp(source).extract({ left: 200, top: 60, width: 800, height: 530 }).resize({ width: 600 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background } })
  .composite([{ input: crop, gravity: 'centre' }])
  .jpeg({ quality: 90, mozjpeg: true }).toFile('public/og-image.jpg');
console.log('Wrote public/og-image.jpg', background);
