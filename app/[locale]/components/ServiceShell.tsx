import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import JsonLd from '../../components/JsonLd';
import { setRequestLocale } from 'next-intl/server';
import Faq from './Faq';
import PageShell, { ClosingCta, PageTitle } from './PageShell';
import { Block, LinkCards } from './blocks';
import { ARTICLES, BASE_URL, LOCALES, TELEGRAM_URL, ogImage, type Locale } from '../../../lib/articles';
import { SERVICE_RELATED, JOB_TITLE } from '../../../lib/pages';

export type Faq = { q: string; a: string };
export type Reference = { label: string; url: string };

export const UI: Record<Locale, { home: string; book: string; author: string; jobTitle: string; cert: string; references: string; readAlso: string }> = {
  uk: { home: 'Головна', book: 'Записатися', author: 'Михайло Коломийцев', jobTitle: JOB_TITLE.uk, cert: 'Certified Master Hypnotherapist', references: 'Джерела', readAlso: 'Читайте також' },
  ru: { home: 'Главная', book: 'Записаться', author: 'Михаил Коломойцев', jobTitle: JOB_TITLE.ru, cert: 'Certified Master Hypnotherapist', references: 'Источники', readAlso: 'Читайте также' },
  en: { home: 'Home', book: 'Book a session', author: 'Mykhailo Kolomoitsev', jobTitle: JOB_TITLE.en, cert: 'Certified Master Hypnotherapist', references: 'References', readAlso: 'Read also' },
};

const OG_LOCALE: Record<Locale, string> = { uk: 'uk_UA', ru: 'ru_RU', en: 'en_US' };

export function serviceMetadata(locale: Locale, slug: string, title: string, description: string): Metadata {
  const url = `${BASE_URL}/${locale}/${slug}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, `${BASE_URL}/${l}/${slug}`])), 'x-default': `${BASE_URL}/uk/${slug}` },
    },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      url,
      title,
      description,
      images: [ogImage(title, locale)],
    },
  };
}

type Props = {
  locale: Locale;
  slug: string;
  breadcrumb: string;
  /** Service name for schema.org (defaults to breadcrumb) */
  serviceName?: string;
  serviceDescription: string;
  titleLine1?: string;
  titleLine2?: string;
  lead?: string;
  /** Replaces the default H1 + lead block */
  hero?: ReactNode;
  children: ReactNode;
  faq?: Faq[];
  references?: Reference[];
  cta: { title: string; text: ReactNode; button: string; note?: string };
  wide?: boolean;
  extraJsonLd?: object[];
};

export default function ServiceShell({
  locale, slug, breadcrumb, serviceName, serviceDescription,
  titleLine1, titleLine2, lead, hero, children, faq, references, cta, wide, extraJsonLd = [],
}: Props) {
  setRequestLocale(locale);
  const ui = UI[locale];
  const related = (SERVICE_RELATED[slug] ?? []).map((s) => ARTICLES.find((a) => a.slug === s)).filter((a): a is NonNullable<typeof a> => !!a);
  const url = `${BASE_URL}/${locale}/${slug}`;

  const provider = {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: ui.author,
    jobTitle: ui.jobTitle,
    url: `${BASE_URL}/${locale}`,
    sameAs: [TELEGRAM_URL],
  };

  const jsonLd: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: serviceName ?? breadcrumb,
      description: serviceDescription,
      serviceType: 'Hypnotherapy',
      provider,
      url,
      inLanguage: locale,
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: TELEGRAM_URL, name: 'Online (Zoom / Telegram)' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.home, item: `${BASE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
      ],
    },
    ...extraJsonLd,
  ];
  if (faq?.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }

  return (
    <PageShell locale={locale} wide={wide} crumbs={[{ label: ui.home, href: `/${locale}` }, { label: breadcrumb }]}>
      <JsonLd data={jsonLd} />
      {hero ?? <PageTitle line1={titleLine1} line2={titleLine2} lead={lead} />}
      {children}
      {faq?.length ? <div className="mt-12"><Block title="FAQ"><Faq items={faq} /></Block></div> : null}
      {references?.length ? (
        <div className="mt-12">
          <Block title={ui.references}>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-(--neu-text-muted)">
              {references.map((r) => (
                <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="break-words underline">{r.label}</a></li>
              ))}
            </ol>
          </Block>
        </div>
      ) : null}
      <ClosingCta title={cta.title} text={cta.text} button={cta.button} note={cta.note ?? `${ui.cert} · ${ui.author}`} />
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 text-xl font-bold">{ui.readAlso}</h2>
          <LinkCards items={related.map((a) => ({ href: `/${locale}/${a.slug}`, title: a.title[locale], text: a.short[locale] }))} />
        </section>
      )}
    </PageShell>
  );
}

/** Shared "code word" CTA copy per locale. */
export const CODE_WORD: Record<Locale, { word: string; button: string }> = {
  uk: { word: '«Перезапуск»', button: 'Написати «Перезапуск»' },
  ru: { word: '«Перезапуск»', button: 'Написать «Перезапуск»' },
  en: { word: '"Restart"', button: 'Message "Restart"' },
};

export function CtaText({ before, locale, after }: { before: string; locale: Locale; after: string }) {
  return (
    <>
      {before} <strong>{CODE_WORD[locale].word}</strong> {after}
    </>
  );
}
