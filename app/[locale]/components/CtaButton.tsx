import type { ReactNode } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/neu/button';
import { TELEGRAM_URL } from '@/lib/articles';
import { cn } from '@/lib/utils';

/** Primary action of the whole site: message in Telegram. */
export default function CtaButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Button asChild size="lg" surface="flat" className={cn('cta h-auto min-h-12 rounded-full px-6 py-3 text-center text-base font-semibold whitespace-normal', className)}>
      <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
        <Send aria-hidden />
        {children}
      </a>
    </Button>
  );
}
