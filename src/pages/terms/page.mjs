// Terms of sale: /termini-e-condizioniodv.html, Italian only (the other languages link here).
// DRAFT TO CHECK: the November 2025 text (commit a3e894f) brought up to date; see the template's note.
// Shipping rates come from public/js/shipping.js, the checkout's own source.
import { heroBreadcrumb, pageHero } from '../../../scripts/lib/page-hero.mjs';
import { webPage } from '../../../scripts/lib/seo.mjs';
import { EUROPE_COUNTRIES, EUROPE_RATE, INTERNATIONAL_RATE, ITALY_FREE_SHIPPING_FROM, ITALY_RATE } from '../../../public/js/shipping.js';

const SLUG = 'termini-e-condizioniodv.html';
const TITLE = 'Termini e condizioni di vendita';
// Countries of the "Europe" rate outside the European Union, named in the list after the table
const EU = new Set(['AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK']);

export default {
    slug: SLUG,
    langs: ['it'],
    bodyClass: 'legal-page',

    meta: () => ({
        title: 'Termini e condizioni di vendita | l\'Olio di Valeria',
        description: 'Condizioni di vendita di oliodivaleria.it: prezzi, pagamento con carta o bonifico, spedizioni in Italia e all\'estero, recesso entro 14 giorni e garanzia.'
    }),

    vars(ctx) {
        const { money } = ctx;
        const names = new Intl.DisplayNames(['it'], { type: 'region' });
        const outsideEu = EUROPE_COUNTRIES.filter(code => !EU.has(code)).map(code => names.of(code)).sort((a, b) => a.localeCompare(b, 'it'));
        return {
            hero: pageHero(ctx, {
                crumbs: [{ name: TITLE, slug: SLUG }],
                title: TITLE,
                lead: 'Le condizioni che regolano gli acquisti su oliodivaleria.it.'
            }),
            italy: money(ITALY_RATE),
            free: money(ITALY_FREE_SHIPPING_FROM, { round: true }),
            europe: money(EUROPE_RATE),
            world: money(INTERNATIONAL_RATE),
            europeExtra: new Intl.ListFormat('it', { type: 'conjunction' }).format(outsideEu)
        };
    },

    jsonld(ctx, meta) {
        return [
            webPage({ url: ctx.url(SLUG), name: meta.title, description: meta.description, lang: 'it' }),
            heroBreadcrumb(ctx, [{ name: TITLE, slug: SLUG }])
        ];
    }
};
