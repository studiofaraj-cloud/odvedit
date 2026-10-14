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

    // Page heroes (full width) and featured photos
    'photos/bottles-row': ['assets/bottle-2.jpg', [640, 1024, 1600], 70],
    'photos/teste-di-moro': ['assets/bottle-1.jpg', [560, 960, 1400]]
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
