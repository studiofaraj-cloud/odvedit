// "L'azienda agricola": /aziendaagr.html and its translations.
import { image } from '../../../scripts/lib/images.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { ORGANIZATION_ID, webPage } from '../../../scripts/lib/seo.mjs';

const SLUG = 'aziendaagr.html';
const HERO = 'photos/valley-aerial';

export default {
    slug: SLUG,
    nav: 'azienda',
    bodyClass: 'farm-page',

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('farm.meta.title'), description: t('farm.meta.description'), image: '/assets/dalalto.JPG' }),

    vars(ctx) {
        const { lang, t } = ctx;
        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('header.azienda'), slug: SLUG }],
                title: t('farm.title'),
                lead: t('farm.lead')
            }),
            landPhoto: image('photos/olive-grove', { alt: t('farm.land.photoAlt'), sizes: '(min-width: 960px) 45vw, 92vw' }),
            // "10.000+" / "10,000+": thousands separator of the page language
            litres: `${new Intl.NumberFormat({ it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' }[lang]).format(10000)}+`
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        return [
            { ...webPage({ type: 'AboutPage', url: url(SLUG), name: meta.title, description: meta.description, lang, image: '/assets/dalalto.JPG' }), about: { '@id': ORGANIZATION_ID } },
            heroBreadcrumb(ctx, [{ name: t('header.azienda'), slug: SLUG }])
        ];
    }
};
