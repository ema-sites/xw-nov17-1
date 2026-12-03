/**
 * Site languages. English pages live at the site root; other languages under a path prefix
 * (/fa/...). A page can also set its language with the `language` page metadata.
 *
 * The locale decides the html lang/dir (set before the first paint), which header and footer the
 * page uses (/fa/nav, /fa/footer) and the few UI strings that code adds (labels, "Read More").
 * Authored content is translated by authors on the language's own pages.
 */
const LOCALES = {
  en: { dir: 'ltr', prefix: '' },
  fa: {
    dir: 'rtl',
    prefix: '/fa',
    strings: {
      'Read More': 'ادامه مطلب',
      'Read more:': 'ادامه مطلب:',
      Search: 'جستجو',
      Home: 'صفحه اصلی',
      'Main navigation': 'منوی اصلی',
      'Open navigation': 'باز کردن منو',
      'Close navigation': 'بستن منو',
      'City of North Vancouver': 'شهر نورث ونکوور',
      'City of North Vancouver logo': 'نشان شهر نورث ونکوور',
      Carousel: 'نمایش اسلاید',
      'Carousel Slide Controls': 'کنترل اسلایدها',
      'Show Slide': 'نمایش اسلاید',
      of: 'از',
    },
  },
};

let current;

/** @returns {{lang: string, dir: string, prefix: string, strings?: object}} */
export function getLocale() {
  if (current) return current;
  // the local preview serves pages under /content
  const path = window.location.pathname.replace(/^\/content(?=\/)/, '');
  const meta = (document.querySelector('meta[name="language"]')?.content || '').trim().toLowerCase();
  const fromPath = Object.keys(LOCALES)
    .find((lang) => LOCALES[lang].prefix
      && (path === LOCALES[lang].prefix || path.startsWith(`${LOCALES[lang].prefix}/`)));
  const lang = LOCALES[meta] ? meta : (fromPath || 'en');
  current = { lang, ...LOCALES[lang] };
  return current;
}

/** Translates a code-provided UI string; returns it unchanged when there is no translation. */
export function t(text) {
  return getLocale().strings?.[text] || text;
}

/** The language's copy of a site-wide fragment, e.g. /nav -> /fa/nav. */
export function localizedPath(path) {
  return `${getLocale().prefix}${path}`;
}
