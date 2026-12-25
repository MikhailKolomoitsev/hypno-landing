import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import JsonLd from '../components/JsonLd';
import { Badge } from '@/components/ui/neu/badge';
import { Button } from '@/components/ui/neu/button';
import { Card } from '@/components/ui/neu/card';
import { ARTICLES, BASE_URL, LOCALES, TELEGRAM_URL, isLocale } from '@/lib/articles';
import { BRAND, JOB_TITLE, SITE_NAME, STICKY_CTA } from '@/lib/pages';
import { testimonialsFor } from '@/lib/testimonials';
import CertificateDialog from './components/CertificateDialog';
import CtaButton from './components/CtaButton';
import Faq from './components/Faq';
import LeadForm from './components/LeadForm';
import LiteYouTube from './components/LiteYouTube';
import Picker from './components/Picker';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import StickyCta from './components/StickyCta';
import VideoReviews from './components/VideoReviews';
import { Cards, CheckList, LinkCards, Note, Stats, Steps } from './components/blocks';
import { HOME, TOPICS } from '@/lib/home';

const OG_LOCALE = { uk: 'uk_UA', ru: 'ru_RU', en: 'en_US' };
const FEATURED = ['shcho-take-hipnoterapiya', 'hipnoz-vid-tryvohy-panichni-ataky', 'hipnoz-pry-depresiyi', 'hipnoz-vid-boliu', 'hipnoz-psykhosomatyka', 'hipnoz-vid-bezsonnya'];
const FAQ_LINKS: Record<number, string> = { 2: 'skilky-seansi-hipnozu', 4: 'hipnoterapevt-onlayn', 6: 'hipnoz-pry-depresiyi', 7: 'hipnoz-vid-boliu', 8: 'hipnoz-psykhosomatyka', 9: 'yak-zlizty-z-antydepresantiv', 10: 'hipnoz-vid-tryvohy-panichni-ataky', 11: 'hipnoz-vid-bezsonnya' };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  const url = `${BASE_URL}/${locale}`;
  const title = t('title');
  const description = t('description');
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, `${BASE_URL}/${l}`])), 'x-default': `${BASE_URL}/uk` },
      types: { 'application/rss+xml': `${url}/feed.xml` },
    },
    openGraph: { type: 'website', locale: OG_LOCALE[locale], url, siteName: `${BRAND[locale]} — ${SITE_NAME[locale]}`, title, description, images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
  };
}

