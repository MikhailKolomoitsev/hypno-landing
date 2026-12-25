import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '../../components/JsonLd';
import { setRequestLocale } from 'next-intl/server';
import { ARTICLE_RELATED, SERVICE_PAGES, JOB_TITLE } from '../../../lib/pages';
import Faq from './Faq';
import PageShell, { ClosingCta, PageTitle } from './PageShell';
import { Block, Cards, CheckList, LinkCards, Note, Steps } from './blocks';
import {
  ARTICLES,
  BASE_URL,
  LOCALES,
  TELEGRAM_URL,
  articleUrl,
  type ArticleMeta,
  type Locale,
  ogImage,
} from '../../../lib/articles';

export type Step = { title: string; text: string; list?: string[] };
export type Card = { title: string; text: string };
export type Faq = { q: string; a: string };

export type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: Card[];
  steps?: Step[];
  /** Highlighted box, e.g. a key takeaway or a warning */
  callout?: string;
  /** Internal links (slug relative to locale) rendered as a card grid */
  links?: { slug: string; label: string; text?: string }[];
};

export type Reference = { label: string; url: string };

export type ArticleContent = {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  titleLine1: string;
  titleLine2: string;
  lead: string;
  sections: Section[];
  faq?: Faq[];
  /** Medical/YMYL disclaimer shown before the CTA */
  disclaimer?: string;
  references?: Reference[];
  source?: { text: string; url: string; label: string };
  cta: { title: string; text: string; button: string };
};

const UI: Record<Locale, {
  home: string; book: string; faq: string; references: string; readAlso: string;
  published: string; author: string; jobTitle: string; disclaimerTitle: string; allArticles: string;
}> = {
  uk: {
    home: 'Головна', book: 'Записатися', faq: 'Часті запитання', references: 'Джерела',
    readAlso: 'Читайте також', published: 'Опубліковано', author: 'Михайло Коломийцев',
    jobTitle: JOB_TITLE.uk, disclaimerTitle: 'Важливо', allArticles: 'Усі статті',
  },
  ru: {
    home: 'Главная', book: 'Записаться', faq: 'Частые вопросы', references: 'Источники',
    readAlso: 'Читайте также', published: 'Опубликовано', author: 'Михаил Коломойцев',
    jobTitle: JOB_TITLE.ru, disclaimerTitle: 'Важно', allArticles: 'Все статьи',
  },
  en: {
    home: 'Home', book: 'Book a session', faq: 'FAQ', references: 'References',
    readAlso: 'Read also', published: 'Published', author: 'Mykhailo Kolomoitsev',
    jobTitle: JOB_TITLE.en, disclaimerTitle: 'Important', allArticles: 'All articles',
  },
};

const OG_LOCALE: Record<Locale, string> = { uk: 'uk_UA', ru: 'ru_RU', en: 'en_US' };

const formatDate = (iso: string, locale: Locale) =>
  new Date(iso).toLocaleDateString(locale === 'en' ? 'en-GB' : locale === 'uk' ? 'uk-UA' : 'ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

/** Shared metadata builder for article pages. */
export function articleMetadata(locale: Locale, meta: ArticleMeta, t: ArticleContent): Metadata {
  const url = articleUrl(locale, meta.slug);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, articleUrl(l, meta.slug)])), 'x-default': articleUrl('uk', meta.slug) },
    },
    openGraph: {
      type: 'article',
      locale: OG_LOCALE[locale],
      url,
      title: t.metaTitle,
      description: t.metaDescription,
      publishedTime: meta.published,
      modifiedTime: meta.modified,
      authors: [`${BASE_URL}/${locale}`],
      images: [ogImage(meta.title[locale], locale)],
    },
  };
}

export default function ArticleLayout({ locale, meta, t }: { locale: Locale; meta: ArticleMeta; t: ArticleContent }) {
  setRequestLocale(locale);
  const ui = UI[locale];
  const url = articleUrl(locale, meta.slug);
  const related = (ARTICLE_RELATED[meta.slug] ?? []).map((slug) => ARTICLES.find((a) => a.slug === slug)!);

  const author = {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: ui.author,
    url: `${BASE_URL}/${locale}`,
    jobTitle: ui.jobTitle,
    sameAs: [TELEGRAM_URL],
  };

  const jsonLd: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.title[locale],
      description: t.metaDescription,
      inLanguage: locale,
      datePublished: meta.published,
      dateModified: meta.modified,
      author,
      publisher: author,
      mainEntityOfPage: url,
      image: `${BASE_URL}/og-image.jpg`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.home, item: `${BASE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: ui.allArticles, item: `${BASE_URL}/${locale}/blog` },
        { '@type': 'ListItem', position: 3, name: t.breadcrumb, item: url },
      ],
    },
  ];
  if (t.faq?.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return (
    <PageShell locale={locale} crumbs={[{ label: ui.home, href: `/${locale}` }, { label: ui.allArticles, href: `/${locale}/blog` }, { label: t.breadcrumb }]}>
      <JsonLd data={jsonLd} />
      <PageTitle line1={t.titleLine1} line2={t.titleLine2} />
      <p className="mb-6 text-xs text-(--neu-text-muted)">
        {ui.published}: <time dateTime={meta.published}>{formatDate(meta.published, locale)}</time> · <Link href={`/${locale}`} rel="author" className="hover:underline">{ui.author}</Link>
      </p>
      <p className="mb-10 text-lg leading-relaxed">{t.lead}</p>

      <article className="space-y-12 leading-relaxed">
        {t.sections.map((s) => (
          <Block key={s.heading} title={s.heading}>
            {s.paragraphs?.map((p) => <p key={p} className="mb-4">{p}</p>)}
            {s.bullets && <CheckList tone="next" items={s.bullets} />}
            {s.cards && <Cards columns={1} items={s.cards} />}
            {s.steps && <Steps items={s.steps} />}
            {s.links && <LinkCards items={s.links.map((l) => ({ href: `/${locale}/${l.slug}`, title: l.label, text: l.text }))} />}
            {s.callout && <div className="mt-4"><Note>{s.callout}</Note></div>}
          </Block>
        ))}

        {t.faq?.length ? <Block title={ui.faq}><Faq items={t.faq} /></Block> : null}

        {t.disclaimer && <Note title={ui.disclaimerTitle}>{t.disclaimer}</Note>}

        {t.references?.length ? (
          <Block title={ui.references}>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-(--neu-text-muted)">
              {t.references.map((r) => (
                <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="break-words underline">{r.label}</a></li>
              ))}
            </ol>
          </Block>
        ) : null}

        {t.source && (
          <Note>
            <p className="mb-2">{t.source.text}</p>
            <a href={t.source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent">{t.source.label} →</a>
          </Note>
        )}
      </article>

      <ClosingCta title={t.cta.title} text={t.cta.text} button={t.cta.button} note={`Certified Master Hypnotherapist · ${ui.author}`} />

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 text-xl font-bold">{ui.readAlso}</h2>
          <LinkCards items={related.map((a) => ({ href: `/${locale}/${a.slug}`, title: a.title[locale], text: a.short[locale] }))} />
          <p className="mt-6 flex flex-wrap gap-x-5 text-sm font-semibold">
            {['skilky-seansi-hipnozu', 'hipnoz-protypokazannya', 'vidhuky'].map((slug) => (
              <Link key={slug} href={`/${locale}/${slug}`} className="py-2 hover:underline">{SERVICE_PAGES.find((x) => x.slug === slug)!.title[locale]} →</Link>
            ))}
          </p>
        </section>
      )}
    </PageShell>
  );
}
