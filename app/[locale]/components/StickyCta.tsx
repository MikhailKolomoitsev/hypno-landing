import CtaButton from './CtaButton';

/** Always-visible CTA on phones. Pages reserve room for it with bottom padding. */
export default function StickyCta({ label }: { label: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <CtaButton className="w-full">{label}</CtaButton>
    </div>
  );
}
