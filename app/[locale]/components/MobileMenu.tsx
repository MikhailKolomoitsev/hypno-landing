'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import type { Locale } from '@/lib/articles';
import { NAV_UI } from '@/lib/pages';

const load = () => import('./MobileMenuSheet');
const Sheet = dynamic(load, { ssr: false });

export default function MobileMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  return (
    <>
      <Button size="icon" className="rounded-full" aria-label={NAV_UI[locale].menu} aria-haspopup="dialog" aria-expanded={open}
        onPointerEnter={load} onFocus={load} onClick={() => { setUsed(true); setOpen(true); }}>
        <Menu aria-hidden />
      </Button>
      {used && <Sheet locale={locale} open={open} setOpen={setOpen} />}
    </>
  );
}
