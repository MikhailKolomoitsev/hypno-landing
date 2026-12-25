import Link from 'next/link';
import { ARTICLES, TELEGRAM_URL, type Locale } from '@/lib/articles';
import { BRAND, NAV_UI, SERVICE_PAGES, SITE_NAME } from '@/lib/pages';

const FOOTER_UI: Record<Locale, { services: string; contact: string; telegram: string; cert: string; disclaimer: string }> = {
  uk: { services: 'Послуги', contact: 'Контакти', telegram: 'Написати в Telegram', cert: 'Certified Master Hypnotherapist · International Academy of Hypnosis, London', disclaimer: 'Робота з підсвідомістю не замінює медичну допомогу. Інформація на сайті має ознайомчий характер.' },
  ru: { services: 'Услуги', contact: 'Контакты', telegram: 'Написать в Telegram', cert: 'Certified Master Hypnotherapist · International Academy of Hypnosis, London', disclaimer: 'Работа с подсознанием не заменяет медицинскую помощь. Информация на сайте носит ознакомительный характер.' },
  en: { services: 'Services', contact: 'Contact', telegram: 'Message on Telegram', cert: 'Certified Master Hypnotherapist · International Academy of Hypnosis, London', disclaimer: 'Subconscious work does not replace medical care. Information on this site is for general guidance only.' },
};

/** Site-wide footer with the internal link graph: services, newest articles (the rest are on /blog), contact. */
export default function SiteFooter({ locale }: { locale: Locale }) {
  const ui = FOOTER_UI[locale];
  const nav = NAV_UI[locale];
  const articles = [...ARTICLES].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 9);
  const link = 'block py-1.5 text-sm text-(--neu-text-muted) hover:underline';
  const heading = 'mb-3 text-xs font-semibold uppercase tracking-widest';

  return (
    <footer className="mx-auto mt-20 max-w-6xl px-4 pb-28 md:pb-12">
      <div aria-hidden className="neu-line mb-10" />
      <div className="grid gap-10 sm:grid-cols-3">
        <div>
          <h2 className={heading}>{ui.services}</h2>
          {SERVICE_PAGES.map((p) => <Link key={p.slug} href={`/${locale}/${p.slug}`} className={link}>{p.title[locale]}</Link>)}
        </div>
        <div>
          <h2 className={heading}>{nav.articles}</h2>
          {articles.map((a) => <Link key={a.slug} href={`/${locale}/${a.slug}`} className={link}>{a.title[locale]}</Link>)}
          <Link href={`/${locale}/blog`} className={`${link} font-semibold`}>{nav.allArticles} →</Link>
        </div>
        <div>
          <h2 className={heading}>{ui.contact}</h2>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>{ui.telegram}</a>
          <a href="https://wa.me/380671867857" target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a>
          <Link href={`/${locale}`} className={link}>{nav.home}</Link>
          <p className="mt-5 text-xs leading-relaxed text-(--neu-text-muted)">{BRAND[locale]} · {SITE_NAME[locale]}<br />{ui.cert}</p>
        </div>
      </div>
      <p className="mt-10 text-xs text-(--neu-text-muted)">{ui.disclaimer} © {new Date().getFullYear()} kolomoitsev.com</p>
    </footer>
  );
}
