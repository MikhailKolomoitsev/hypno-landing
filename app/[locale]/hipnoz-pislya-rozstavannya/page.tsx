import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout, { articleMetadata, type ArticleContent } from '../components/ArticleLayout';
import { ARTICLES, LOCALES, isLocale, type Locale } from '../../../lib/articles';

const SLUG = 'hipnoz-pislya-rozstavannya';
const meta = ARTICLES.find((a) => a.slug === SLUG)!;

const content: Record<Locale, ArticleContent> = {
  uk: {
    "metaTitle": "Як пережити розставання: чим допомагає гіпнотерапія | kolomoitsev.com",
    "metaDescription": "Як пережити розставання: чому думки ходять по колу, що допомагає самому і коли варто звернутися до гіпнотерапевта.",
    "breadcrumb": "Після розставання",
    "titleLine1": "Після розставання:",
    "titleLine2": "коли думки ходять по колу",
    "lead": "Ви все розумієте, але знову перечитуєте листування і прокручуєте розмови. Прив’язаність не вимикається за рішенням.",
    "sections": [
      {
        "heading": "Чому так боляче",
        "paragraphs": [
          "Стосунки були частиною щоденних звичок і образу майбутнього. Коли вони зникають, мозок ще довго шукає людину там, де вона була."
        ]
      },
      {
        "heading": "Що допомагає самому",
        "bullets": [
          "Прибрати з очей нагадування і не перевіряти сторінки.",
          "Повернути сон, їжу та рух.",
          "Говорити з людьми, яким довіряєте.",
          "Записувати те, що хотілося б сказати, не надсилаючи."
        ]
      },
      {
        "heading": "Чим допомагає гіпнотерапія",
        "paragraphs": [
          "Даємо місце почуттям, завершуємо в уяві незакінчені розмови, працюємо з провиною та переконанням «зі мною щось не так». Мета — не забути, а перестати жити в минулому."
        ]
      },
      {
        "heading": "Чого гіпноз не робить",
        "paragraphs": [
          "Він не повертає людину і не впливає на її рішення. Якщо були насильство чи погрози, спершу подбайте про безпеку."
        ]
      }
    ],
    "faq": [
      {
        "q": "Чи зникнуть спогади?",
        "a": "Ні. Зазвичай мета — щоб вони перестали так сильно боліти."
      },
      {
        "q": "Коли варто звернутися?",
        "a": "Якщо тижнями не можете спати чи працювати. При думках про самогубство негайно шукайте невідкладну допомогу."
      }
    ],
    "disclaimer": "Матеріал інформаційний і не є медичною порадою. Гіпнотерапія не замінює лікаря; призначення ліків змінює тільки лікар. Результат у кожного свій.",
    "cta": {
      "title": "Хочете розібрати вашу ситуацію?",
      "text": "Перша розмова на 30 хвилин безкоштовна. Напишіть слово «Перезапуск» і коротко опишіть, що турбує.",
      "button": "Написати в Telegram"
    }
  },
  ru: {
    "metaTitle": "Как пережить расставание: чем помогает гипнотерапия | kolomoitsev.com",
    "metaDescription": "Как пережить расставание: почему мысли ходят по кругу, что помогает самому и когда стоит обратиться к гипнотерапевту.",
    "breadcrumb": "После расставания",
    "titleLine1": "После расставания:",
    "titleLine2": "когда мысли ходят по кругу",
    "lead": "Вы всё понимаете, но снова перечитываете переписку и прокручиваете разговоры. Привязанность не выключается по решению.",
    "sections": [
      {
        "heading": "Почему так больно",
        "paragraphs": [
          "Отношения были частью ежедневных привычек и образа будущего. Когда они исчезают, мозг ещё долго ищет человека там, где он был."
        ]
      },
      {
        "heading": "Что помогает самому",
        "bullets": [
          "Убрать с глаз напоминания и не проверять страницы.",
          "Вернуть сон, еду и движение.",
          "Говорить с людьми, которым доверяете.",
          "Записывать то, что хотелось бы сказать, не отправляя."
        ]
      },
      {
        "heading": "Чем помогает гипнотерапия",
        "paragraphs": [
          "Даём место чувствам, завершаем в воображении незаконченные разговоры, работаем с виной и убеждением «со мной что-то не так». Цель — не забыть, а перестать жить в прошлом."
        ]
      },
      {
        "heading": "Чего гипноз не делает",
        "paragraphs": [
          "Он не возвращает человека и не влияет на его решения. Если было насилие или угрозы, сначала позаботьтесь о безопасности."
        ]
      }
    ],
    "faq": [
      {
        "q": "Исчезнут ли воспоминания?",
        "a": "Нет. Обычно цель — чтобы они перестали так сильно болеть."
      },
      {
        "q": "Когда стоит обратиться?",
        "a": "Если неделями не можете спать или работать. При мыслях о самоубийстве сразу ищите неотложную помощь."
      }
    ],
    "disclaimer": "Материал информационный и не является медицинским советом. Гипнотерапия не заменяет врача; назначения лекарств меняет только врач. Результат у каждого свой.",
    "cta": {
      "title": "Хотите разобрать вашу ситуацию?",
      "text": "Первый разговор на 30 минут бесплатный. Напишите слово «Перезапуск» и коротко опишите, что беспокоит.",
      "button": "Написать в Telegram"
    }
  },
  en: {
    "metaTitle": "Getting Over a Breakup: How Hypnotherapy Can Help | kolomoitsev.com",
    "metaDescription": "Getting over a breakup: why thoughts go in circles, what you can do yourself and when to see a hypnotherapist.",
    "breadcrumb": "After a breakup",
    "titleLine1": "After a breakup:",
    "titleLine2": "when thoughts go in circles",
    "lead": "You understand everything, yet you reread the messages and replay the conversations. Attachment does not switch off on command.",
    "sections": [
      {
        "heading": "Why it hurts so much",
        "paragraphs": [
          "The relationship was part of daily habits and your picture of the future. When it goes, the brain keeps looking for the person where they used to be."
        ]
      },
      {
        "heading": "What you can do yourself",
        "bullets": [
          "Put reminders out of sight and stop checking their pages.",
          "Bring back sleep, food and movement.",
          "Talk to people you trust.",
          "Write what you want to say, without sending it."
        ]
      },
      {
        "heading": "How hypnotherapy helps",
        "paragraphs": [
          "We make room for the feelings, finish unfinished conversations in imagination, and work with guilt and the belief that something is wrong with you. The aim is not to forget but to stop living in the past."
        ]
      },
      {
        "heading": "What hypnosis does not do",
        "paragraphs": [
          "It does not bring a person back or influence their decisions. If there was violence or threats, take care of safety first."
        ]
      }
    ],
    "faq": [
      {
        "q": "Will the memories disappear?",
        "a": "No. Usually the aim is that they stop hurting so much."
      },
      {
        "q": "When should I seek help?",
        "a": "If you cannot sleep or work for weeks. With thoughts of suicide, get emergency help immediately."
      }
    ],
    "disclaimer": "This article is for information only and is not medical advice. Hypnotherapy does not replace a doctor; only a doctor changes medication. Results differ from person to person.",
    "cta": {
      "title": "Want to talk through your situation?",
      "text": "The first 30-minute conversation is free. Send the word “Restart” and describe briefly what bothers you.",
      "button": "Message on Telegram"
    }
  },
};

export function generateStaticParams() { return LOCALES.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return articleMetadata(locale, meta, content[locale]);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ArticleLayout locale={locale} meta={meta} t={content[locale]} />;
}
