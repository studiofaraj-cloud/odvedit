// "Contatti": /contatti.html and its translations. The form is sent by js/contact-form.js.
import { image } from '../../../scripts/lib/images.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { BUSINESS, ORGANIZATION_ID, webPage } from '../../../scripts/lib/seo.mjs';

const SLUG = 'contatti.html';
const HERO = 'photos/family-harvest';

export default {
    slug: SLUG,
    nav: 'contact',
    bodyClass: 'contact-page',
    css: ['css/contact.css'],
    scripts: [{ src: 'js/contact-form.js', module: true }],

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('contact.meta.title'), description: t('contact.meta.description'), image: '/assets/chi-siamo.jpeg' }),

    vars(ctx) {
        const { t } = ctx;
        // What js/contact-form.js says, in the page language
        const messages = {
            sending: t('contact.form.sending'),
            sent: t('contact.form.sent'),
            subscribed: t('contact.newsletter.done'),
            errors: Object.fromEntries(['fix', 'name', 'email', 'phone', 'message', 'send', 'rate'].map(key => [key, t(`contact.form.errors.${key}`)]))
        };
        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('footer.contact'), slug: SLUG }],
                title: t('contact.title'),
                lead: t('contact.lead'),
                focus: 'top'
            }),
            visitPhoto: image('gallery/event-10', { alt: t('gallery.items.event-10'), sizes: '(min-width: 960px) 45vw, 92vw' }),
            messages: JSON.stringify(messages).replace(/</g, '\\u003c')
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        return [
            {
                ...webPage({ type: 'ContactPage', url: url(SLUG), name: meta.title, description: meta.description, lang, image: '/assets/chi-siamo.jpeg' }),
                mainEntity: {
                    '@id': ORGANIZATION_ID,
                    contactPoint: {
                        '@type': 'ContactPoint',
                        contactType: 'customer service',
                        telephone: BUSINESS.telephone,
                        email: BUSINESS.email
                    }
                }
            },
            heroBreadcrumb(ctx, [{ name: t('footer.contact'), slug: SLUG }])
        ];
    }
};
