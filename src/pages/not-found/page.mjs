// The page Firebase Hosting serves for any address that doesn't exist: /404.html, one file for every
// language, translated in the browser (text in src/content/site.mjs, notFound.*).
export default {
    slug: '404.html',
    client: true,
    titleKey: 'notFound.metaTitle',
    robots: 'noindex',
    bodyClass: 'result-page',
    css: ['css/result.css'],

    meta: ({ t }) => ({ title: t('notFound.metaTitle'), description: t('notFound.lead') })
};
