'use client';

import Image from 'next/image';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/neu/dialog';

export default function CertificateDialog({ alt, enlarge, close, caption }: { alt: string; enlarge: string; close: string; caption: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" aria-label={enlarge} className="neu lift block w-full cursor-zoom-in p-3 [--neu-depth:0.6]">
          <Image src="/certificate.jpg" alt={alt} width={640} height={448} sizes="(min-width: 1024px) 360px, 90vw" className="h-auto w-full rounded-lg" />
          <span className="mt-2 block text-xs text-(--neu-text-muted)">{enlarge}</span>
        </button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-3xl">
        <div className="flex items-center justify-between gap-3">
          <DialogTitle className="text-sm">{caption}</DialogTitle>
          <DialogClose asChild>
            <Button size="icon" className="shrink-0 rounded-full" aria-label={close}><X aria-hidden /></Button>
          </DialogClose>
        </div>
        <DialogDescription className="sr-only">{alt}</DialogDescription>
        <Image src="/certificate.jpg" alt={alt} width={1200} height={840} sizes="(min-width: 768px) 720px, 90vw" className="h-auto max-h-[75vh] w-full rounded-lg bg-white object-contain" />
      </DialogContent>
    </Dialog>
  );
}
