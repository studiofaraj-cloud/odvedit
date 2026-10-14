// Checks the generated site. Usage: npm run check   (exit code 1 if anything is wrong)
//
//   1. HTML validity (html-validate, rules in .htmlvalidate.json)
//   2. Every local link, image, script and anchor points at something that exists
//   3. SEO basics on indexable pages: one H1, title and description length, canonical, reciprocal
//      hreflang, image alt and size, no inline styles, no meta keywords
//   4. Structured data parses and products have name, image and price
//   5. Text: four languages, brand name, balanced HTML, nothing left untranslated
//   6. Every key the browser looks up (data-i18n on browser-translated pages, t('…') in scripts)
//      exists in all four languages of public/js/translations.js
//   7. sitemap.xml lists every indexable page, and only pages that exist

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FileSystemConfigLoader, HtmlValidate } from 'html-validate';
import { checkTranslations } from './lib/text-checks.mjs';
import { LANGS } from './lib/content.mjs';
import { loadSite } from './lib/pages.mjs';
import { absolute, pagePath, SITE } from './lib/seo.mjs';
import { loadTranslations, RUNTIME_PATH } from './lib/translations-file.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC = join(ROOT, 'public');
const verbose = process.argv.includes('--verbose');

const problems = [];
const warnings = [];
const error = (where, message) => problems.push(`${where}: ${message}`);
const warn = (where, message) => warnings.push(`${where}: ${message}`);

const { pages, text } = await loadSite();

// ---------- Which files ----------

// Generated pages, plus the hand-written checkout (its header is generated)
const files = [];
for (const page of pages) {
    for (const lang of page.langs) {
        const path = pagePath(page.slug, lang);
        files.push({ page, lang, path, file: join(PUBLIC, path.endsWith('/') ? `${path}index.html` : path) });
    }
}
// The checkout keeps its hand-written markup (its header, import map and ?v= come from the build)
files.push({ page: { slug: 'checkout.html', client: true }, lang: 'it', path: '/checkout.html', file: join(PUBLIC, 'checkout.html') });

// Pages still hand-written: listed so nothing is forgotten, not checked
const ADMIN = /^(dashboard|login)/;
const covered = new Set(files.map(f => f.file));
const legacy = readdirSync(PUBLIC).filter(name => name.endsWith('.html') && !ADMIN.test(name) && !covered.has(join(PUBLIC, name)));

const html = new Map(files.map(f => [f.file, readFileSync(f.file, 'utf8')]));
const where = (f) => relative(PUBLIC, f.file).split(sep).join('/');

// ---------- 1. HTML validity ----------

const validator = new HtmlValidate(new FileSystemConfigLoader());
for (const f of files) {
    const report = await validator.validateString(html.get(f.file), f.file);
    for (const result of report.results) {
        for (const m of result.messages) error(`${where(f)}:${m.line}`, `${m.message} [${m.ruleId}]`);
    }
}

// ---------- 2. Links ----------

