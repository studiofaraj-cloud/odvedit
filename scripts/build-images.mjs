// Resized WebP copies of the site's photos. Usage: npm run build:images
//
// Writes public/assets/img/<name>-<width>.webp for every width below (never larger than the
// original) and src/content/images.json, which the page build reads to write srcset, width and
// height. Copies newer than their original are kept, so a rerun only makes what changed.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { PRODUCTS } from '../src/content/products.mjs';

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const MANIFEST = 'src/content/images.json';

// name -> [original in public/, widths, WebP quality (default 80; photos under a dark hero overlay need less)]
const IMAGES = {
    // Product photos: cards (360/720) and the product page (480/960)
    ...Object.fromEntries(PRODUCTS.map(p => [`products/${p.slug}`, [p.image.slice(1), [360, 480, 720, 960]]])),

    // Page heroes (full width, under a dark overlay) and featured photos
    'photos/bottles-row': ['assets/bottle-2.jpg', [640, 1024, 1600], 70],
    'photos/teste-di-moro': ['assets/bottle-1.jpg', [560, 960, 1400]],
    'photos/family-harvest': ['assets/chi-siamo.jpeg', [640, 960, 1200], 72],
    'photos/valeria-salvatore': ['assets/1st-photo.jpg', [560, 1080]],
    'photos/valley-aerial': ['assets/dalalto.JPG', [640, 1024, 1600], 70],
    'photos/olive-tree': ['assets/field-8.jpg', [640, 960, 1200], 72],
    'photos/olive-grove': ['assets/field-3.jpg', [640, 1024, 1600]],
    'photos/bottles-grove': ['assets/bottle-15.jpg', [640, 960, 1200], 72],
    'photos/still-life': ['assets/f1.jpg', [640, 1024, 1600]],
    'photos/tv': ['assets/videochisiamo.png', [640, 1024, 1568]],

    // Gallery: thumbnails (480/960) and the enlarged view (1600)
    ...Object.fromEntries([
        ['bottle-1', 'bottle-1.jpg'], ['bottle-15', 'bottle-15.jpg'], ['bottle-2', 'bottle-2.jpg'],
        ['retail-3', 'retail-3.jpg'], ['retail-2', 'retail-2.jpg'], ['retail-1', 'retail-1.jpg'],
        ['field-14', 'field-14.jpg'], ['production-1', 'production-1.jpg'],
        ['event-15', 'event-15.jpg'], ['event-10', 'event-10.jpg'], ['event-12', 'event-12.jpg'],
        ['field-8', 'field-8.jpg'], ['field-3', 'field-3.jpg'], ['dalalto', 'dalalto.JPG']
    ].map(([name, file]) => [`gallery/${name}`, [`assets/${file}`, [480, 960, 1600]]])),
    // Gallery video posters
    ...Object.fromEntries([
        ['video-1', 'video-1.png'], ['video-2', 'video-2.png'], ['production-4', 'production-4.jpg'],
        ['event-1', 'event-1.jpg'], ['field-2', 'field-2.jpg']
    ].map(([name, file]) => [`gallery/${name}`, [`assets/${file}`, [480, 960]]]))
};

const manifest = {};
for (const [name, [source, widths, quality = 80]] of Object.entries(IMAGES)) {
    const input = root(`public/${source}`);
    const meta = await sharp(input).metadata();
    const sizes = [...new Set(widths.map(w => Math.min(w, meta.width)))].sort((a, b) => a - b);
    manifest[name] = { source: `/${source}`, width: meta.width, height: meta.height, files: [] };
    for (const width of sizes) {
        const file = `assets/img/${name}-${width}.webp`;
        const output = root(`public/${file}`);
        const height = Math.round(width * meta.height / meta.width);
        if (!existsSync(output) || statSync(output).mtimeMs < statSync(input).mtimeMs) {
            mkdirSync(dirname(output), { recursive: true });
            await sharp(input).resize({ width }).webp({ quality }).toFile(output);
        }
        manifest[name].files.push({ src: `/${file}`, width, height });
    }
}

const json = `${JSON.stringify(manifest, null, 2)}\n`;
const previous = existsSync(root(MANIFEST)) ? readFileSync(root(MANIFEST), 'utf8') : '';
if (json !== previous) writeFileSync(root(MANIFEST), json);
console.log(`${Object.keys(manifest).length} images, ${Object.values(manifest).reduce((n, m) => n + m.files.length, 0)} files`);
