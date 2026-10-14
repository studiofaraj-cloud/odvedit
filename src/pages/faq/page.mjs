// The FAQ page: /faq.html and its translations. Shipping rates come from public/js/shipping.js,
// the checkout's own source, so the answers can't drift from what the checkout charges.
import { stripTags } from '../../../scripts/lib/template.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { webPage } from '../../../scripts/lib/seo.mjs';
import { EUROPE_RATE, INTERNATIONAL_RATE, ITALY_FREE_SHIPPING_FROM, ITALY_RATE } from '../../../public/js/shipping.js';

const SLUG = 'faq.html';
const HERO = 'photos/still-life';
// The questions of each group, in page order (keys under faqPage.<group> in text.mjs)
const GROUPS = {
    orders: ['shipping', 'delivery', 'payment', 'damaged', 'forgot', 'gift'],
    products: ['shelfLife', 'storage', 'organic'],
    visits: ['contact', 'visit', 'trade']
};

// Every question with its answer, the rates filled in
function questions({ t, money }) {
    const rates = { italy: money(ITALY_RATE), free: money(ITALY_FREE_SHIPPING_FROM, { round: true }), europe: money(EUROPE_RATE), world: money(INTERNATIONAL_RATE) };
    const fill = (text) => text.replace(/\{(\w+)\}/g, (match, name) => rates[name] ?? match);
    return Object.fromEntries(Object.entries(GROUPS).map(([group, keys]) => [group, keys.map(key => ({
        question: t(`faqPage.${group}.${key}.q`),
        answer: fill(t(`faqPage.${group}.${key}.a`))
    }))]));
}

export default {
    slug: SLUG,
    bodyClass: 'faq-page',

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('faqPage.meta.title'), description: t('faqPage.meta.description') }),

    vars(ctx) {
        const { t } = ctx;
        const items = (list) => list.map(({ question, answer }) => `                    <details class="ui-faq__item">
                        <summary>${question}</summary>
                        <p>${answer}</p>
                    </details>`).join('\n');
        const groups = questions(ctx);
        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('faqPage.title'), slug: SLUG }],
                title: t('faqPage.title'),
                lead: t('faqPage.lead')
            }),
            ordersItems: items(groups.orders),
            productsItems: items(groups.products),
            visitsItems: items(groups.visits)
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        const pageUrl = url(SLUG);
        return [
            {
                ...webPage({ type: 'FAQPage', url: pageUrl, name: meta.title, description: meta.description, lang }),
                mainEntity: Object.values(questions(ctx)).flat().map(({ question, answer }) => ({
                    '@type': 'Question',
                    name: stripTags(question),
                    acceptedAnswer: { '@type': 'Answer', text: stripTags(answer) }
                }))
            },
            heroBreadcrumb(ctx, [{ name: t('faqPage.title'), slug: SLUG }])
        ];
    }
};
