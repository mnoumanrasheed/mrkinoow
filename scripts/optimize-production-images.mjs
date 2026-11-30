import sharp from 'sharp';

const files = [
  'public/images/farm/orchard-harvest-premium.png',
  'public/images/farm/kinnow-texture-premium.png',
  'public/images/farm/kinnow-closeup-premium.png',
  'public/images/farm/natural-kinnows-premium.png',
  'public/images/orchard-sunset-premium.png',
  'public/images/editorial/peel-reveal-premium.png',
  'public/images/people/founder.png',
  'public/images/people/co-founder.png',
];

for (const input of files) {
  const output = input.replace(/\.png$/, '.webp');
  await sharp(input).webp({ quality: 90, smartSubsample: true, effort: 5 }).toFile(output);
  const metadata = await sharp(output).metadata();
  console.log(`${output} ${metadata.width}x${metadata.height}`);
}
