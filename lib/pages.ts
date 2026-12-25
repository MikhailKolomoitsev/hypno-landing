import type { Locale } from './articles';

export type ServicePage = { slug: string; title: Record<Locale, string>; group: 'main' | 'method' };

/** Service / landing pages (non-article). Feeds SiteNav and Footer. */
export const SERVICE_PAGES: ServicePage[] = [
  { slug: 'vidhuky',                group: 'main',   title: { uk: 'Відгуки', ru: 'Отзывы', en: 'Reviews' } },
  { slug: 'hipnoterapevt-onlayn',   group: 'main',   title: { uk: 'Онлайн-сесії', ru: 'Онлайн-сессии', en: 'Online sessions' } },
  { slug: 'hipnoz-protypokazannya', group: 'main',   title: { uk: 'Протипоказання', ru: 'Противопоказания', en: 'Contraindications' } },
  { slug: 'skilky-seansi-hipnozu',  group: 'main',   title: { uk: 'Скільки сеансів', ru: 'Сколько сеансов', en: 'How many sessions' } },
  { slug: 'hipnoz-dlya-schudnennya',           group: 'method', title: { uk: 'Гіпноз для схуднення', ru: 'Гипноз для похудения', en: 'Hypnosis for weight loss' } },
  { slug: 'hipnoz-kynuty-palyty',             group: 'method', title: { uk: 'Гіпноз від куріння', ru: 'Гипноз от курения', en: 'Quit smoking' } },
  { slug: 'rehresyvnyy-hipnoz',               group: 'method', title: { uk: 'Регресивний гіпноз', ru: 'Регрессивный гипноз', en: 'Regression hypnosis' } },
  { slug: 'rozkryttya-tvorchoho-potentsialu', group: 'method', title: { uk: 'Творчий потенціал', ru: 'Творческий потенциал', en: 'Creative potential' } },
];

export const SITE_NAME: Record<Locale, string> = { uk: 'Михайло Коломийцев', ru: 'Михаил Коломойцев', en: 'Mykhailo Kolomoitsev' };

export const STICKY_CTA: Record<Locale, string> = { uk: 'Безкоштовні 30 хвилин', ru: 'Бесплатные 30 минут', en: 'Free 30 minutes' };

export const NAV_UI: Record<Locale, { home: string; pages: string; method: string; articles: string; allArticles: string; book: string; menu: string }> = {
  uk: { home: 'Головна', pages: 'Сторінки', method: 'Про метод', articles: 'Статті', allArticles: 'Усі статті', book: 'Записатися', menu: 'Меню' },
  ru: { home: 'Главная', pages: 'Страницы', method: 'О методе', articles: 'Статьи', allArticles: 'Все статьи', book: 'Записаться', menu: 'Меню' },
  en: { home: 'Home', pages: 'Pages', method: 'The method', articles: 'Articles', allArticles: 'All articles', book: 'Book a session', menu: 'Menu' },
};

/** Service slug -> related article slugs, shown as "read also" on service pages. */
export const SERVICE_RELATED: Record<string, string[]> = {
  'vidhuky':                        ['shcho-take-hipnoterapiya', 'hipnoz-vid-fobiy', 'hipnoz-vid-tryvohy-panichni-ataky'],
  'hipnoterapevt-onlayn':           ['shcho-take-hipnoterapiya', 'hipnoz-vid-tryvohy-panichni-ataky', 'hipnoz-vid-bezsonnya'],
  'hipnoz-protypokazannya':         ['shcho-take-hipnoterapiya', 'hipnoz-pry-depresiyi', 'yak-zlizty-z-antydepresantiv'],
  'skilky-seansi-hipnozu':          ['shcho-take-hipnoterapiya', 'hipnoz-vid-fobiy', 'hipnoz-vid-zalezhnostey'],
  'hipnoz-dlya-schudnennya':        ['hipnoz-psykhosomatyka', 'hipnoz-samootsinka-vpevnenist', 'hipnoz-vid-zalezhnostey'],
  'hipnoz-kynuty-palyty':           ['hipnoz-vid-zalezhnostey', 'hipnoz-vid-tryvohy-panichni-ataky', 'shcho-take-hipnoterapiya'],
  'rehresyvnyy-hipnoz':             ['hipnoz-vid-fobiy', 'hipnoz-psykhosomatyka', 'hipnoz-samootsinka-vpevnenist'],
  'rozkryttya-tvorchoho-potentsialu': ['hipnoz-samootsinka-vpevnenist', 'hipnoz-vid-prokrastynatsiyi', 'yak-pereproshyty-mozok-dlya-hroshey'],
};

/** Article slug -> closest articles, for contextual internal links. */
export const ARTICLE_RELATED: Record<string, string[]> = {
  'hipnoz-vid-fobiy': ['hipnoz-vid-tryvohy-panichni-ataky', 'hipnoz-samootsinka-vpevnenist', 'shcho-take-hipnoterapiya'],
  'hipnoz-vid-prokrastynatsiyi': ['hipnoz-samootsinka-vpevnenist', 'yak-pereproshyty-mozok-dlya-hroshey', 'hipnoz-vid-tryvohy-panichni-ataky'],
  'hipnoz-samootsinka-vpevnenist': ['hipnoz-vid-prokrastynatsiyi', 'hipnoz-vid-fobiy', 'yak-pereproshyty-mozok-dlya-hroshey'],
  'hipnoz-vid-zalezhnostey': ['hipnoz-vid-tryvohy-panichni-ataky', 'hipnoz-pry-depresiyi', 'shcho-take-hipnoterapiya'],
  'shcho-take-hipnoterapiya': ['hipnoz-vid-tryvohy-panichni-ataky', 'hipnoz-vid-fobiy', 'hipnoz-psykhosomatyka'],
  'hipnoz-vid-tryvohy-panichni-ataky': ['hipnoz-vid-fobiy', 'hipnoz-vid-bezsonnya', 'hipnoz-psykhosomatyka'],
  'hipnoz-vid-bezsonnya': ['hipnoz-vid-tryvohy-panichni-ataky', 'hipnoz-pry-depresiyi', 'hipnoz-psykhosomatyka'],
  'hipnoz-psykhosomatyka': ['hipnoz-vid-boliu', 'hipnoz-vid-tryvohy-panichni-ataky', 'hipnoz-vid-bezsonnya'],
  'hipnoz-vid-boliu': ['hipnoz-psykhosomatyka', 'hipnoz-vid-bezsonnya', 'shcho-take-hipnoterapiya'],
  'hipnoz-pry-depresiyi': ['yak-zlizty-z-antydepresantiv', 'hipnoz-vid-bezsonnya', 'hipnoz-vid-tryvohy-panichni-ataky'],
  'yak-zlizty-z-antydepresantiv': ['hipnoz-pry-depresiyi', 'hipnoz-vid-bezsonnya', 'hipnoz-vid-tryvohy-panichni-ataky'],
  'yak-pereproshyty-mozok-dlya-hroshey': ['hipnoz-vid-prokrastynatsiyi', 'hipnoz-samootsinka-vpevnenist', 'shcho-take-hipnoterapiya'],
};
