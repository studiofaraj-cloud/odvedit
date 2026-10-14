// The dark band at the top of the inner pages (css/site.css .ui-page-hero): photo, breadcrumb, H1,
// lead and optional fact chips. The same breadcrumb goes into the structured data.

import { image, preloadImage } from './images.mjs';
import { breadcrumbList } from './seo.mjs';

const HERO_SIZES = '100vw';

/**
 * @param ctx     the page context (t, path)
 * @param hero    photo (images.json key, optional), crumbs ([{ name, slug }], the last is this page),
 *                title, lead, chips ([{ icon, text }]), focus ('top' | 'bottom': which part of the
 *                photo stays in the band when it is cropped; default the middle)
 */
export function pageHero({ t, path }, { photo, crumbs, title, lead, chips = [], focus }) {
    const trail = [{ name: t('nav.home'), slug: 'index.html' }, ...crumbs];
    const items = trail.map((crumb, i) => i === trail.length - 1
        ? `<li aria-current="page">${crumb.name}</li>`
        : `<li><a href="${path(crumb.slug)}">${crumb.name}</a></li>`);
    const lines = [
        `        <section class="ui-page-hero${photo ? '' : ' ui-page-hero--plain'}${focus ? ` ui-page-hero--${focus}` : ''}" aria-labelledby="page-title">`,
        photo && `            <div class="ui-page-hero__media">${image(photo, { alt: '', sizes: HERO_SIZES, eager: true })}</div>`,
        `            <div class="ui-wrap ui-page-hero__content">`,
        `                <nav class="ui-crumbs" aria-label="${t('nav.breadcrumb')}"><ol>${items.join('')}</ol></nav>`,
        `                <h1 id="page-title">${title}</h1>`,
        lead && `                <p class="ui-page-hero__lead">${lead}</p>`,
        chips.length && `                <ul class="ui-chips">${chips.map(c => `<li><i class="fas fa-${c.icon}" aria-hidden="true"></i> ${c.text}</li>`).join('')}</ul>`,
        `            </div>`,
        `        </section>`
    ];
    return lines.filter(Boolean).join('\n');
}

export const preloadHero = (photo) => preloadImage(photo, HERO_SIZES);

export function heroBreadcrumb({ t, path }, crumbs) {
    return breadcrumbList([{ name: t('nav.home'), slug: 'index.html' }, ...crumbs].map(c => ({ name: c.name, path: path(c.slug) })));
}
