'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/neu/button';
import { Card } from '@/components/ui/neu/card';
import { TELEGRAM_URL, type Locale } from '@/lib/articles';
import { TOPICS } from '@/lib/home';

const WHATSAPP = 'https://wa.me/380671867857';

const T: Record<Locale, {
  q1: string; q2: string; times: string[]; q3: string; yes: string; no: string;
  empty: string; result: string; doctor: string; contra: string; read: string; telegram: string; whatsapp: string; privacy: string;
  message: (topic: string, time: string) => string;
}> = {
  uk: {
    q1: '1. Що турбує найбільше?', q2: '2. Як давно?', times: ['кілька місяців', 'один-два роки', 'багато років'],
    q3: '3. Чи є зараз психотичний стан, важка депресія з думками про самогубство або важка епілепсія?', yes: 'Так', no: 'Ні',
    empty: 'Дайте відповідь на три запитання — і побачите, з чого почати.', result: 'Ваш орієнтир',
    doctor: 'У такому стані спершу потрібен лікар. Якщо є думки про самогубство — зверніться по невідкладну допомогу зараз (в Україні 103 або 112).',
    contra: 'Коли гіпноз не підходить', read: 'Прочитати про цей запит', telegram: 'Надіслати в Telegram', whatsapp: 'Надіслати у WhatsApp',
    privacy: 'Сайт не зберігає ваші відповіді. Повідомлення відкриється в месенджері, і надсилаєте його ви самі.',
    message: (topic, time) => `Перезапуск. Мій запит: ${topic}. Триває: ${time}.`,
  },
  ru: {
    q1: '1. Что беспокоит больше всего?', q2: '2. Как давно?', times: ['несколько месяцев', 'год-два', 'много лет'],
    q3: '3. Есть ли сейчас психотическое состояние, тяжёлая депрессия с мыслями о самоубийстве или тяжёлая эпилепсия?', yes: 'Да', no: 'Нет',
    empty: 'Ответьте на три вопроса — и увидите, с чего начать.', result: 'Ваш ориентир',
    doctor: 'В таком состоянии сначала нужен врач. Если есть мысли о самоубийстве — обратитесь за неотложной помощью сейчас (в Украине 103 или 112).',
    contra: 'Когда гипноз не подходит', read: 'Прочитать об этом запросе', telegram: 'Отправить в Telegram', whatsapp: 'Отправить в WhatsApp',
    privacy: 'Сайт не сохраняет ваши ответы. Сообщение откроется в мессенджере, и отправляете его вы сами.',
    message: (topic, time) => `Перезапуск. Мой запрос: ${topic}. Длится: ${time}.`,
  },
  en: {
    q1: '1. What bothers you most?', q2: '2. For how long?', times: ['a few months', 'one or two years', 'many years'],
    q3: '3. Do you currently have a psychotic state, severe depression with suicidal thoughts, or severe epilepsy?', yes: 'Yes', no: 'No',
    empty: 'Answer three questions to see where to start.', result: 'Your starting point',
    doctor: 'In this situation you need a doctor first. If you have thoughts of suicide, contact emergency services now (112 or your local number).',
    contra: 'When hypnosis is not suitable', read: 'Read about this concern', telegram: 'Send in Telegram', whatsapp: 'Send in WhatsApp',
    privacy: 'The site does not store your answers. The message opens in your messenger and you send it yourself.',
    message: (topic, time) => `Restart. My concern: ${topic}. It has lasted: ${time}.`,
  },
};

function Choices({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: number | null; onChange: (i: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o, i) => (
          <label key={o} className="neu has-checked:neu-pressed has-checked:text-accent has-focus-visible:outline-2 has-focus-visible:outline-(--accent) cursor-pointer rounded-full px-4 py-2.5 text-sm [--neu-depth:0.35] has-checked:font-semibold">
            <input type="radio" name={name} className="sr-only" checked={value === i} onChange={() => onChange(i)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Picker({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [topic, setTopic] = useState<number | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [flag, setFlag] = useState<number | null>(null);
  const chosen = topic === null ? null : TOPICS[topic];
  const done = chosen && time !== null && flag === 1;
  const text = done ? encodeURIComponent(t.message(chosen.title[locale], t.times[time])) : '';

  return (
    <Card className="gap-6 p-5 sm:p-8">
      <Choices legend={t.q1} name="topic" options={TOPICS.map((x) => x.title[locale])} value={topic} onChange={setTopic} />
      <Choices legend={t.q2} name="time" options={t.times} value={time} onChange={setTime} />
      <Choices legend={t.q3} name="flag" options={[t.yes, t.no]} value={flag} onChange={setFlag} />
      <div aria-live="polite" className="neu-pressed rounded-2xl p-5 text-sm [--neu-depth:0.4]">
        {flag === 0 ? (
          <>
            <p>{t.doctor}</p>
            <Link href={`/${locale}/hipnoz-protypokazannya`} className="mt-2 inline-block py-1 font-semibold">{t.contra} →</Link>
          </>
        ) : done ? (
          <>
            <p className="font-semibold text-accent">{t.result}: {chosen.title[locale]} — {chosen.sessions[locale]}</p>
            <Link href={`/${locale}/${chosen.slug}`} className="mt-1 inline-block py-1 font-semibold">{t.read} →</Link>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" surface="flat" className="cta rounded-full font-semibold">
                <a href={`${TELEGRAM_URL}?text=${text}`} target="_blank" rel="noopener noreferrer">{t.telegram}</a>
              </Button>
              <Button asChild size="lg" className="rounded-full font-semibold">
                <a href={`${WHATSAPP}?text=${text}`} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
              </Button>
            </div>
            <p className="mt-3 text-xs text-(--neu-text-muted)">{t.privacy}</p>
          </>
        ) : (
          <p className="text-(--neu-text-muted)">{t.empty}</p>
        )}
      </div>
    </Card>
  );
}
