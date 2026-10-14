// "Qualità": /qualita.html and its translations.
import { image } from '../../../scripts/lib/images.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { webPage } from '../../../scripts/lib/seo.mjs';

const SLUG = 'qualita.html';
const HERO = 'photos/olive-tree';
const LOCALES = { it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' };

export default {
    slug: SLUG,
    nav: 'qualita',
    bodyClass: 'quality-page',
    css: ['css/story.css'],

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('quality.meta.title'), description: t('quality.meta.description'), image: '/assets/f1.jpg' }),

    vars(ctx) {
        const { lang, t } = ctx;
        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('header.qualita'), slug: SLUG }],
                title: t('quality.title'),
                lead: t('quality.lead')
            }),
            // "≤ 0,35%" / "≤ 0.35%" / "≤ 0,35 %": number and percent sign as the language writes them
            acidity: `≤ ${new Intl.NumberFormat(LOCALES[lang], { style: 'percent', minimumFractionDigits: 2 }).format(0.0035)}`,
            insidePhoto: image('photos/still-life', { alt: t('quality.inside.photoAlt'), sizes: '(min-width: 960px) 45vw, 92vw' })
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        return [
            webPage({ url: url(SLUG), name: meta.title, description: meta.description, lang, image: '/assets/f1.jpg' }),
            heroBreadcrumb(ctx, [{ name: t('header.qualita'), slug: SLUG }])
        ];
    }
};
