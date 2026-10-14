// The gallery: /galleria.html and its translations. Photos open large in js/gallery.js's dialog;
// without the script every thumbnail is a plain link to the large photo or the video.
import { escapeAttr } from '../../../scripts/lib/template.mjs';
import { image, imageInfo } from '../../../scripts/lib/images.mjs';
import { heroBreadcrumb, pageHero, preloadHero } from '../../../scripts/lib/page-hero.mjs';
import { absolute, webPage } from '../../../scripts/lib/seo.mjs';

const SLUG = 'galleria.html';
const HERO = 'photos/bottles-grove';
const CATEGORIES = ['bottles', 'shops', 'production', 'events', 'fields', 'video'];

// photo: images.json key under gallery/ (its caption is gallery.items.<photo>)
// video: the file, its poster (gallery/<poster>) and its caption key
const ITEMS = [
    { photo: 'bottle-1', cat: 'bottles' },
    { photo: 'bottle-15', cat: 'bottles' },
    { photo: 'bottle-2', cat: 'bottles' },
    { photo: 'retail-3', cat: 'shops' },
    { photo: 'retail-2', cat: 'shops' },
    { photo: 'retail-1', cat: 'shops' },
    { photo: 'field-14', cat: 'production' },
    { photo: 'production-1', cat: 'production' },
    { photo: 'event-15', cat: 'events' },
    { photo: 'event-10', cat: 'events' },
    { photo: 'event-12', cat: 'events' },
    { photo: 'field-8', cat: 'fields' },
    { photo: 'field-3', cat: 'fields' },
    { photo: 'dalalto', cat: 'fields' },
    { video: '/assets/production-video-1.mp4', poster: 'video-1', caption: 'video-mill' },
    { video: '/assets/production-video-2.mp4', poster: 'video-2', caption: 'video-new-oil' },
    { video: '/assets/production-video-3.mp4', poster: 'production-4', caption: 'video-grove-work' },
    { video: '/assets/event-video-1.mp4', poster: 'event-1', caption: 'video-fair' },
    { video: '/assets/field-video-1.mp4', poster: 'field-2', caption: 'video-trees' },
    { video: '/assets/field-video-2.mp4', poster: 'production-1', caption: 'video-pressing' }
].map(item => item.video ? { ...item, cat: 'video' } : { ...item, caption: item.photo });

const largest = (name) => imageInfo(name).files.at(-1).src;

export default {
    slug: SLUG,
    nav: 'galleria',
    bodyClass: 'gallery-page',
    css: ['css/gallery.css'],
    scripts: [{ src: 'js/gallery.js', defer: true }],

    preload: () => preloadHero(HERO),

    meta: ({ t }) => ({ title: t('gallery.meta.title'), description: t('gallery.meta.description'), image: '/assets/bottle-15.jpg' }),

    vars(ctx) {
        const { t } = ctx;
        const count = (cat) => cat === 'all' ? ITEMS.length : ITEMS.filter(i => i.cat === cat).length;
        const filters = ['all', ...CATEGORIES].map(cat =>
            `                    <button type="button" data-filter="${cat}" aria-pressed="${cat === 'all'}">${t(`gallery.cats.${cat}`)} <small>${count(cat)}</small></button>`).join('\n');

        const items = ITEMS.map((item, index) => {
            const caption = t(`gallery.items.${item.caption}`);
            const thumb = image(`gallery/${item.photo || item.poster}`, { alt: caption, sizes: '(min-width: 1040px) 280px, (min-width: 640px) 30vw, 46vw' });
            const href = item.video || largest(`gallery/${item.photo}`);
            return `                    <li class="gl-item" data-cat="${item.cat}">
                        <a class="gl-item__link" href="${href}" data-index="${index}"${item.video ? ' data-video' : ''}>
                            ${thumb}${item.video ? '<span class="gl-item__play" aria-hidden="true"><i class="fas fa-play"></i></span>' : ''}
                        </a>
                        <p class="gl-item__caption">${caption}</p>
                    </li>`;
        }).join('\n');

        return {
            hero: pageHero(ctx, {
                photo: HERO,
                crumbs: [{ name: t('header.galleria'), slug: SLUG }],
                title: t('gallery.title'),
                lead: t('gallery.lead')
            }),
            filters,
            items,
            counter: escapeAttr(t('gallery.dialog.counter'))
        };
    },

    jsonld(ctx, meta) {
        const { lang, t, url } = ctx;
        return [
            {
                ...webPage({ type: 'ImageGallery', url: url(SLUG), name: meta.title, description: meta.description, lang, image: '/assets/bottle-15.jpg' }),
                associatedMedia: ITEMS.filter(i => i.photo).map(item => ({
                    '@type': 'ImageObject',
                    contentUrl: absolute(largest(`gallery/${item.photo}`)),
                    thumbnailUrl: absolute(imageInfo(`gallery/${item.photo}`).files[0].src),
                    caption: t(`gallery.items.${item.caption}`)
                }))
            },
            heroBreadcrumb(ctx, [{ name: t('header.galleria'), slug: SLUG }])
        ];
    }
};
