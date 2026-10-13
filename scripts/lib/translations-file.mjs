// Read/write helpers for public/js/translations.js, which is one `"key": "value",` line per entry
// inside `it: {`, `en: {`, `de: {`, `fr: {` blocks.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const TRANSLATIONS_PATH = fileURLToPath(new URL('../../public/js/translations.js', import.meta.url));
export const LANGS = ['it', 'en', 'de', 'fr'];

export function loadTranslations(path = TRANSLATIONS_PATH) {
    const context = { window: {} };
    vm.runInNewContext(readFileSync(path, 'utf8'), context);
    return context.window.siteTranslations;
}

// updates: { it: { key: value }, en: {...} }. Existing keys are replaced in place,
// new keys are appended at the end of their language block.
export function updateTranslationsFile(updates, path = TRANSLATIONS_PATH) {
    const lines = readFileSync(path, 'utf8').split('\n');
    const pending = Object.fromEntries(Object.entries(updates).map(([lang, entries]) => [lang, new Map(Object.entries(entries))]));
    const blockEnd = {};
    let lang = null;

    lines.forEach((line, i) => {
        const block = line.match(/^ {4}(it|en|de|fr): \{\s*$/);
        if (block) {
            lang = block[1];
            return;
        }
        if (lang && /^ {4}\},?\s*$/.test(line)) {
            blockEnd[lang] = i;
            lang = null;
            return;
        }
        const entry = lang && line.match(/^(\s+)"([^"]+)":\s/);
        if (entry && pending[lang] && pending[lang].has(entry[2])) {
            const comma = line.trimEnd().endsWith(',') ? ',' : '';
            lines[i] = `${entry[1]}"${entry[2]}": ${JSON.stringify(pending[lang].get(entry[2]))}${comma}`;
            pending[lang].delete(entry[2]);
        }
    });

    // Insert new keys bottom-up so earlier block indexes stay valid
    for (const lang of [...LANGS].reverse()) {
        const remaining = pending[lang];
        if (!remaining || remaining.size === 0) continue;
        if (blockEnd[lang] === undefined) throw new Error(`No "${lang}: {" block in translations.js`);
        const end = blockEnd[lang];
        if (!lines[end - 1].trimEnd().endsWith(',')) lines[end - 1] = lines[end - 1].trimEnd() + ',';
        const added = [...remaining].map(([key, value]) => `        ${JSON.stringify(key)}: ${JSON.stringify(value)},`);
        lines.splice(end, 0, ...added);
    }

    writeFileSync(path, lines.join('\n'));
}

// Removes keys from every language block
export function removeTranslationKeys(keys, path = TRANSLATIONS_PATH) {
    const drop = new Set(keys);
    const lines = readFileSync(path, 'utf8').split('\n');
    const kept = lines.filter(line => {
        const entry = line.match(/^\s+"([^"]+)":\s/);
        return !(entry && drop.has(entry[1]));
    });
    writeFileSync(path, kept.join('\n'));
    return lines.length - kept.length;
}
