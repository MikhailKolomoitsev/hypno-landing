import type { ReactNode } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/neu/card';
import type { Locale } from '@/lib/articles';
import { STICKY_CTA } from '@/lib/pages';
import { cn } from '@/lib/utils';
import CtaButton from './CtaButton';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import StickyCta from './StickyCta';

export default function PageShell({ locale, crumbs, wide, children }: { locale: Locale; crumbs: { label: string; href?: string }[]; wide?: boolean; children: ReactNode }) {
  return (
    <div className="neu-ground min-h-screen overflow-x-clip">
      <SiteHeader locale={locale} />
      <main className={cn('mx-auto px-4 pt-8 sm:pt-12', wide ? 'max-w-5xl' : 'max-w-3xl')}>
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-(--neu-text-muted)">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && <span aria-hidden className="mx-2">/</span>}
              {c.href ? <Link href={c.href} className="inline-block py-1 hover:underline">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        {children}
      </main>
      <SiteFooter locale={locale} />
      <StickyCta label={STICKY_CTA[locale]} />
    </div>
  );
}

export function PageTitle({ line1, line2, lead }: { line1?: string; line2?: string; lead?: string }) {
  return (
    <>
      <h1 className="rise-solid mb-6 text-3xl font-extrabold leading-tight sm:text-5xl">
        {line1} {line2 && <span className="text-accent">{line2}</span>}
      </h1>
      {lead && <p className="mb-10 text-lg leading-relaxed text-(--neu-text-muted)">{lead}</p>}
    </>
  );
}

export function ClosingCta({ title, text, button, note }: { title: string; text: ReactNode; button: string; note: string }) {
  return (
    <Card className="reveal mt-14 items-center gap-4 p-8 text-center">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-sm text-(--neu-text-muted)">{text}</p>
      <CtaButton>{button}</CtaButton>
      <p className="text-xs text-(--neu-text-muted)">{note}</p>
    </Card>
  );
}
