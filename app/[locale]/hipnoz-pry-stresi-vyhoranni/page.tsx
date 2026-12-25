import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout, { articleMetadata, type ArticleContent } from '../components/ArticleLayout';
import { ARTICLES, LOCALES, isLocale, type Locale } from '../../../lib/articles';

const SLUG = 'hipnoz-pry-stresi-vyhoranni';
const meta = ARTICLES.find((a) => a.slug === SLUG)!;

const content: Record<Locale, ArticleContent> = {
  uk: {
    "metaTitle": "Гіпноз при стресі та вигоранні: як відновити опору | kolomoitsev.com",
    "metaDescription": "Стрес і вигорання: як відрізнити від звичайної втоми, чим допомагає гіпнотерапія і коли потрібен лікар.",
    "breadcrumb": "Стрес і вигорання",
    "titleLine1": "Стрес і вигорання:",
    "titleLine2": "коли відпочинок не відновлює",
    "lead": "Вихідні минули, а сил немає. Робота, яка подобалася, викликає байдужість або роздратування.",
    "sections": [
      {
        "heading": "На що звернути увагу",
        "bullets": [
          "Втома вже зранку.",
          "Відстороненість від роботи та людей.",
          "Відчуття, що все даремно.",
          "Порушений сон і напруга в тілі.",
          "Важко зупинитися, навіть коли можна."
        ]
      },
      {
        "heading": "Спершу виключіть інше",
        "paragraphs": [
          "Схоже виглядають анемія, порушення щитоподібної залози, депресія та інші стани. Якщо втома триває тижнями, почніть із лікаря."
        ]
      },
      {
        "heading": "Чим допомагає гіпнотерапія",
        "paragraphs": [
          "Працюємо з тим, що не дає зупинитися: «я мушу», страхом підвести, звичкою тримати все під контролем. Вчимося перемикати тіло з напруги у відпочинок."
        ]
      },
      {
        "heading": "Що залежить не тільки від голови",
        "paragraphs": [
          "Якщо навантаження нестерпне, жодна техніка не замінить зміни умов: меж, графіка, інколи роботи."
        ]
      }
    ],
    "faq": [
      {
        "q": "Чи можна обійтися без відпустки?",
        "a": "Інколи так, але гіпноз не є способом витримувати ще більше."
      },
      {
        "q": "Як швидко стане легше?",
        "a": "Це залежить від причин та умов. Орієнтир обговорюємо після першої розмови."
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
    "metaTitle": "Гипноз при стрессе и выгорании: как вернуть опору | kolomoitsev.com",
    "metaDescription": "Стресс и выгорание: как отличить от обычной усталости, чем помогает гипнотерапия и когда нужен врач.",
    "breadcrumb": "Стресс и выгорание",
    "titleLine1": "Стресс и выгорание:",
    "titleLine2": "когда отдых не восстанавливает",
    "lead": "Выходные прошли, а сил нет. Работа, которая нравилась, вызывает безразличие или раздражение.",
    "sections": [
      {
        "heading": "На что обратить внимание",
        "bullets": [
          "Усталость уже с утра.",
          "Отстранённость от работы и людей.",
          "Ощущение, что всё напрасно.",
          "Нарушенный сон и напряжение в теле.",
          "Трудно остановиться, даже когда можно."
        ]
      },
      {
        "heading": "Сначала исключите другое",
        "paragraphs": [
          "Похоже выглядят анемия, нарушения щитовидной железы, депрессия и другие состояния. Если усталость длится неделями, начните с врача."
        ]
      },
      {
        "heading": "Чем помогает гипнотерапия",
        "paragraphs": [
          "Работаем с тем, что не даёт остановиться: «я должен», страхом подвести, привычкой всё контролировать. Учимся переключать тело из напряжения в отдых."
        ]
      },
      {
        "heading": "Что зависит не только от головы",
        "paragraphs": [
          "Если нагрузка невыносима, никакая техника не заменит изменения условий: границ, графика, иногда работы."
        ]
      }
    ],
    "faq": [
      {
        "q": "Можно ли обойтись без отпуска?",
        "a": "Иногда да, но гипноз не способ выдерживать ещё больше."
      },
      {
        "q": "Как быстро станет легче?",
        "a": "Это зависит от причин и условий. Ориентир обсуждаем после первого разговора."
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
    "metaTitle": "Hypnosis for Stress and Burnout: Finding Your Footing Again | kolomoitsev.com",
    "metaDescription": "Stress and burnout: how it differs from ordinary tiredness, how hypnotherapy helps and when you need a doctor.",
    "breadcrumb": "Stress and burnout",
    "titleLine1": "Stress and burnout:",
    "titleLine2": "when rest does not restore",
    "lead": "The weekend is over and you still have no energy. Work you used to like now leaves you numb or irritated.",
    "sections": [
      {
        "heading": "What to watch for",
        "bullets": [
          "Tired from the morning.",
          "Detached from work and people.",
          "A sense that nothing matters.",
          "Disrupted sleep and body tension.",
          "Hard to stop even when you can."
        ]
      },
      {
        "heading": "Rule out other causes first",
        "paragraphs": [
          "Anaemia, thyroid problems, depression and other conditions can look similar. If tiredness lasts for weeks, start with a doctor."
        ]
      },
      {
        "heading": "How hypnotherapy helps",
        "paragraphs": [
          "We work with what keeps you from stopping: “I must”, fear of letting people down, the habit of controlling everything. You practise shifting the body from tension to rest."
        ]
      },
      {
        "heading": "What is not only in your head",
        "paragraphs": [
          "If the workload is unbearable, no technique replaces changing conditions: boundaries, schedule, sometimes the job."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I do without a break from work?",
        "a": "Sometimes, but hypnosis is not a way to endure even more."
      },
      {
        "q": "How soon will it get easier?",
        "a": "It depends on causes and conditions. We discuss a guide after the first conversation."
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
