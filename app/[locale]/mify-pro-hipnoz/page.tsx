import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout, { articleMetadata, type ArticleContent } from '../components/ArticleLayout';
import { ARTICLES, LOCALES, isLocale, type Locale } from '../../../lib/articles';

const SLUG = 'mify-pro-hipnoz';
const meta = ARTICLES.find((a) => a.slug === SLUG)!;

const content: Record<Locale, ArticleContent> = {
  uk: {
    "metaTitle": "Міфи про гіпноз: що правда, а що з кіно | kolomoitsev.com",
    "metaDescription": "Міфи про гіпноз: чи можна втратити контроль, застрягти в трансі або видати таємниці. Спокійні пояснення без магії.",
    "breadcrumb": "Міфи про гіпноз",
    "titleLine1": "Міфи про гіпноз:",
    "titleLine2": "що правда, а що з кіно",
    "lead": "Більшість страхів перед гіпнозом прийшли зі сцени та фільмів. Терапевтична робота виглядає набагато спокійніше.",
    "sections": [
      {
        "heading": "«Мною будуть керувати»",
        "paragraphs": [
          "У терапевтичному трансі ви залишаєтеся учасником. Пропозицію, яка суперечить вашим цінностям, можна просто не прийняти або відкрити очі."
        ]
      },
      {
        "heading": "«Я можу не вийти з трансу»",
        "paragraphs": [
          "Транс — природний стан уваги. Якщо голос спеціаліста зникне, наприклад через зв’язок, ви відкриєте очі самі або ненадовго задрімаєте і прокинетеся."
        ]
      },
      {
        "heading": "«Гіпнозу піддаються тільки слабкі»",
        "paragraphs": [
          "Здатність входити в транс пов’язана з увагою та уявою, а не зі слабкою волею. Вона справді різна в різних людей."
        ]
      },
      {
        "heading": "«Один сеанс вирішує все»",
        "paragraphs": [
          "Іноді для вузького запиту вистачає однієї-двох зустрічей, але обіцяти це заздалегідь нечесно."
        ]
      },
      {
        "heading": "«У трансі згадується точна правда»",
        "paragraphs": [
          "Пам’ять не є відеозаписом. Образи, що з’являються в трансі, цінні для роботи з переживаннями, але не доводять, що події були саме такими."
        ]
      }
    ],
    "faq": [
      {
        "q": "Чи можу я видати таємницю?",
        "a": "Ви продовжуєте вирішувати, що казати. Гіпноз не є «сироваткою правди»."
      },
      {
        "q": "Кому гіпноз не підходить?",
        "a": "Зокрема при гострих психотичних станах, важкій депресії з думками про самогубство та важкій епілепсії. Тоді спершу потрібен лікар."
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
    "metaTitle": "Мифы о гипнозе: что правда, а что из кино | kolomoitsev.com",
    "metaDescription": "Мифы о гипнозе: можно ли потерять контроль, застрять в трансе или выдать тайны. Спокойные объяснения без магии.",
    "breadcrumb": "Мифы о гипнозе",
    "titleLine1": "Мифы о гипнозе:",
    "titleLine2": "что правда, а что из кино",
    "lead": "Большинство страхов перед гипнозом пришли со сцены и из фильмов. Терапевтическая работа выглядит гораздо спокойнее.",
    "sections": [
      {
        "heading": "«Мной будут управлять»",
        "paragraphs": [
          "В терапевтическом трансе вы остаётесь участником. Предложение, противоречащее вашим ценностям, можно просто не принять или открыть глаза."
        ]
      },
      {
        "heading": "«Я могу не выйти из транса»",
        "paragraphs": [
          "Транс — естественное состояние внимания. Если голос специалиста пропадёт, например из-за связи, вы откроете глаза сами или ненадолго задремлете и проснётесь."
        ]
      },
      {
        "heading": "«Гипнозу поддаются только слабые»",
        "paragraphs": [
          "Способность входить в транс связана с вниманием и воображением, а не со слабой волей. Она действительно разная у разных людей."
        ]
      },
      {
        "heading": "«Один сеанс решает всё»",
        "paragraphs": [
          "Иногда для узкого запроса хватает одной-двух встреч, но обещать это заранее нечестно."
        ]
      },
      {
        "heading": "«В трансе вспоминается точная правда»",
        "paragraphs": [
          "Память не видеозапись. Образы, возникающие в трансе, ценны для работы с переживаниями, но не доказывают, что события были именно такими."
        ]
      }
    ],
    "faq": [
      {
        "q": "Могу ли я выдать тайну?",
        "a": "Вы продолжаете решать, что говорить. Гипноз не «сыворотка правды»."
      },
      {
        "q": "Кому гипноз не подходит?",
        "a": "В частности при острых психотических состояниях, тяжёлой депрессии с мыслями о самоубийстве и тяжёлой эпилепсии. Тогда сначала нужен врач."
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
    "metaTitle": "Myths About Hypnosis: What Is True and What Comes From Films | kolomoitsev.com",
    "metaDescription": "Myths about hypnosis: can you lose control, get stuck in trance or reveal secrets? Calm explanations without magic.",
    "breadcrumb": "Hypnosis myths",
    "titleLine1": "Myths about hypnosis:",
    "titleLine2": "what is true and what is cinema",
    "lead": "Most fears about hypnosis come from stage shows and films. Therapeutic work looks far calmer.",
    "sections": [
      {
        "heading": "“Someone will control me”",
        "paragraphs": [
          "In therapeutic trance you remain a participant. You can simply not accept a suggestion that goes against your values, or open your eyes."
        ]
      },
      {
        "heading": "“I might not come out of trance”",
        "paragraphs": [
          "Trance is a natural state of attention. If the practitioner’s voice disappears, for example because of the connection, you open your eyes yourself or doze briefly and wake up."
        ]
      },
      {
        "heading": "“Only weak people can be hypnotised”",
        "paragraphs": [
          "The ability to enter trance is linked to attention and imagination, not weak will. It does vary between people."
        ]
      },
      {
        "heading": "“One session fixes everything”",
        "paragraphs": [
          "A narrow concern sometimes takes one or two meetings, but promising that in advance would not be honest."
        ]
      },
      {
        "heading": "“Trance brings back the exact truth”",
        "paragraphs": [
          "Memory is not a video recording. Images that appear in trance are useful for working with experiences, but do not prove events happened that way."
        ]
      }
    ],
    "faq": [
      {
        "q": "Could I reveal a secret?",
        "a": "You still decide what to say. Hypnosis is not a truth serum."
      },
      {
        "q": "Who is hypnosis not suitable for?",
        "a": "Among others, people in acute psychotic states, with severe depression and suicidal thoughts, or with severe epilepsy. A doctor comes first."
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
