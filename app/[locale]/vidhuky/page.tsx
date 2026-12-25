import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceShell, { CODE_WORD, CtaText, serviceMetadata } from '../components/ServiceShell';
import { LOCALES, isLocale, type Locale } from '../../../lib/articles';
import { testimonialsFor } from '../../../lib/testimonials';
import { Stats } from '../components/blocks';
import VideoReviews from '../components/VideoReviews';

const SLUG = 'vidhuky';


const content = {
  uk: {
    metaTitle: 'Відгуки клієнтів — гіпнотерапія Михайла Коломийцева | kolomoitsev.com',
    metaDescription: 'Реальні відеовідгуки клієнтів гіпнотерапевта Михайла Коломийцева. Результати після гіпнозу: страхи, тривога, куріння, прокрастинація.',
    breadcrumb: 'Відгуки', kicker: 'Реальні результати', h1: 'Що кажуть клієнти',
    lead: '11 відео-відгуків від реальних людей — без монтажу і сценарію',
    stats: [{ value: '100+', label: 'клієнтів' }, { value: '12', label: 'країн' }, { value: '30', label: 'хв безкоштовно' }],
    review: 'Відгук', client: 'Відгук клієнта', reviewBody: 'Відео-відгук про результати гіпнотерапії', business: 'Гіпнотерапія Михайла Коломийцева',
    ctaTitle: 'Хочете такий самий результат?', ctaBefore: 'Напишіть кодове слово', ctaAfter: '— і я безкоштовно проконсультую вас',
    note: 'Certified Master Hypnotherapist · Михайло Коломийцев · kolomoitsev.com',
  },
  ru: {
    metaTitle: 'Отзывы клиентов — гипнотерапия Михаила Коломойцева | kolomoitsev.com',
    metaDescription: 'Реальные видеоотзывы клиентов гипнотерапевта Михаила Коломойцева. Результаты после гипноза: страхи, тревога, курение, прокрастинация.',
    breadcrumb: 'Отзывы', kicker: 'Реальные результаты', h1: 'Что говорят клиенты',
    lead: '11 видеоотзывов от реальных людей — без монтажа и сценария',
    stats: [{ value: '100+', label: 'клиентов' }, { value: '12', label: 'стран' }, { value: '30', label: 'мин бесплатно' }],
    review: 'Отзыв', client: 'Отзыв клиента', reviewBody: 'Видеоотзыв о результатах гипнотерапии', business: 'Гипнотерапия Михаила Коломойцева',
    ctaTitle: 'Хотите такой же результат?', ctaBefore: 'Напишите кодовое слово', ctaAfter: '— и я бесплатно проконсультирую вас',
    note: 'Certified Master Hypnotherapist · Михаил Коломойцев · kolomoitsev.com',
  },
  en: {
    metaTitle: 'Client Reviews — Hypnotherapy by Mykhailo Kolomoitsev | kolomoitsev.com',
    metaDescription: 'Real video testimonials from clients of hypnotherapist Mykhailo Kolomoitsev. Results after hypnosis: fears, anxiety, smoking, procrastination.',
    breadcrumb: 'Reviews', kicker: 'Real results', h1: 'What clients say',
    lead: '11 video testimonials from real people, unedited and unscripted',
    stats: [{ value: '100+', label: 'clients' }, { value: '12', label: 'countries' }, { value: '30', label: 'min free' }],
    review: 'Review', client: 'Client review', reviewBody: 'Video testimonial about hypnotherapy results', business: 'Hypnotherapy by Mykhailo Kolomoitsev',
    ctaTitle: 'Want the same result?', ctaBefore: 'Message me the code word', ctaAfter: 'and I will give you a free consultation',
    note: 'Certified Master Hypnotherapist · Mykhailo Kolomoitsev · kolomoitsev.com',
  },
} satisfies Record<Locale, unknown>;

export function generateStaticParams() { return LOCALES.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return serviceMetadata(locale, SLUG, content[locale].metaTitle, content[locale].metaDescription);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = content[locale];
  const videos = testimonialsFor(locale);


  return (
    <ServiceShell
      locale={locale} slug={SLUG} breadcrumb={t.breadcrumb} serviceDescription={t.metaDescription} wide
      cta={{ title: t.ctaTitle, text: <CtaText before={t.ctaBefore} locale={locale} after={t.ctaAfter} />, button: CODE_WORD[locale].button, note: t.note }}
      hero={<div className="mb-10 text-center"><p className="text-xs font-semibold uppercase tracking-widest text-accent">{t.kicker}</p><h1 className="rise-solid mt-3 mb-4 text-3xl font-extrabold sm:text-5xl">{t.h1}</h1><p className="mx-auto max-w-xl text-lg text-(--neu-text-muted)">{t.lead}</p></div>}
    >
      <Stats items={t.stats} />
      <VideoReviews videos={videos} priority />
    </ServiceShell>
  );
}
