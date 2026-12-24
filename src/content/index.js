import en from './en.js';
import es from './es.js';
import guidesEn from './guides/en.js';
import guidesEs from './guides/es.js';

export const languages = { en, es };

export const guides = { en: guidesEn, es: guidesEs };

/** The address of the list of guides, or of one of them, in a language: `guides/…` or `es/guias/…`. */
export const guidePath = (lang, id) => {
  const { base, items } = guides[lang];
  const folder = `${languages[lang].path.slice(1)}${base}/`;
  return id ? `${folder}${items.find((guide) => guide.id === id).slug}/` : folder;
};

export const EMAIL = 'prometeostudio@proton.me';

/** The two addresses of every page: English at the root, Spanish under es/. */
export const bothLanguages = () => [
  { params: { lang: undefined }, props: { t: en } },
  { params: { lang: 'es' }, props: { t: es } },
];
