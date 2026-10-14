// <img> tags for the photos resized by `npm run build:images` (src/content/images.json): srcset with
// the widths that really exist, width/height of the original so the page doesn't jump while loading.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { escapeAttr } from './template.mjs';

const manifest = JSON.parse(readFileSync(fileURLToPath(new URL('../../src/content/images.json', import.meta.url)), 'utf8'));

export function imageInfo(name) {
    const info = manifest[name];
    if (!info) throw new Error(`no image "${name}" in src/content/images.json (add it to scripts/build-images.mjs and run npm run build:images)`);
    return info;
}

/**
 * @param name     key in images.json, e.g. "products/marasca"
 * @param options  alt (required, '' for decorative), sizes (the CSS width it is shown at),
 *                 className, eager (above the fold: no lazy loading, high priority)
 */
export function image(name, { alt, sizes = '100vw', className = '', eager = false } = {}) {
    if (typeof alt !== 'string') throw new Error(`image "${name}": alt is required ('' if decorative)`);
    const { width, height, files } = imageInfo(name);
    const fallback = files.find(f => f.width >= 480) || files[files.length - 1];
    const attrs = [
        className && `class="${className}"`,
        `src="${fallback.src}"`,
        files.length > 1 && `srcset="${files.map(f => `${f.src} ${f.width}w`).join(', ')}"`,
        files.length > 1 && `sizes="${sizes}"`,
        `width="${width}"`,
        `height="${height}"`,
        `alt="${escapeAttr(alt)}"`,
        eager ? 'fetchpriority="high"' : 'loading="lazy"',
        'decoding="async"'
    ].filter(Boolean);
    return `<img ${attrs.join(' ')} />`;
}

// <link rel="preload"> for the photo that is the page's largest paint (a page hero)
export function preloadImage(name, sizes = '100vw') {
    const { files } = imageInfo(name);
    const fallback = files.find(f => f.width >= 480) || files[files.length - 1];
    return `    <link rel="preload" as="image" type="image/webp" href="${fallback.src}" imagesrcset="${files.map(f => `${f.src} ${f.width}w`).join(', ')}" imagesizes="${sizes}" />`;
}
