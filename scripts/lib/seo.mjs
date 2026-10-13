// Addresses and structured data shared by every page.

export const SITE = 'https://oliodivaleria.it';
export const OG_LOCALES = { it: 'it_IT', en: 'en_GB', de: 'de_DE', fr: 'fr_FR' };
export const ORGANIZATION_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

export const absolute = (path) => SITE + path;

// Address of a page in a language: /chisiamo.html, /en/chisiamo.html; index.html is its folder (/, /en/)
export function pagePath(slug, lang) {
    const file = slug === 'index.html' ? '' : slug;
    return lang === 'it' ? `/${file}` : `/${lang}/${file}`;
}

// items: [{ name, path }], the last one is the page itself
export function breadcrumbList(items) {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: absolute(item.path)
        }))
    };
}

export function webPage({ type = 'WebPage', url, name, description, lang, image }) {
    return {
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: lang,
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        ...(image ? { primaryImageOfPage: absolute(image) } : {})
    };
}

// One <script type="application/ld+json"> body; "<" is escaped so the JSON can't close the script
export const jsonLd = (nodes) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
