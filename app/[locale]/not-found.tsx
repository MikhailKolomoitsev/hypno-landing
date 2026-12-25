import Link from 'next/link';
import CtaButton from './components/CtaButton';
import { getLocale } from 'next-intl/server';
import { ARTICLES, type Locale } from '../../lib/articles';
import { NAV_UI, SERVICE_PAGES } from '../../lib/pages';

const T: Record<Locale, { title: string; text: string; home: string; popular: string; write: string }> = {
  uk: { title: 'Сторінку не знайдено', text: 'Можливо, посилання застаріло або в адресі помилка. Ось що є на сайті:', home: 'На головну', popular: 'Популярні статті', write: 'Написати в Telegram' },
  ru: { title: 'Страница не найдена', text: 'Возможно, ссылка устарела или в адресе ошибка. Вот что есть на сайте:', home: 'На главную', popular: 'Популярные статьи', write: 'Написать в Telegram' },
  en: { title: 'Page not found', text: 'The link may be outdated or the address mistyped. Here is what the site has:', home: 'Home', popular: 'Popular articles', write: 'Message on Telegram' },
};

export default async function NotFound() {
  const raw = await getLocale().catch(() => 'uk');
  const locale: Locale = raw === 'ru' || raw === 'en' ? raw : 'uk';
  const t = T[locale];
  const nav = NAV_UI[locale];
  const linkCls = 'block py-1.5 text-sm hover:underline';

  return (
    <div className="neu-ground min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">404</p>
        <h1 className="mb-4 text-3xl font-extrabold sm:text-5xl">{t.title}</h1>
        <p className="mb-10 text-lg text-(--neu-text-muted)">{t.text}</p>
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest">{nav.pages}</h2>
            <Link href={`/${locale}`} className={`${linkCls} font-semibold`}>{t.home}</Link>
            {SERVICE_PAGES.map((p) => <Link key={p.slug} href={`/${locale}/${p.slug}`} className={linkCls}>{p.title[locale]}</Link>)}
          </div>
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest">{t.popular}</h2>
            {ARTICLES.slice(0, 6).map((a) => <Link key={a.slug} href={`/${locale}/${a.slug}`} className={linkCls}>{a.title[locale]}</Link>)}
            <Link href={`/${locale}/blog`} className={`${linkCls} font-semibold`}>{nav.allArticles} →</Link>
          </div>
        </div>
        <CtaButton className="mt-12">{t.write}</CtaButton>
      </main>
    </div>
  );
}
