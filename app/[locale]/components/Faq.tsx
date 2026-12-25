import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/neu/accordion';
import { Card } from '@/components/ui/neu/card';

export default function Faq({ items, moreLabel }: { items: { q: string; a: string; href?: string }[]; moreLabel?: string }) {
  return (
    <Card className="px-3 py-2 [--neu-depth:0.6]">
      <Accordion type="single" collapsible>
        {items.map((f, i) => (
          <AccordionItem key={f.q} value={String(i)}>
            <AccordionTrigger className="text-base">{f.q}</AccordionTrigger>
            <AccordionContent forceMount className="text-(--neu-text-muted)">
              <p>{f.a}</p>
              {f.href && <Link href={f.href} className="inline-block py-1 font-semibold">{moreLabel} →</Link>}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  );
}
