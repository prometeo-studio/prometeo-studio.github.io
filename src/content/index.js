import en from './en.js';
import es from './es.js';

export const languages = { en, es };

export const EMAIL = 'prometeostudio@proton.me';

/** The two addresses of every page: English at the root, Spanish under es/. */
export const bothLanguages = () => [
  { params: { lang: undefined }, props: { t: en } },
  { params: { lang: 'es' }, props: { t: es } },
];
