import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceShell, { CODE_WORD, CtaText, serviceMetadata } from '../components/ServiceShell';
import { LOCALES, isLocale, type Locale } from '../../../lib/articles';
import { Block, Cards, Note } from '../components/blocks';

const SLUG = 'skilky-seansi-hipnozu';

const content = {
  uk: {
    metaTitle: 'Скільки сеансів гіпнозу потрібно для результату? | kolomoitsev.com',
    metaDescription: 'Скільки сеансів гіпнозу потрібно залежно від запиту. Від 6 до 8 зустрічей для більшості проблем.',
    breadcrumb: 'Скільки сеансів гіпнозу',
    title1: 'Скільки сеансів гіпнозу', title2: 'потрібно для результату?',
    lead: 'Найчастіше запитують: «А якщо я прийду і нічого не відбудеться?». Відповідь чесна — результат залежить від людини. Зазвичай це 6–8 проробок, щоб закласти базу.',
    tableTitle: 'Кількість сеансів залежно від запиту',
    rows: [
      { problem: 'Куріння', sessions: '6–8 сеансів', note: 'Мета — повна відмова, без поступового скорочення' },
      { problem: 'Конкретна фобія (павуки, польоти, висота)', sessions: '6–8 сеансів', note: 'Чим чіткіше сформульований страх, тим швидший результат' },
      { problem: 'Панічні атаки та тривожність', sessions: '6–8 сеансів', note: 'Потребує роботи з першопричиною, яка може бути глибшою' },
      { problem: 'Прокрастинація та самосаботаж', sessions: '6–8 сеансів', note: 'Залежить від складності підсвідомих програм' },
      { problem: 'Зайва вага та харчова поведінка', sessions: '6–8 сеансів', note: 'Харчові звички формуються роками — потрібен час на перепрограмування' },
      { problem: 'Регресивний гіпноз', sessions: '6–8 сеансів', note: 'Кожна сесія — окрема робота, не обов\'язково пов\'язана з наступною' },
      { problem: 'Залежності (алкоголь, азартні ігри)', sessions: '6–8 сеансів', note: 'Складні випадки можуть потребувати більше — залежить від глибини проблеми' },
    ],
    factorsTitle: 'Що впливає на кількість сеансів?',
    factors: [
      { factor: 'Глибина проблеми', text: 'Страх, який з\'явився після однієї події, зазвичай минає швидше, ніж той, що формувався роками.' },
      { factor: 'Готовність до змін', text: 'Чим більше людина хоче змінитись і вірить у метод — тим швидший результат.' },
      { factor: 'Чіткість запиту', text: 'Конкретна проблема вирішується швидше, ніж розмите «хочу стати кращою версією себе».' },
      { factor: 'Глибина трансу', text: 'Деякі люди входять у глибший транс, що прискорює роботу. Але навіть легкий транс дає результат.' },
    ],
    guaranteeTitle: 'Повернення коштів',
    guarantee: 'Якщо після сесії ви не відчуєте жодних змін — я повертаю гроші повністю, без запитань. Гарантувати лікування чи однаковий результат для кожного неможливо.',
    oneTitle: 'Чи можна зробити одну сесію і зупинитись?',
    one: 'Так, цілком. Після першої зустрічі саме ви вирішуєте, чи йти далі. Я не продаю «пакети» і не вимагаю передоплати за кілька сесій наперед — кожна зустріч закрита сама по собі, зі своїм конкретним завданням.',
    ctaTitle: 'Дізнайтесь, скільки потрібно саме вам', ctaBefore: 'Напишіть кодове слово', ctaAfter: '— і я безкоштовно проконсультую по вашій ситуації',
  },
  ru: {
    metaTitle: 'Сколько сеансов гипноза нужно для результата? | kolomoitsev.com',
    metaDescription: 'Сколько сеансов гипноза нужно в зависимости от запроса. От 6 до 8 встреч для большинства проблем.',
    breadcrumb: 'Сколько сеансов гипноза',
    title1: 'Сколько сеансов гипноза', title2: 'нужно для результата?',
    lead: 'Чаще всего спрашивают: «А если я приду и ничего не произойдёт?». Ответ честный — результат зависит от человека. Обычно это 6–8 проработок, чтобы заложить базу.',
    tableTitle: 'Количество сеансов в зависимости от запроса',
    rows: [
      { problem: 'Курение', sessions: '6–8 сеансов', note: 'Цель — полный отказ, без постепенного сокращения' },
      { problem: 'Конкретная фобия (пауки, полёты, высота)', sessions: '6–8 сеансов', note: 'Чем чётче сформулирован страх, тем быстрее результат' },
      { problem: 'Панические атаки и тревожность', sessions: '6–8 сеансов', note: 'Требует работы с первопричиной, которая может быть глубже' },
      { problem: 'Прокрастинация и самосаботаж', sessions: '6–8 сеансов', note: 'Зависит от сложности подсознательных программ' },
      { problem: 'Лишний вес и пищевое поведение', sessions: '6–8 сеансов', note: 'Пищевые привычки формируются годами — нужно время на перепрограммирование' },
      { problem: 'Регрессивный гипноз', sessions: '6–8 сеансов', note: 'Каждая сессия — отдельная работа, не обязательно связанная со следующей' },
      { problem: 'Зависимости (алкоголь, азартные игры)', sessions: '6–8 сеансов', note: 'Сложные случаи могут требовать больше — зависит от глубины проблемы' },
    ],
    factorsTitle: 'Что влияет на количество сеансов?',
    factors: [
      { factor: 'Глубина проблемы', text: 'Страх, появившийся после одного события, обычно проходит быстрее, чем тот, что формировался годами.' },
      { factor: 'Готовность к изменениям', text: 'Чем больше человек хочет измениться и верит в метод — тем быстрее результат.' },
      { factor: 'Чёткость запроса', text: 'Конкретная проблема решается быстрее, чем размытое «хочу стать лучшей версией себя».' },
      { factor: 'Глубина транса', text: 'Некоторые люди входят в более глубокий транс, что ускоряет работу. Но даже лёгкий транс даёт результат.' },
    ],
    guaranteeTitle: 'Возврат денег',
    guarantee: 'Если после сессии вы не почувствуете никаких изменений — я возвращаю деньги полностью, без вопросов. Гарантировать излечение или одинаковый результат для каждого невозможно.',
    oneTitle: 'Можно ли сделать одну сессию и остановиться?',
    one: 'Да, вполне. После первой встречи именно вы решаете, идти ли дальше. Я не продаю «пакеты» и не требую предоплаты за несколько сессий вперёд — каждая встреча закрыта сама по себе, со своей конкретной задачей.',
    ctaTitle: 'Узнайте, сколько нужно именно вам', ctaBefore: 'Напишите кодовое слово', ctaAfter: '— и я бесплатно проконсультирую по вашей ситуации',
  },
  en: {
    metaTitle: 'How Many Hypnosis Sessions Do You Need for Results? | kolomoitsev.com',
    metaDescription: 'How many hypnosis sessions you need depending on the issue. 6 to 8 meetings for most problems.',
    breadcrumb: 'How many hypnosis sessions',
    title1: 'How Many Hypnosis Sessions', title2: 'do you need for results?',
    lead: 'The most common question: "What if I come and nothing happens?" The honest answer is that it depends on the person. It is usually 6–8 sessions to lay the foundation.',
    tableTitle: 'Number of sessions by issue',
    rows: [
      { problem: 'Smoking', sessions: '6–8 sessions', note: 'The aim is to stop completely, not to cut down' },
      { problem: 'Specific phobia (spiders, flying, heights)', sessions: '6–8 sessions', note: 'The more clearly the fear is defined, the faster the result' },
      { problem: 'Panic attacks and anxiety', sessions: '6–8 sessions', note: 'Requires work on the root cause, which may run deeper' },
      { problem: 'Procrastination and self-sabotage', sessions: '6–8 sessions', note: 'Depends on the complexity of the subconscious programs' },
      { problem: 'Excess weight and eating behavior', sessions: '6–8 sessions', note: 'Eating habits form over years; reprogramming takes time' },
      { problem: 'Regression hypnosis', sessions: '6–8 sessions', note: 'Each session is a self-contained piece of work, not necessarily linked to the next' },
      { problem: 'Addictions (alcohol, gambling)', sessions: '6–8 sessions', note: 'Complex cases may need more, depending on how deep the problem goes' },
    ],
    factorsTitle: 'What affects the number of sessions?',
    factors: [
      { factor: 'Depth of the problem', text: 'A fear that appeared after a single event usually resolves faster than one that formed over years.' },
      { factor: 'Readiness for change', text: 'The more a person wants to change and trusts the method, the faster the result.' },
      { factor: 'Clarity of the request', text: 'A specific problem is solved faster than a vague "I want to become a better version of myself".' },
      { factor: 'Depth of trance', text: 'Some people enter a deeper trance, which speeds up the work. But even a light trance produces results.' },
    ],
    guaranteeTitle: 'Refunds',
    guarantee: 'If you feel no change at all after a session, I refund the full amount, no questions asked. Nobody can guarantee a cure or the same result for everyone.',
    oneTitle: 'Can I do one session and stop?',
    one: 'Yes, absolutely. After the first meeting it is you who decides whether to continue. I do not sell "packages" or require prepayment for several sessions; each meeting is complete in itself, with its own concrete goal.',
    ctaTitle: 'Find out how many you need', ctaBefore: 'Message me the code word', ctaAfter: 'and I will give you a free consultation on your situation',
  },
} satisfies Record<Locale, unknown>;

export function generateStaticParams() { return LOCALES.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return serviceMetadata(locale, SLUG, content[locale].metaTitle, content[locale].metaDescription);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = content[locale];

  return (
    <ServiceShell
      locale={locale} slug={SLUG} breadcrumb={t.breadcrumb} serviceDescription={t.metaDescription}
      titleLine1={t.title1} titleLine2={t.title2} lead={t.lead}
      faq={[{ q: t.oneTitle, a: t.one }]}
      cta={{ title: t.ctaTitle, text: <CtaText before={t.ctaBefore} locale={locale} after={t.ctaAfter} />, button: CODE_WORD[locale].button }}
    >
      <div className="space-y-12 leading-relaxed">
        <Block title={t.tableTitle}><Cards columns={1} items={t.rows.map((r) => ({ title: `${r.problem} — ${r.sessions}`, text: r.note }))} /></Block>
        <Block title={t.factorsTitle}><Cards columns={1} items={t.factors.map((f) => ({ title: f.factor, text: f.text }))} /></Block>
        <Block title={t.guaranteeTitle}><Note>{t.guarantee}</Note></Block>
        <Block title={t.oneTitle}><p>{t.one}</p></Block>
      </div>
    </ServiceShell>
  );
}
