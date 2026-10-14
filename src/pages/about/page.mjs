// "Chi siamo": /chisiamo.html and its translations.
import { image, imageInfo } from '../../../scripts/lib/images.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { ORGANIZATION_ID, webPage } from '../../../scripts/lib/seo.mjs';

const SLUG = 'chisiamo.html';
const HERO = 'photos/family-harvest';
const FOUNDED = 1987;
const SPLIT_SIZES = '(min-width: 960px) 45vw, 92vw';

export default {
    slug: SLUG,
    nav: 'chisiamo',
    bodyClass: 'about-page',

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('about.meta.title'), description: t('about.meta.description'), image: '/assets/chi-siamo.jpeg' }),

    vars(ctx) {
        const { t } = ctx;
        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('header.chi_siamo'), slug: SLUG }],
                title: t('about.title'),
                lead: t('about.lead'),
                focus: 'top'
            }),
            rootsPhoto: image('photos/valeria-salvatore', { alt: t('about.roots.photoAlt'), sizes: SPLIT_SIZES }),
            missionPhoto: image('photos/bottles-grove', { alt: t('about.mission.photoAlt'), sizes: SPLIT_SIZES }),
            tvPoster: imageInfo('photos/tv').files.find(f => f.width >= 1000).src,
            years: `${new Date().getFullYear() - FOUNDED}+`
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        return [
            { ...webPage({ type: 'AboutPage', url: url(SLUG), name: meta.title, description: meta.description, lang, image: '/assets/chi-siamo.jpeg' }), about: { '@id': ORGANIZATION_ID } },
            heroBreadcrumb(ctx, [{ name: t('header.chi_siamo'), slug: SLUG }])
        ];
    }
};
