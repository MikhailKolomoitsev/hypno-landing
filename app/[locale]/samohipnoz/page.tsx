import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleLayout, { articleMetadata, type ArticleContent } from '../components/ArticleLayout';
import { ARTICLES, LOCALES, isLocale, type Locale } from '../../../lib/articles';

const SLUG = 'samohipnoz';
const meta = ARTICLES.find((a) => a.slug === SLUG)!;

const content: Record<Locale, ArticleContent> = {
  uk: {
    "metaTitle": "Самогіпноз для спокою: проста вправа на 5 хвилин | kolomoitsev.com",
    "metaDescription": "Самогіпноз для початківців: вправа на 5 хвилин для спокою, правила безпеки і коли самодопомоги недостатньо.",
    "breadcrumb": "Самогіпноз",
    "titleLine1": "Самогіпноз для спокою:",
    "titleLine2": "вправа на 5 хвилин",
    "lead": "Це не заміна терапії, а спосіб трохи знизити напругу власними силами.",
    "sections": [
      {
        "heading": "Перед початком",
        "paragraphs": [
          "Сядьте зручно там, де безпечно заплющити очі. Не робіть вправу за кермом і біля техніки."
        ]
      },
      {
        "heading": "Вправа",
        "bullets": [
          "Подивіться в одну точку і зробіть три повільні вдихи з довшим видихом.",
          "Заплющте очі й пройдіть увагою від лоба до стоп, відпускаючи напругу.",
          "Порахуйте від десяти до одного, з кожним числом уявляючи крок униз сходами.",
          "Двічі-тричі повторіть коротку фразу, в яку можете повірити: «Зараз мені можна відпочити».",
          "Порахуйте від одного до п’яти й відкрийте очі."
        ]
      },
      {
        "heading": "Як зробити це звичкою",
        "paragraphs": [
          "Повторюйте щодня в один і той самий час протягом тижня-двох. Оцінюйте напругу до і після за шкалою від 0 до 10, щоб бачити, чи вам це допомагає."
        ]
      },
      {
        "heading": "Коли цього мало",
        "paragraphs": [
          "Якщо тривога заважає спати чи працювати, бувають панічні атаки або погіршується настрій, зверніться до спеціаліста. Думки про самогубство — привід для невідкладної допомоги."
        ]
      }
    ],
    "faq": [
      {
        "q": "Чи можна заснути під час вправи?",
        "a": "Так, і перед сном це нормально. Якщо вам треба бути бадьорим, поставте тихий будильник."
      },
      {
        "q": "Мені стало неприємно — що робити?",
        "a": "Відкрийте очі, озирніться, назвіть кілька речей навколо і припиніть вправу."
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
    "metaTitle": "Самогипноз для спокойствия: простое упражнение на 5 минут | kolomoitsev.com",
    "metaDescription": "Самогипноз для начинающих: упражнение на 5 минут для спокойствия, правила безопасности и когда самопомощи недостаточно.",
    "breadcrumb": "Самогипноз",
    "titleLine1": "Самогипноз для спокойствия:",
    "titleLine2": "упражнение на 5 минут",
    "lead": "Это не замена терапии, а способ немного снизить напряжение своими силами.",
    "sections": [
      {
        "heading": "Перед началом",
        "paragraphs": [
          "Сядьте удобно там, где безопасно закрыть глаза. Не делайте упражнение за рулём и рядом с техникой."
        ]
      },
      {
        "heading": "Упражнение",
        "bullets": [
          "Посмотрите в одну точку и сделайте три медленных вдоха с более долгим выдохом.",
          "Закройте глаза и пройдите вниманием от лба до стоп, отпуская напряжение.",
          "Посчитайте от десяти до одного, с каждым числом представляя шаг вниз по лестнице.",
          "Два-три раза повторите короткую фразу, в которую можете поверить: «Сейчас мне можно отдохнуть».",
          "Посчитайте от одного до пяти и откройте глаза."
        ]
      },
      {
        "heading": "Как сделать это привычкой",
        "paragraphs": [
          "Повторяйте каждый день в одно и то же время неделю-две. Оценивайте напряжение до и после по шкале от 0 до 10, чтобы видеть, помогает ли вам это."
        ]
      },
      {
        "heading": "Когда этого мало",
        "paragraphs": [
          "Если тревога мешает спать или работать, бывают панические атаки или ухудшается настроение, обратитесь к специалисту. Мысли о самоубийстве — повод для неотложной помощи."
        ]
      }
    ],
    "faq": [
      {
        "q": "Можно ли уснуть во время упражнения?",
        "a": "Да, и перед сном это нормально. Если нужно оставаться бодрым, поставьте тихий будильник."
      },
      {
        "q": "Мне стало неприятно — что делать?",
        "a": "Откройте глаза, оглянитесь, назовите несколько вещей вокруг и прекратите упражнение."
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
    "metaTitle": "Self-Hypnosis for Calm: A Simple 5-Minute Exercise | kolomoitsev.com",
    "metaDescription": "Self-hypnosis for beginners: a 5-minute calming exercise, safety rules and when self-help is not enough.",
    "breadcrumb": "Self-hypnosis",
    "titleLine1": "Self-hypnosis for calm:",
    "titleLine2": "a 5-minute exercise",
    "lead": "It does not replace therapy; it is a way to lower tension a little on your own.",
    "sections": [
      {
        "heading": "Before you start",
        "paragraphs": [
          "Sit comfortably where it is safe to close your eyes. Never do this while driving or near machinery."
        ]
      },
      {
        "heading": "The exercise",
        "bullets": [
          "Look at one point and take three slow breaths with a longer exhale.",
          "Close your eyes and move your attention from forehead to feet, letting tension go.",
          "Count from ten down to one, picturing a step down a staircase with each number.",
          "Repeat two or three times a short phrase you can believe: “Right now I am allowed to rest.”",
          "Count from one to five and open your eyes."
        ]
      },
      {
        "heading": "Making it a habit",
        "paragraphs": [
          "Repeat at the same time daily for a week or two. Rate your tension from 0 to 10 before and after to see whether it helps you."
        ]
      },
      {
        "heading": "When it is not enough",
        "paragraphs": [
          "If anxiety disrupts sleep or work, you have panic attacks or your mood is getting worse, see a specialist. Thoughts of suicide call for emergency help."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I fall asleep during it?",
        "a": "Yes, and before bed that is fine. If you need to stay alert, set a gentle alarm."
      },
      {
        "q": "It felt unpleasant. What now?",
        "a": "Open your eyes, look around, name a few things you see and stop the exercise."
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