const ids = (source) => new Set(Array.from(source.matchAll(/\sid="([^"]+)"/g), m => m[1]));
const idCache = new Map();
const idsOf = (file) => {
    if (!idCache.has(file)) idCache.set(file, ids(html.get(file) ?? readFileSync(file, 'utf8')));
    return idCache.get(file);
};

// Local target of a link, or null for links that leave the site
function localTarget(value, fromFile) {
    let url = value.trim();
    if (!url || /^(mailto:|tel:|data:|javascript:|#$)/i.test(url)) return null;
    if (url.startsWith(SITE)) url = url.slice(SITE.length) || '/';
    else if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url)) return null;
    const [pathAndQuery, hash = ''] = url.split('#');
    const path = decodeURIComponent(pathAndQuery.split('?')[0]);
    let file = path === '' ? fromFile : path.startsWith('/') ? join(PUBLIC, path) : resolve(dirname(fromFile), path);
    if (path.endsWith('/')) file = join(file, 'index.html');
    return { file, hash };
}

const URL_ATTRS = /\s(href|src|poster|data-src|content)="([^"]*)"/g;
const SRCSET_ATTRS = /\s(srcset|data-srcset|imagesrcset)="([^"]*)"/g;
for (const f of files) {
    // Script bodies (JSON-LD, inline code) are not links; the tags keep their src
    const source = html.get(f.file).replace(/(<script\b[^>]*>)[\s\S]*?(<\/script>)/g, '$1$2');
    const urls = [];
    for (const [, attr, value] of source.matchAll(URL_ATTRS)) {
        if (attr === 'content' && !value.startsWith(SITE)) continue;
        urls.push(value);
    }
    for (const [, , value] of source.matchAll(SRCSET_ATTRS)) urls.push(...value.split(',').map(part => part.trim().split(/\s+/)[0]).filter(Boolean));
    for (const value of new Set(urls)) {
        const target = localTarget(value.replace(/&amp;/g, '&'), f.file);
        if (!target) continue;
        if (!existsSync(target.file)) {
            error(where(f), `broken link ${value}`);
        } else if (target.hash && target.file.endsWith('.html') && !idsOf(target.file).has(target.hash)) {
            error(where(f), `no #${target.hash} in ${relative(PUBLIC, target.file).split(sep).join('/')} (${value})`);
        }
    }
}

// ---------- 3. SEO ----------

