'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/neu/sheet';
import { ARTICLES, type Locale } from '@/lib/articles';
import { NAV_UI, SERVICE_PAGES } from '@/lib/pages';

const CLOSE: Record<Locale, string> = { uk: 'Закрити меню', ru: 'Закрыть меню', en: 'Close menu' };

export default function MobileMenuSheet({ locale, open, setOpen }: { locale: Locale; open: boolean; setOpen: (open: boolean) => void }) {
  const ui = NAV_UI[locale];
  const item = (slug: string, label: string) => (
    <Link key={slug} href={`/${locale}${slug && `/${slug}`}`} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2 text-sm hover:underline">
      {label}
    </Link>
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent showCloseButton={false} className="gap-0 p-5">
        <div className="mb-3 flex items-center justify-between">
          <SheetTitle>{ui.menu}</SheetTitle>
          <SheetDescription className="sr-only">{ui.pages}</SheetDescription>
          <SheetClose asChild>
            <Button size="icon" className="rounded-full" aria-label={CLOSE[locale]}><X aria-hidden /></Button>
          </SheetClose>
        </div>
        <nav className="sheet-scroll -mx-2 flex-1">
          {item('', ui.home)}
          {SERVICE_PAGES.map((p) => item(p.slug, p.title[locale]))}
          <p className="mt-4 px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-(--neu-text-muted)">{ui.articles}</p>
          {ARTICLES.map((a) => item(a.slug, a.title[locale]))}
          {item('blog', `${ui.allArticles} →`)}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
