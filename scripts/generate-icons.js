// Generates PWA icons from a source image.
// Requires: npm install sharp (dev)

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.join(__dirname, '..');
const outputDir = path.join(root, 'public', 'icons');

const sourceImage = path.join(root, 'public', 'Assets', 'projectImage', 'weblogo.png');

const iconSizes = [
  { size: 16, name: 'icon-16x16.png' },
  { size: 32, name: 'icon-32x32.png' },
  { size: 72, name: 'icon-72x72.png' },
  { size: 96, name: 'icon-96x96.png' },
  { size: 128, name: 'icon-128x128.png' },
  { size: 144, name: 'icon-144x144.png' },
  { size: 150, name: 'icon-150x150.png' },
  { size: 152, name: 'icon-152x152.png' },
  { size: 192, name: 'icon-192x192.png' },
  { size: 310, name: 'icon-310x310.png' },
  { size: 384, name: 'icon-384x384.png' },
  { size: 512, name: 'icon-512x512.png' },
];

async function generateIcons() {
  try {
    if (!fs.existsSync(sourceImage)) {
      console.error(`Source image not found: ${sourceImage}`);
      console.log('Update sourceImage in scripts/generate-icons.js to your logo path.');
      process.exitCode = 1;
      return;
    }

    fs.mkdirSync(outputDir, { recursive: true });
    console.log('Generating PWA icons...');

    for (const icon of iconSizes) {
      await sharp(sourceImage)
        .resize(icon.size, icon.size, {
          fit: 'fill',
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .png()
        .toFile(path.join(outputDir, icon.name));
      console.log(`Generated ${icon.name}`);
    }

    await sharp(sourceImage)
      .resize(180, 180, {
        fit: 'fill',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toFile(path.join(outputDir, 'apple-touch-icon.png'));

    const faviconBuffer = await sharp(sourceImage)
      .resize(32, 32, {
        fit: 'fill',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toBuffer();

    fs.writeFileSync(path.join(outputDir, 'favicon.ico'), faviconBuffer);
    console.log('All icons generated successfully!');
  } catch (error) {
    console.error('Error generating icons:', error);
    process.exitCode = 1;
  }
}

generateIcons();
