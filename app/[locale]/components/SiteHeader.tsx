import Link from 'next/link';
import { Button } from '@/components/ui/neu/button';
import { TELEGRAM_URL, type Locale } from '@/lib/articles';
import { BRAND, NAV_UI, SITE_NAME, SERVICE_PAGES } from '@/lib/pages';
import LanguageSwitcher from './LanguageSwitcher';
import MobileMenu from './MobileMenu';

export default function SiteHeader({ locale }: { locale: Locale }) {
  const ui = NAV_UI[locale];
  const links = [
    ...SERVICE_PAGES.filter((p) => ['vidhuky', 'hipnoterapevt-onlayn', 'skilky-seansi-hipnozu'].includes(p.slug)).map((p) => ({ slug: p.slug, label: p.title[locale] })),
    { slug: 'blog', label: ui.articles },
  ];
  return (
    <header className="neu-ground sticky top-0 z-40 border-b border-black/5">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Link href={`/${locale}`} className="min-w-0 leading-tight">
          <span className="block truncate text-sm font-bold">{SITE_NAME[locale]}</span>
          <span className="block text-[10px] text-(--neu-text-muted) sm:text-[11px]">{BRAND[locale]}</span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm lg:flex">
          {links.map((l) => <Link key={l.slug} href={`/${locale}/${l.slug}`} className="hover:underline">{l.label}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <Button asChild surface="flat" className="cta hidden rounded-full font-semibold md:inline-flex">
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">{ui.book}</a>
          </Button>
          <MobileMenu locale={locale} />
        </div>
      </div>
    </header>
  );
}
