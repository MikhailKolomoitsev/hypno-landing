import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout, { articleMetadata, type ArticleContent } from '../components/ArticleLayout';
import { ARTICLES, LOCALES, isLocale, type Locale } from '../../../lib/articles';

const SLUG = 'pershyy-seans-hipnozu';
const meta = ARTICLES.find((a) => a.slug === SLUG)!;

const content: Record<Locale, ArticleContent> = {
  uk: {
    "metaTitle": "Перший сеанс гіпнозу: як підготуватися і що буде | kolomoitsev.com",
    "metaDescription": "Перший сеанс гіпнотерапії: як проходить, як підготуватися до онлайн-зустрічі, що сказати спеціалісту і чого не чекати.",
    "breadcrumb": "Перший сеанс",
    "titleLine1": "Перший сеанс гіпнозу:",
    "titleLine2": "що буде і як підготуватися",
    "lead": "Перед першою зустріччю хвилюватися нормально. Коли знаєш порядок дій, розслабитися набагато легше.",
    "sections": [
      {
        "heading": "Спочатку розмова",
        "paragraphs": [
          "Ви розповідаєте, що турбує, коли це почалося і що вже пробували. Спеціаліст уточнює, чи немає станів, за яких гіпноз не підходить, і пояснює, як проходитиме робота.",
          "Корисно заздалегідь відповісти собі на запитання: що має змінитися в повсякденному житті, щоб ви сказали «це допомогло»?"
        ]
      },
      {
        "heading": "Потім робота в трансі",
        "paragraphs": [
          "Транс схожий на глибоку зосередженість: ви чуєте голос, пам’ятаєте себе і можете в будь-який момент відкрити очі. Не треба «старатися відключитися» — достатньо виконувати прості пропозиції."
        ]
      },
      {
        "heading": "Як підготуватися вдома",
        "bullets": [
          "Тихе місце, де вас не переб’ють.",
          "Зручне крісло або ліжко і навушники.",
          "Заряджений пристрій і вимкнені сповіщення.",
          "Не приходьте після алкоголю.",
          "Список ліків і діагнозів, якщо вони є."
        ]
      },
      {
        "heading": "Після сеансу",
        "paragraphs": [
          "Хтось відчуває легкість, хтось втому, хтось поки нічого особливого. Поспостерігайте кілька днів за тим, як реагуєте у звичних ситуаціях, і запишіть зміни."
        ]
      }
    ],
    "faq": [
      {
        "q": "Що, якщо я не розслаблюся?",
        "a": "Це не провал. Глибина трансу в людей різна, а перша зустріч часто потрібна саме для знайомства з цим станом."
      },
      {
        "q": "Чи пам’ятатиму я сеанс?",
        "a": "Зазвичай так, хоча окремі деталі можуть забутися, як після звичайної довгої розмови."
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
    "metaTitle": "Первый сеанс гипноза: как подготовиться и что будет | kolomoitsev.com",
    "metaDescription": "Первый сеанс гипнотерапии: как проходит, как подготовиться к онлайн-встрече, что сказать специалисту и чего не ждать.",
    "breadcrumb": "Первый сеанс",
    "titleLine1": "Первый сеанс гипноза:",
    "titleLine2": "что будет и как подготовиться",
    "lead": "Перед первой встречей волноваться нормально. Когда знаешь порядок действий, расслабиться намного легче.",
    "sections": [
      {
        "heading": "Сначала разговор",
        "paragraphs": [
          "Вы рассказываете, что беспокоит, когда это началось и что уже пробовали. Специалист уточняет, нет ли состояний, при которых гипноз не подходит, и объясняет, как будет идти работа.",
          "Полезно заранее ответить себе: что должно измениться в повседневной жизни, чтобы вы сказали «это помогло»?"
        ]
      },
      {
        "heading": "Потом работа в трансе",
        "paragraphs": [
          "Транс похож на глубокую сосредоточенность: вы слышите голос, помните себя и можете в любой момент открыть глаза. Не нужно «стараться отключиться» — достаточно выполнять простые предложения."
        ]
      },
      {
        "heading": "Как подготовиться дома",
        "bullets": [
          "Тихое место, где вас не прервут.",
          "Удобное кресло или кровать и наушники.",
          "Заряженное устройство и выключенные уведомления.",
          "Не приходите после алкоголя.",
          "Список лекарств и диагнозов, если они есть."
        ]
      },
      {
        "heading": "После сеанса",
        "paragraphs": [
          "Кто-то чувствует лёгкость, кто-то усталость, кто-то пока ничего особенного. Понаблюдайте несколько дней за своими реакциями в привычных ситуациях и запишите изменения."
        ]
      }
    ],
    "faq": [
      {
        "q": "Что, если я не расслаблюсь?",
        "a": "Это не провал. Глубина транса у людей разная, а первая встреча часто нужна как раз для знакомства с этим состоянием."
      },
      {
        "q": "Буду ли я помнить сеанс?",
        "a": "Обычно да, хотя отдельные детали могут забыться, как после обычного долгого разговора."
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
    "metaTitle": "Your First Hypnosis Session: How to Prepare and What Happens | kolomoitsev.com",
    "metaDescription": "Your first hypnotherapy session: how it goes, how to prepare for an online meeting, what to tell the practitioner and what not to expect.",
    "breadcrumb": "First session",
    "titleLine1": "Your first hypnosis session:",
    "titleLine2": "what happens and how to prepare",
    "lead": "Feeling nervous before the first meeting is normal. Knowing the order of things makes it much easier to relax.",
    "sections": [
      {
        "heading": "First we talk",
        "paragraphs": [
          "You describe what bothers you, when it started and what you have tried. The practitioner checks for conditions where hypnosis is not suitable and explains how the work will go.",
          "It helps to ask yourself beforehand: what should change in daily life for you to say “this helped”?"
        ]
      },
      {
        "heading": "Then the trance work",
        "paragraphs": [
          "Trance resembles deep focus: you hear the voice, you know who you are and you can open your eyes at any moment. There is no need to “try to switch off”; following simple suggestions is enough."
        ]
      },
      {
        "heading": "How to prepare at home",
        "bullets": [
          "A quiet place where nobody interrupts.",
          "A comfortable chair or bed, and headphones.",
          "A charged device with notifications off.",
          "Do not join after drinking alcohol.",
          "A list of medicines and diagnoses, if you have any."
        ]
      },
      {
        "heading": "After the session",
        "paragraphs": [
          "Some people feel lighter, some tired, some nothing special yet. Watch your reactions in familiar situations for a few days and write down what changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What if I cannot relax?",
        "a": "That is not a failure. Trance depth varies, and the first meeting is often about getting to know the state."
      },
      {
        "q": "Will I remember the session?",
        "a": "Usually yes, although some details may fade, as after any long conversation."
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
