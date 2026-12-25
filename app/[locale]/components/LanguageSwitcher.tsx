'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/neu/button';
import { LOCALES, type Locale } from '@/lib/articles';

const LABEL: Record<Locale, string> = { uk: 'UA', ru: 'RU', en: 'EN' };

/** Real links (not buttons) so every language version is crawlable. */
export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const rest = usePathname().split('/').slice(2).join('/');
  return (
    <div className="flex items-center gap-1">
      {LOCALES.map((l) => (
        <Button key={l} asChild size="xs" variant={l === locale ? 'default' : 'ghost'} className="min-w-9 rounded-full font-semibold">
          <Link href={`/${l}${rest ? `/${rest}` : ''}`} hrefLang={l} aria-current={l === locale ? 'true' : undefined}>
            {LABEL[l]}
          </Link>
        </Button>
      ))}
    </div>
  );
}
