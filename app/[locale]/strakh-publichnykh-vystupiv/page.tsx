import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout, { articleMetadata, type ArticleContent } from '../components/ArticleLayout';
import { ARTICLES, LOCALES, isLocale, type Locale } from '../../../lib/articles';

const SLUG = 'strakh-publichnykh-vystupiv';
const meta = ARTICLES.find((a) => a.slug === SLUG)!;

const content: Record<Locale, ArticleContent> = {
  uk: {
    "metaTitle": "Страх публічних виступів: як із ним працює гіпнотерапія | kolomoitsev.com",
    "metaDescription": "Страх виступати перед людьми: чому тіло реагує так сильно, як допомагає гіпнотерапія і що спробувати перед виступом.",
    "breadcrumb": "Страх виступів",
    "titleLine1": "Страх публічних виступів:",
    "titleLine2": "коли голос зникає",
    "lead": "Ви знаєте матеріал, але перед аудиторією серце калатає, а думки розбігаються. Це реакція захисту, а не брак здібностей.",
    "sections": [
      {
        "heading": "Чому так відбувається",
        "paragraphs": [
          "Мозок сприймає оцінку інших як загрозу і вмикає реакцію «бий або тікай». Часто за цим стоїть давній досвід: невдала відповідь біля дошки, насмішка, різка критика."
        ]
      },
      {
        "heading": "Як працює гіпнотерапія",
        "paragraphs": [
          "У розмові знаходимо, чого саме ви боїтеся. У трансі репетируємо виступ у спокійному стані, переглядаємо давні епізоди й підбираємо сигнал, яким можна повернути собі опору."
        ]
      },
      {
        "heading": "Що спробувати вже зараз",
        "bullets": [
          "Подовжений видих кілька разів перед виходом.",
          "Вивчити напам’ять тільки перші два речення.",
          "Дивитися на одну доброзичливу людину, а не на весь зал.",
          "Репетирувати вголос і стоячи."
        ]
      },
      {
        "heading": "Чого не обіцяємо",
        "paragraphs": [
          "Хвилювання може не зникнути повністю, і це нормально. Мета — щоб воно не керувало вами."
        ]
      }
    ],
    "faq": [
      {
        "q": "Скільки потрібно зустрічей?",
        "a": "Для конкретного страху орієнтир — 6–8 сеансів, але це залежить від людини."
      },
      {
        "q": "Чи допоможе це перед співбесідою або іспитом?",
        "a": "Принцип той самий: працюємо з реакцією на оцінку."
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
    "metaTitle": "Страх публичных выступлений: как с ним работает гипнотерапия | kolomoitsev.com",
    "metaDescription": "Страх выступать перед людьми: почему тело реагирует так сильно, как помогает гипнотерапия и что попробовать перед выступлением.",
    "breadcrumb": "Страх выступлений",
    "titleLine1": "Страх публичных выступлений:",
    "titleLine2": "когда пропадает голос",
    "lead": "Вы знаете материал, но перед аудиторией сердце колотится, а мысли разбегаются. Это защитная реакция, а не недостаток способностей.",
    "sections": [
      {
        "heading": "Почему так происходит",
        "paragraphs": [
          "Мозг воспринимает оценку других как угрозу и включает реакцию «бей или беги». Часто за этим стоит давний опыт: неудачный ответ у доски, насмешка, резкая критика."
        ]
      },
      {
        "heading": "Как работает гипнотерапия",
        "paragraphs": [
          "В разговоре находим, чего именно вы боитесь. В трансе репетируем выступление в спокойном состоянии, пересматриваем давние эпизоды и подбираем сигнал, которым можно вернуть себе опору."
        ]
      },
      {
        "heading": "Что попробовать уже сейчас",
        "bullets": [
          "Удлинённый выдох несколько раз перед выходом.",
          "Выучить наизусть только первые два предложения.",
          "Смотреть на одного доброжелательного человека, а не на весь зал.",
          "Репетировать вслух и стоя."
        ]
      },
      {
        "heading": "Чего не обещаем",
        "paragraphs": [
          "Волнение может не исчезнуть полностью, и это нормально. Цель — чтобы оно не управляло вами."
        ]
      }
    ],
    "faq": [
      {
        "q": "Сколько нужно встреч?",
        "a": "Для конкретного страха ориентир — 6–8 сеансов, но это зависит от человека."
      },
      {
        "q": "Поможет ли это перед собеседованием или экзаменом?",
        "a": "Принцип тот же: работаем с реакцией на оценку."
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
    "metaTitle": "Fear of Public Speaking: How Hypnotherapy Works With It | kolomoitsev.com",
    "metaDescription": "Fear of speaking in front of people: why the body reacts so strongly, how hypnotherapy helps and what to try before a talk.",
    "breadcrumb": "Public speaking fear",
    "titleLine1": "Fear of public speaking:",
    "titleLine2": "when your voice disappears",
    "lead": "You know the material, yet in front of people your heart pounds and thoughts scatter. It is a protective reaction, not a lack of ability.",
    "sections": [
      {
        "heading": "Why it happens",
        "paragraphs": [
          "The brain treats being judged as a threat and switches on fight-or-flight. Often there is an old experience behind it: a bad answer in class, mockery, harsh criticism."
        ]
      },
      {
        "heading": "How hypnotherapy works",
        "paragraphs": [
          "In conversation we find what exactly you fear. In trance we rehearse the talk in a calm state, revisit old episodes and set up a cue that helps you regain your footing."
        ]
      },
      {
        "heading": "What to try now",
        "bullets": [
          "A few long exhales before you step up.",
          "Memorise only your first two sentences.",
          "Look at one friendly person, not the whole room.",
          "Rehearse aloud and standing."
        ]
      },
      {
        "heading": "What we do not promise",
        "paragraphs": [
          "Nerves may not vanish completely, and that is fine. The aim is that they no longer run you."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many meetings does it take?",
        "a": "For a specific fear the guide is 6–8 sessions, but it depends on the person."
      },
      {
        "q": "Does it help before an interview or exam?",
        "a": "Same principle: we work with the reaction to being judged."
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