const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const f of files) {
    const source = html.get(f.file);
    const at = where(f);
    if (/<style[\s>]/.test(source)) error(at, '<style> block (styles belong in css/)');
    if (/<meta name="keywords"/.test(source)) error(at, 'meta keywords');

    const lang = (source.match(/<html lang="([^"]+)"/) || [])[1];
    if (lang !== f.lang) error(at, `<html lang="${lang}">, expected ${f.lang}`);

    for (const img of source.match(/<img\b[^>]*>/g) || []) {
        if (attr(img, 'alt') === undefined) error(at, `image without alt: ${img.slice(0, 90)}`);
        if (!attr(img, 'width') || !attr(img, 'height')) error(at, `image without width/height: ${img.slice(0, 90)}`);
    }

    const indexable = !f.page.client && !/<meta name="robots" content="[^"]*noindex/.test(source);
    if (!indexable) continue;

    const h1 = (source.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) error(at, `${h1} <h1> (expected 1)`);

    const title = decode((source.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
    if (!title) error(at, 'no <title>');
    else if (title.length > 65) error(at, `title ${title.length} characters (max 65): ${title}`);
    else if (title.length > 60) warn(at, `title ${title.length} characters (aim for 60): ${title}`);

    const description = decode((source.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    if (description.length < 50 || description.length > 170) error(at, `description ${description.length} characters (50–170)`);
    else if (description.length < 110 || description.length > 160) warn(at, `description ${description.length} characters (aim for 110–160)`);

    const self = absolute(f.path);
    const canonical = (source.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (canonical !== self) error(at, `canonical ${canonical}, expected ${self}`);

    if (f.page.langs.length > 1) {
        const alternates = new Map(Array.from(source.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g), m => [m[1], m[2]]));
        for (const other of [...f.page.langs, 'x-default']) if (!alternates.has(other)) error(at, `no hreflang ${other}`);
        if (alternates.get(f.lang) !== self) error(at, `hreflang ${f.lang} is ${alternates.get(f.lang)}, expected itself`);
        for (const [code, href] of alternates) {
            const target = localTarget(href, f.file);
            if (!target || !existsSync(target.file)) continue;
            const back = readFileSync(target.file, 'utf8');
            if (code !== 'x-default' && !back.includes(`hreflang="${f.lang}" href="${self}"`)) error(at, `hreflang ${code} -> ${href} does not link back`);
        }
    }
}

// ---------- 4. Structured data ----------

function* nodes(value) {
    if (Array.isArray(value)) { for (const item of value) yield* nodes(item); return; }
    if (!value || typeof value !== 'object') return;
    yield value;
    for (const child of Object.values(value)) yield* nodes(child);
}
for (const f of files) {
    for (const [, json] of html.get(f.file).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        let data;
        try { data = JSON.parse(json); } catch (e) { error(where(f), `JSON-LD does not parse: ${e.message}`); continue; }
        for (const node of nodes(data)) {
            if (node['@type'] !== 'Product') continue;
            const name = node.name || '(no name)';
            if (!node.name || !node.image) error(where(f), `Product ${name}: name and image are required`);
            const offers = [].concat(node.offers || []);
            if (!offers.length) error(where(f), `Product ${name}: no offers`);
            for (const offer of offers) {
                if (!(offer.price || offer.lowPrice) || !offer.priceCurrency) error(where(f), `Product ${name}: offer without price or currency`);
            }
        }
    }
}

// ---------- 5. Text ----------

for (const p of checkTranslations(text)) {
    (p.issue.startsWith('not translated') ? warn : error)(`text ${p.key} [${p.lang}]`, `${p.issue}: ${p.value.slice(0, 120)}`);
}

// ---------- 6. Keys the browser looks up ----------

const runtime = loadTranslations(RUNTIME_PATH);
const ADMIN_JS = /^(dashboard|admin|audit|rbac|auth|rate-limit|email-service|pr-strategy|config-loader)/;
const keys = new Map();
const need = (key, from) => { if (!keys.has(key)) keys.set(key, from); };
// translations.js is the dictionary itself, animations.js a minified bundle (src/js/animations.js has no text)
const GENERATED_JS = new Set(['translations.js', 'animations.js']);
for (const name of readdirSync(join(PUBLIC, 'js')).filter(n => n.endsWith('.js') && !ADMIN_JS.test(n) && !GENERATED_JS.has(n))) {
    const source = readFileSync(join(PUBLIC, 'js', name), 'utf8');
    for (const [, key] of source.matchAll(/\b(?:t|qaT|translate)\(\s*['"]([A-Za-z][\w.-]*)['"]/g)) need(key, `js/${name}`);
    for (const [, key] of source.matchAll(/data-i18n(?:-placeholder|-aria-label)?="([^"$]+)"/g)) need(key, `js/${name}`);
}
for (const f of files.filter(f => f.page.client)) {
    for (const [, key] of html.get(f.file).matchAll(/data-i18n(?:-placeholder|-aria-label|-title)?="([^"]+)"/g)) need(key, where(f));
}
for (const [key, from] of keys) {
    for (const lang of LANGS) if (typeof runtime[lang]?.[key] !== 'string') error(`js/translations.js [${lang}]`, `no "${key}" (used in ${from})`);
}

// ---------- 7. Sitemap ----------

// Every indexable page is listed, and every address listed (alternates too) is a page that exists
const sitemap = readFileSync(join(PUBLIC, 'sitemap.xml'), 'utf8');
const listed = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]));
for (const f of files) {
    const indexable = !f.page.client && !/<meta name="robots" content="[^"]*noindex/.test(html.get(f.file));
    if (indexable && !listed.has(absolute(f.path))) error('sitemap.xml', `missing ${absolute(f.path)}`);
}
for (const href of new Set([...listed, ...Array.from(sitemap.matchAll(/hreflang="[^"]+" href="([^"]+)"/g), m => m[1])])) {
    const target = localTarget(href, join(PUBLIC, 'sitemap.xml'));
    if (!target || !existsSync(target.file)) error('sitemap.xml', `no page at ${href}`);
}

// ---------- Report ----------

const print = (title, list) => {
    if (!list.length) return;
    console.log(`\n${title} (${list.length})`);
    for (const line of verbose ? list : list.slice(0, 60)) console.log(`  ${line}`);
    if (!verbose && list.length > 60) console.log(`  … ${list.length - 60} more (--verbose)`);
};
print('Warnings', warnings);
print('Errors', problems);
if (legacy.length) console.log(`\nNot generated yet (not checked): ${legacy.join(', ')}`);
console.log(`\n${files.length} pages checked: ${problems.length} errors, ${warnings.length} warnings`);
process.exit(problems.length ? 1 : 0);
