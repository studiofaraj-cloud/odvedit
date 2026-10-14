// Addresses and structured data shared by every page.

export const SITE = 'https://oliodivaleria.it';
export const OG_LOCALES = { it: 'it_IT', en: 'en_GB', de: 'de_DE', fr: 'fr_FR' };
export const ORGANIZATION_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

export const absolute = (path) => SITE + path;

// The business as structured data shows it (home, location, contact)
export const BUSINESS = {
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Via Alcide De Gasperi, 4',
        addressLocality: 'San Biagio Platani',
        addressRegion: 'AG',
        postalCode: '92020',
        addressCountry: 'IT'
    },
    geo: { '@type': 'GeoCoordinates', latitude: 37.506771, longitude: 13.525724 },
    telephone: '+39 327 309 8513',
    email: 'info@oliodivaleria.it',
    openingHours: ['Mo-Fr 09:00-18:00', 'Sa 09:00-13:00']
};

// Google Maps: a link to the place, and the embed js/map-consent.js loads only on request
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}&z=13&output=embed`;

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
