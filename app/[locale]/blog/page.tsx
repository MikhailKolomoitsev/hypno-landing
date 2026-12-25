import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARTICLES, BASE_URL, LOCALES, isLocale, type Locale } from '../../../lib/articles';
import { setRequestLocale } from 'next-intl/server';
import PageShell, { PageTitle } from '../components/PageShell';
import { Tile } from '../components/blocks';
import JsonLd from '../../components/JsonLd';

const T: Record<Locale, { title: string; description: string; h1a: string; h1b: string; lead: string; home: string; book: string; crumb: string }> = {
  uk: {
    title: 'Статті про гіпноз і підсвідомість | kolomoitsev.com',
    description: 'Статті сертифікованого фахівця: гіпноз від болю, депресії, тривоги, залежностей, психосоматика та практичні вправи.',
    h1a: 'Статті', h1b: 'про гіпноз і підсвідомість',
    lead: 'Без магії й обіцянок: як працює гіпноз, що показують дослідження і чого реально очікувати від сесій.',
    home: 'Головна', book: 'Записатися', crumb: 'Статті',
  },
  ru: {
    title: 'Статьи о гипнозе и подсознании | kolomoitsev.com',
    description: 'Статьи сертифицированного специалиста: гипноз от боли, депрессии, тревоги, зависимостей, психосоматика и практические упражнения.',
    h1a: 'Статьи', h1b: 'о гипнозе и подсознании',
    lead: 'Без магии и обещаний: как работает гипноз, что показывают исследования и чего реально ожидать от сессий.',
    home: 'Главная', book: 'Записаться', crumb: 'Статьи',
  },
  en: {
    title: 'Articles on Hypnosis and the Subconscious | kolomoitsev.com',
    description: 'Articles by a certified practitioner: hypnosis for pain, depression, anxiety, addictions, psychosomatic symptoms and practical exercises.',
    h1a: 'Articles', h1b: 'on hypnosis and the subconscious',
    lead: 'No magic, no promises: how hypnosis works, what research shows and what to realistically expect from sessions.',
    home: 'Home', book: 'Book a session', crumb: 'Articles',
  },
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = T[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `${BASE_URL}/${locale}/blog`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, `${BASE_URL}/${l}/blog`])), 'x-default': `${BASE_URL}/uk/blog` },
      types: { 'application/rss+xml': `${BASE_URL}/${locale}/feed.xml` },
    },
  };
}

export default async function BlogIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = T[locale];
  const articles = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t.title.replace(/\s*\|\s*kolomoitsev\.com$/, ''),
      description: t.description,
      url: `${BASE_URL}/${locale}/blog`,
      inLanguage: locale,
      hasPart: articles.map((a) => ({ '@type': 'Article', headline: a.title[locale], url: `${BASE_URL}/${locale}/${a.slug}`, datePublished: a.published })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: `${BASE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: t.crumb, item: `${BASE_URL}/${locale}/blog` },
      ],
    },
  ];

  return (
    <PageShell locale={locale} crumbs={[{ label: t.home, href: `/${locale}` }, { label: t.crumb }]}>
      <JsonLd data={jsonLd} />
      <PageTitle line1={t.h1a} line2={t.h1b} lead={t.lead} />
      <div className="space-y-4">
        {articles.map((a) => (
          <Link key={a.slug} href={`/${locale}/${a.slug}`} className="block rounded-2xl">
            <Tile className="lift">
              <h2 className="font-semibold">{a.title[locale]}</h2>
              <p className="text-sm text-(--neu-text-muted)">{a.short[locale]}</p>
              <time dateTime={a.published} className="text-xs text-(--neu-text-muted)">{a.published}</time>
            </Tile>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
