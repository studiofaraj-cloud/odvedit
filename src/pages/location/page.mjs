// "Dove siamo": /dovesiamo.html and its translations.
import { escapeAttr } from '../../../scripts/lib/template.mjs';
import { image } from '../../../scripts/lib/images.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { BUSINESS, MAPS_EMBED, MAPS_LINK, ORGANIZATION_ID, webPage } from '../../../scripts/lib/seo.mjs';

const SLUG = 'dovesiamo.html';
const HERO = 'photos/olive-grove';
const LOCALES = { it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' };
// Road distances from San Biagio Platani, in km; city names in each language
const DISTANCES = [
    [{ it: 'Agrigento', en: 'Agrigento', de: 'Agrigent', fr: 'Agrigente' }, 36.7],
    [{ it: 'Palermo', en: 'Palermo', de: 'Palermo', fr: 'Palerme' }, 114.3],
    [{ it: 'Trapani', en: 'Trapani', de: 'Trapani', fr: 'Trapani' }, 173.8],
    [{ it: 'Catania', en: 'Catania', de: 'Catania', fr: 'Catane' }, 193.2],
    [{ it: 'Messina', en: 'Messina', de: 'Messina', fr: 'Messine' }, 288.7]
];

export default {
    slug: SLUG,
    nav: 'where',
    bodyClass: 'location-page',
    css: ['css/contact.css'],
    scripts: [{ src: 'js/map-consent.js', defer: true }],

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('location.meta.title'), description: t('location.meta.description'), image: '/assets/dalalto.JPG' }),

    vars(ctx) {
        const { lang, t } = ctx;
        const km = (n) => `${new Intl.NumberFormat(LOCALES[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n)} km`;
        const { latitude, longitude } = BUSINESS.geo;
        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('footer.where'), slug: SLUG }],
                title: t('location.title'),
                lead: t('location.lead')
            }),
            gps: `${latitude}, ${longitude}`,
            mapsLink: escapeAttr(MAPS_LINK),
            mapsEmbed: escapeAttr(MAPS_EMBED),
            distances: DISTANCES.map(([city, n]) => `                        <div><dt>${city[lang]}</dt><dd>${km(n)}</dd></div>`).join('\n'),
            mapPhoto: image('photos/valley-aerial', { alt: t('location.map.photoAlt'), sizes: '(min-width: 960px) 45vw, 92vw' })
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        return [
            webPage({ url: url(SLUG), name: meta.title, description: meta.description, lang, image: '/assets/dalalto.JPG' }),
            {
                '@type': 'LocalBusiness',
                '@id': ORGANIZATION_ID,
                name: "l'Olio di Valeria",
                ...BUSINESS,
                hasMap: MAPS_LINK
            },
            heroBreadcrumb(ctx, [{ name: t('footer.where'), slug: SLUG }])
        ];
    }
};
