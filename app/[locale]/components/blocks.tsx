import type { ReactNode } from 'react';
import Link from 'next/link';
import { Check, X, TriangleAlert, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/neu/card';
import { cn } from '@/lib/utils';

export function Block({ title, sub, children, id }: { title: string; sub?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id}>
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      {sub && <p className="mb-4 text-sm text-(--neu-text-muted)">{sub}</p>}
      {children}
    </section>
  );
}

/** Raised panel used for every boxed piece of content. */
export function Tile({ children, className }: { children: ReactNode; className?: string }) {
  return <Card className={cn('reveal gap-2 p-5 [--neu-depth:0.6]', className)}>{children}</Card>;
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="mb-12 grid grid-cols-3 gap-3 sm:gap-5">
      {items.map((s) => (
        <Tile key={s.label} className="items-center p-3 text-center sm:p-5">
          <div className="text-2xl font-extrabold text-accent sm:text-3xl">{s.value}</div>
          <div className="text-xs text-(--neu-text-muted)">{s.label}</div>
        </Tile>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: { title: string; text: string; list?: string[] }[] }) {
  return (
    <ol className="space-y-4">
      {items.map((s, i) => (
        <li key={s.title}>
          <Tile className="flex-row items-start gap-4">
            <span aria-hidden className="neu-pressed flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-accent [--neu-depth:0.3]">{i + 1}</span>
            <div className="min-w-0">
              <div className="font-semibold">{s.title}</div>
              <p className="mt-1 text-sm text-(--neu-text-muted)">{s.text}</p>
              {s.list && <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-(--neu-text-muted)">{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </div>
          </Tile>
        </li>
      ))}
    </ol>
  );
}

const ICONS = { yes: Check, no: X, warn: TriangleAlert, next: ArrowRight };

export function CheckList({ items, tone = 'yes', columns }: { items: string[]; tone?: keyof typeof ICONS; columns?: boolean }) {
  const Icon = ICONS[tone];
  return (
    <ul className={cn('grid gap-3', columns && 'sm:grid-cols-2')}>
      {items.map((item) => (
        <li key={item} className="reveal flex items-start gap-3 text-sm">
          <span aria-hidden className="neu flex size-7 shrink-0 items-center justify-center rounded-full [--neu-depth:0.25]">
            <Icon className={cn('size-3.5', tone === 'no' ? 'text-(--neu-destructive)' : 'text-accent')} />
          </span>
          <span className="pt-1">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Cards({ items, columns = 2 }: { items: { title: string; text: ReactNode; icon?: ReactNode }[]; columns?: 1 | 2 | 3 }) {
  return (
    <div className={cn('grid gap-4', columns === 2 && 'sm:grid-cols-2', columns === 3 && 'sm:grid-cols-3')}>
      {items.map((c) => (
        <Tile key={c.title} className="lift">
          {c.icon && <div aria-hidden className="text-2xl text-accent">{c.icon}</div>}
          <h3 className="font-semibold">{c.title}</h3>
          <div className="text-sm text-(--neu-text-muted)">{c.text}</div>
        </Tile>
      ))}
    </div>
  );
}

export function Note({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="neu-pressed reveal rounded-2xl p-5 text-sm [--neu-depth:0.4]">
      {title && <div className="mb-1 font-semibold text-accent">{title}</div>}
      {children}
    </div>
  );
}

export function LinkCards({ items }: { items: { href: string; title: string; text?: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((l) => (
        <Link key={l.href} href={l.href} className="rounded-2xl">
          <Tile className="lift h-full">
            <div className="text-sm font-semibold">{l.title} →</div>
            {l.text && <div className="text-xs text-(--neu-text-muted)">{l.text}</div>}
          </Tile>
        </Link>
      ))}
    </div>
  );
}
