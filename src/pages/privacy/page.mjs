// Cookie and privacy policy: /cookie-e-privacy-policy.html, Italian only (the other languages link here).
// DRAFT TO CHECK: the September 2025 text (commit a3e894f) rewritten to match what the site does today;
// see the template's note. The button "Gestisci le preferenze sui cookie" reopens the banner
// (js/cookie-consent.js, [data-cookie-settings]).
import { heroBreadcrumb, pageHero } from '../../../scripts/lib/page-hero.mjs';
import { webPage } from '../../../scripts/lib/seo.mjs';

const SLUG = 'cookie-e-privacy-policy.html';
const TITLE = 'Cookie e privacy policy';

export default {
    slug: SLUG,
    langs: ['it'],
    bodyClass: 'legal-page',

    meta: () => ({
        title: 'Cookie e privacy policy | l\'Olio di Valeria',
        description: 'Come l\'Olio di Valeria tratta i dati personali di chi visita il sito, scrive o acquista, quali cookie usa e come puoi gestire le tue preferenze.'
    }),

    vars: (ctx) => ({
        hero: pageHero(ctx, {
            crumbs: [{ name: TITLE, slug: SLUG }],
            title: TITLE,
            lead: 'Come trattiamo i tuoi dati personali e quali cookie e strumenti simili usa il sito.'
        })
    }),

    jsonld(ctx, meta) {
        return [
            webPage({ url: ctx.url(SLUG), name: meta.title, description: meta.description, lang: 'it' }),
            heroBreadcrumb(ctx, [{ name: TITLE, slug: SLUG }])
        ];
    }
};