function Heading({ label, title, desc }: { label: string; title: string; desc?: string }) {
  return (
    <div className="mb-8 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">{label}</p>
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
      {desc && <p className="mx-auto mt-3 max-w-xl text-sm text-(--neu-text-muted)">{desc}</p>}
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const home = HOME[locale];
  const videos = testimonialsFor(locale);
  const articles = FEATURED.map((slug) => ARTICLES.find((a) => a.slug === slug)!);
  const faqs = Array.from({ length: 11 }, (_, i) => i + 1).map((n) => ({
    q: t(`faq.q${n}`), a: t(`faq.a${n}`), href: FAQ_LINKS[n] && `/${locale}/${FAQ_LINKS[n]}`,
  }));
  const section = 'mx-auto max-w-6xl px-4 py-14 sm:py-20';

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${BASE_URL}/#website`,
      url: BASE_URL, name: SITE_NAME[locale], inLanguage: locale, publisher: { '@id': `${BASE_URL}/#person` },
    },
    {
      '@context': 'https://schema.org', '@type': 'Person', '@id': `${BASE_URL}/#person`,
      name: SITE_NAME[locale], url: `${BASE_URL}/${locale}`, image: `${BASE_URL}/hero-photo.jpg`,
      jobTitle: JOB_TITLE[locale],
      description: t('about.text'), telephone: '+380671867857',
      sameAs: [TELEGRAM_URL, 'https://wa.me/380671867857'], knowsLanguage: ['uk', 'ru', 'en'],
      knowsAbout: ['Hypnotherapy', 'Anxiety', 'Panic attacks', 'Chronic pain', 'Insomnia', 'Smoking cessation', 'Regression hypnosis'],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential', name: 'Certified Master Hypnotherapist', credentialCategory: 'certificate',
        recognizedBy: { '@type': 'Organization', name: 'International Academy of Hypnosis', address: 'London, UK' },
      },
    },
    {
      '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${BASE_URL}/#service`,
      name: `${BRAND[locale]} — ${SITE_NAME[locale]}`, url: `${BASE_URL}/${locale}`, image: `${BASE_URL}/og-image.jpg`,
      telephone: '+380671867857', founder: { '@id': `${BASE_URL}/#person` }, areaServed: 'Worldwide',
      availableLanguage: ['uk', 'ru', 'en'],
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: TELEGRAM_URL, name: 'Online (Zoom / Telegram)' },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <div className="neu-ground min-h-screen overflow-x-clip">
      <JsonLd data={jsonLd} />
      <SiteHeader locale={locale} />

      <main>
        {/* Hero: problem, offer, one primary action, proof */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-12 sm:pt-14 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div>
            <h1>
              <span className="mb-4 block text-sm font-semibold tracking-normal text-accent">{t('hero.eyebrow')}</span>
              <span className="rise-solid block text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
                {t('hero.title1')} <span className="text-accent">{t('hero.title2')}</span>
              </span>
            </h1>
            <p className="rise-solid mt-5 max-w-xl text-base leading-relaxed text-(--neu-text-muted) sm:text-lg">{t('hero.subtitle')}</p>
            <div className="rise mt-7 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ '--delay': '200ms' } as React.CSSProperties}>
              <CtaButton>{t('hero.cta')}</CtaButton>
              <Button asChild size="lg" className="h-12 rounded-full font-semibold">
                <a href="#reviews">{t('hero.reviews')}</a>
              </Button>
            </div>
            <a href="#story" className="mt-4 inline-block py-1 text-sm font-semibold hover:underline">{home.story.link}</a>
            <ul className="rise mt-7 flex flex-wrap gap-2.5" style={{ '--delay': '300ms' } as React.CSSProperties}>
              {(['chip1', 'chip2', 'chip3'] as const).map((k) => (
                <li key={k}><Badge className="h-auto px-3 py-1.5 whitespace-normal">{t(`hero.${k}`)}</Badge></li>
              ))}
            </ul>
          </div>
          <div className="neu mx-auto w-full max-w-64 p-3 lg:max-w-none">
            <Image src="/hero-photo.jpg" alt={`${SITE_NAME[locale]} — ${t('about.label')}`} width={1333} height={2000} priority sizes="(min-width: 1024px) 296px, 232px" className="aspect-[4/5] w-full rounded-lg object-cover object-top" />
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4">
          <Stats items={home.stats} />
        </div>

        <section id="story" className={section}>
          <Heading label={home.story.label} title={home.story.title} />
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <Card className="reveal gap-3 p-4">
                <LiteYouTube id="O8prn_Gi4Bw" title={home.story.videoTitle} />
                <h3 className="px-1 font-semibold">{home.story.videoTitle}</h3>
                <p className="px-1 text-sm text-(--neu-text-muted)">{home.story.videoNote}</p>
              </Card>
              <p className="mt-6 text-center text-xl font-bold text-accent">«{home.story.quote}»</p>
            </div>
            <div className="space-y-4 leading-relaxed">
              {home.story.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <CtaButton>{t('hero.cta')}</CtaButton>
            </div>
          </div>
        </section>

        <section id="reviews" className={section}>
          <Heading label={t('testimonials.label')} title={t('testimonials.title')} desc={t('testimonials.desc')} />
          <VideoReviews videos={videos.slice(0, 6)} />
          <div className="mt-8 text-center">
            <Button asChild size="lg" className="rounded-full font-semibold">
              <Link href={`/${locale}/vidhuky`}>{t('testimonials.all')} →</Link>
            </Button>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto max-w-4xl">
            <Heading label={t('problems.label')} title={`${t('problems.title')} ${t('problems.titleAccent')}`} />
            <CheckList columns items={[1, 2, 3, 4, 5, 6].map((i) => t(`problems.item${i}`))} />
            <div className="mt-8 text-center">
              <Note><strong>{t('problems.footer')}</strong> {t('problems.footerCont')}</Note>
            </div>
          </div>
        </section>

        <section className={section}>
          <Heading {...home.topics} />
          <LinkCards items={TOPICS.map((x) => ({ href: `/${locale}/${x.slug}`, title: x.title[locale] }))} />
        </section>

        <section id="check" className={section}>
          <div className="mx-auto max-w-3xl">
            <Picker locale={locale} />
          </div>
        </section>

        <section className={section}>
          <Heading label={home.tried.label} title={home.tried.title} />
          <div className="mx-auto max-w-4xl">
            <Cards items={home.tried.items} />
          </div>
        </section>

        <section className={section}>
          <Heading label={t('how.label')} title={t('how.title')} />
          <div className="mx-auto max-w-3xl">
            <Steps items={[1, 2, 3].map((i) => ({ title: t(`how.step${i}Title`), text: t(`how.step${i}Text`) }))} />
            <p className="mt-6 text-center text-sm text-(--neu-text-muted)">{t('how.method')}</p>
          </div>
          <div className="mt-10">
            <Cards columns={3} items={[1, 2, 3].map((i) => ({ title: t(`stats.reason${i}Title`), text: t(`stats.reason${i}Text`) }))} />
          </div>
        </section>

        <section className={section}>
          <div className="grid gap-10 lg:grid-cols-[22rem_1fr] lg:items-start">
            <div>
              <CertificateDialog alt={t('about.certAlt')} enlarge={t('about.enlarge')} close={t('about.close')} caption="International Academy of Hypnosis · London, UK · No. 000318" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t('about.label')}</p>
              <h2 className="mt-2 mb-4 text-3xl font-bold sm:text-4xl">{t('about.title')}</h2>
              <p className="mb-8 leading-relaxed text-(--neu-text-muted)">{t('about.text')}</p>
              <h3 className="mb-4 font-semibold">{t('about.notForTitle')}</h3>
              <CheckList tone="no" columns items={[1, 2, 3, 4].map((i) => t(`about.notFor${i}`))} />
              <Link href={`/${locale}/hipnoz-protypokazannya`} className="mt-4 inline-block py-1 text-sm font-semibold hover:underline">{t('faq.readMore')} →</Link>
            </div>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto max-w-3xl">
            <Card className="reveal gap-4 p-6 sm:p-8">
              <h2 className="text-2xl font-bold">{t('terms.title')}</h2>
              <p>{t('terms.price')}</p>
              <p>{t('terms.refund')}</p>
              <p>{home.fit}</p>
              <CtaButton className="self-start">{t('hero.cta')}</CtaButton>
            </Card>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto max-w-3xl">
            <Heading label={t('faq.label')} title={t('faq.title')} />
            <Faq items={faqs} moreLabel={t('faq.readMore')} />
          </div>
        </section>

        <section className={section}>
          <Heading label={t('articles.label')} title={t('articles.title')} desc={t('articles.desc')} />
          <LinkCards items={articles.map((a) => ({ href: `/${locale}/${a.slug}`, title: a.title[locale], text: a.short[locale] }))} />
          <div className="mt-6 text-center">
            <Link href={`/${locale}/blog`} className="inline-block py-2 font-semibold hover:underline">{t('articles.all')} →</Link>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto max-w-2xl">
            <Card className="reveal gap-3 p-6 sm:p-8">
              <h2 className="text-xl font-bold">{t('hero.formTitle')}</h2>
              <p className="text-sm text-(--neu-text-muted)">{t('hero.formDesc')}</p>
              <LeadForm t={{
                placeholder: t('hero.formPlaceholder'), button: t('hero.formButton'), submitting: t('hero.formSubmitting'),
                success: t('hero.formSuccess'), error: t('hero.formError'), network: t('hero.formNetworkError'), noSpam: t('hero.formNoSpam'),
              }} />
            </Card>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto max-w-2xl">
            <Card className="reveal items-center gap-4 p-8 text-center">
              <h2 className="text-3xl font-bold">{t('cta.title')}</h2>
              <p className="text-(--neu-text-muted)">{t('cta.desc')} <strong>{t('cta.codeword')}</strong> {t('cta.descCont')}</p>
              <CtaButton>{t('cta.button')}</CtaButton>
              <p className="text-xs text-(--neu-text-muted)">{t('cta.footer')}</p>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <StickyCta label={STICKY_CTA[locale]} />
    </div>
  );
}
