'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/neu/button';
import { Input } from '@/components/ui/neu/input';

type Text = { placeholder: string; button: string; submitting: string; success: string; error: string; network: string; noSpam: string };

export default function LeadForm({ t }: { t: Text }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      const data = await res.json();
      setResult(res.ok ? { ok: true, text: t.success } : { ok: false, text: data.error || t.error });
      if (res.ok) setEmail('');
    } catch {
      setResult({ ok: false, text: t.network });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input type="email" name="email" autoComplete="email" required disabled={busy} value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} className="h-11 flex-1" />
        <Button type="submit" size="lg" disabled={busy} className="h-11 rounded-full font-semibold">{busy ? t.submitting : t.button}</Button>
      </div>
      <p role="status" className="text-sm">{result && <span className={result.ok ? 'text-accent' : 'text-(--neu-destructive)'}>{result.text}</span>}</p>
      <p className="text-xs text-(--neu-text-muted)">{t.noSpam}</p>
    </form>
  );
}
