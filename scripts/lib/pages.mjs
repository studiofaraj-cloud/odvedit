// Loads the site sources: the page definitions (src/pages/*/page.mjs) and all the text, merged into
// one dictionary per language. Shared by the build and the checks.

import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { flatten, LANGS, mergeText } from './content.mjs';
import { loadTranslations } from './translations-file.mjs';

const root = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));
const load = async (file) => (await import(pathToFileURL(file).href)).default;

export async function loadSite() {
    const pageDirs = readdirSync(root('src/pages'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);

    // Text: src/content/site.mjs + every src/pages/<page>/text.mjs (a key may only be defined once)
    const site = flatten(await load(root('src/content/site.mjs')));
    const pageText = await Promise.all(pageDirs.map(dir => root(`src/pages/${dir}/text.mjs`)).filter(existsSync).map(async file => flatten(await load(file))));
    const text = mergeText(site, ...pageText);

    // The text of the pages not rebuilt from src/pages yet is still in the old dictionary
    const legacy = loadTranslations();
    const dict = Object.fromEntries(LANGS.map(lang => [lang, { ...legacy[lang], ...text[lang] }]));

    // Pages: a page.mjs exports one page or a list (the product pages)
    //   slug      file name in every language (index.html for the home)
    //   langs     languages it is published in (default all four)
    //   client    one Italian file translated in the browser (404, payment results): no address per language
    const pages = [];
    for (const dir of pageDirs) {
        const file = root(`src/pages/${dir}/page.mjs`);
        if (!existsSync(file)) continue;
        for (const page of [].concat(await load(file))) {
            pages.push({ dir, langs: page.client ? ['it'] : LANGS, template: 'template.html', ...page });
        }
    }

    // slug -> languages it has its own address in
    const published = new Map(pages.map(page => [page.slug, new Set(page.client ? [] : page.langs)]));
    return { pages, text, site, legacy, dict, published };
}
