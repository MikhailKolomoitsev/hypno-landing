import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceShell, { CODE_WORD, CtaText, serviceMetadata } from '../components/ServiceShell';
import { LOCALES, isLocale, type Locale } from '../../../lib/articles';
import { Block, CheckList, Stats, Steps } from '../components/blocks';

const SLUG = 'hipnoterapevt-onlayn';

const content = {
  uk: {
    metaTitle: 'Робота з підсвідомістю онлайн — Михайло Коломийцев | kolomoitsev.com',
    metaDescription: 'Глибинна робота з підсвідомістю в стані гіпнозу: сесії через Zoom без виїзду. 100+ клієнтів з 12 країн. Той самий результат, що й очно. Запис у Telegram.',
    breadcrumb: 'Онлайн-сесії',
    title1: 'Робота з підсвідомістю онлайн —', title2: 'сесії без виїзду',
    lead: 'Сесія по відеозв\'язку — це та ж сама робота, тільки без потреби кудись їхати. Результат не залежить від того, де ви живете: великому місті чи маленькому містечку з не дуже швидким інтернетом.',
    stats: [{ value: '100+', label: 'онлайн-клієнтів' }, { value: '12', label: 'країн світу' }, { value: '30', label: 'хв безкоштовно' }],
    whyTitle: 'Чому онлайн — це так само ефективно?',
    why1: 'Робота в гіпнозі йде через голос і спрямовану увагу, а не через фізичний дотик чи присутність в одній кімнаті. Тому якісні навушники й стабільний відеозв\'язок дають практично той самий ефект, що й очна зустріч — за роки роботи онлайн я не помітив суттєвої різниці в результатах.',
    why2: 'Головна умова з мого боку проста: тихе місце на 60–90 хвилин, де вас точно ніхто не відволікатиме.',
    howTitle: 'Як проходить онлайн-сесія?',
    steps: [
      { title: 'Первинна консультація (безкоштовно)', text: 'Обговорюємо ваш запит, я пояснюю метод і відповідаю на запитання. 20–30 хвилин у Telegram або Zoom.' },
      { title: 'Підготовка', text: 'Ви знаходите тихе зручне місце, надягаєте навушники та підключаєтесь у призначений час.' },
      { title: 'Сесія', text: 'Повноцінна сесія через Zoom тривалістю 60–90 хвилин. Ви в повній свідомості та контролі.' },
      { title: 'Інтеграція', text: 'Після сесії обговорюємо досвід і закріплюємо результат. Я на зв\'язку між зустрічами.' },
    ],
    helpTitle: 'З чим можна прийти на онлайн-сесію?',
    help: ['Тривога та панічні атаки', 'Страхи та фобії', 'Прокрастинація та блоки', 'Куріння та залежності', 'Зайва вага та харчові звички', 'Психосоматика', 'Низька самооцінка', 'Регресивний гіпноз'],
    needTitle: 'Що потрібно для онлайн-сесії?',
    need: ['Ноутбук, планшет або телефон з камерою', 'Навушники (бажано)', 'Тихе місце без зайвих людей', 'Зручне крісло або ліжко — де ви можете розслабитися', 'Zoom або Telegram (є у телефоні)'],
    ctaTitle: 'Готові спробувати?', ctaBefore: 'Напишіть кодове слово', ctaAfter: '— і я проведу безкоштовну 30-хвилинну консультацію',
    note: 'Глибинна робота з підсвідомістю · Михайло Коломийцев · kolomoitsev.com',
  },
  ru: {
    metaTitle: 'Работа с подсознанием онлайн — Михаил Коломойцев | kolomoitsev.com',
    metaDescription: 'Глубинная работа с подсознанием в состоянии гипноза: сессии через Zoom без выезда. 100+ клиентов из 12 стран. Тот же результат, что и очно. Запись в Telegram.',
    breadcrumb: 'Онлайн-сессии',
    title1: 'Работа с подсознанием онлайн —', title2: 'сессии без выезда',
    lead: 'Сессия по видеосвязи — это та же работа, только без необходимости куда-то ехать. Результат не зависит от того, где вы живёте: в большом городе или маленьком городке с не очень быстрым интернетом.',
    stats: [{ value: '100+', label: 'онлайн-клиентов' }, { value: '12', label: 'стран мира' }, { value: '30', label: 'мин бесплатно' }],
    whyTitle: 'Почему онлайн — это так же эффективно?',
    why1: 'Работа в гипнозе идёт через голос и направленное внимание, а не через физическое прикосновение или присутствие в одной комнате. Поэтому качественные наушники и стабильная видеосвязь дают практически тот же эффект, что и очная встреча — за годы работы онлайн я не заметил существенной разницы в результатах.',
    why2: 'Главное условие с моей стороны простое: тихое место на 60–90 минут, где вас точно никто не отвлечёт.',
    howTitle: 'Как проходит онлайн-сессия?',
    steps: [
      { title: 'Первичная консультация (бесплатно)', text: 'Обсуждаем ваш запрос, я объясняю метод и отвечаю на вопросы. 20–30 минут в Telegram или Zoom.' },
      { title: 'Подготовка', text: 'Вы находите тихое удобное место, надеваете наушники и подключаетесь в назначенное время.' },
      { title: 'Сессия', text: 'Полноценная сессия через Zoom длительностью 60–90 минут. Вы в полном сознании и контроле.' },
      { title: 'Интеграция', text: 'После сессии обсуждаем опыт и закрепляем результат. Я на связи между встречами.' },
    ],
    helpTitle: 'С чем можно прийти на онлайн-сессию?',
    help: ['Тревога и панические атаки', 'Страхи и фобии', 'Прокрастинация и блоки', 'Курение и зависимости', 'Лишний вес и пищевые привычки', 'Психосоматика', 'Низкая самооценка', 'Регрессивный гипноз'],
    needTitle: 'Что нужно для онлайн-сессии?',
    need: ['Ноутбук, планшет или телефон с камерой', 'Наушники (желательно)', 'Тихое место без посторонних', 'Удобное кресло или кровать — где вы можете расслабиться', 'Zoom или Telegram (есть в телефоне)'],
    ctaTitle: 'Готовы попробовать?', ctaBefore: 'Напишите кодовое слово', ctaAfter: '— и я проведу бесплатную 30-минутную консультацию',
    note: 'Глубинная работа с подсознанием · Михаил Коломойцев · kolomoitsev.com',
  },
  en: {
    metaTitle: 'Online Subconscious Work — Mykhailo Kolomoitsev | kolomoitsev.com',
    metaDescription: 'Deep subconscious work under hypnosis: Zoom sessions from anywhere. 100+ clients in 12 countries. The same results as in person. Book via Telegram.',
    breadcrumb: 'Online sessions',
    title1: 'Subconscious work online —', title2: 'sessions without travel',
    lead: 'A video session is the same work, just without the need to go anywhere. The result does not depend on where you live: a big city or a small town with so-so internet.',
    stats: [{ value: '100+', label: 'online clients' }, { value: '12', label: 'countries' }, { value: '30', label: 'min free' }],
    whyTitle: 'Why online is just as effective',
    why1: 'Work under hypnosis goes through voice and directed attention, not through physical touch or being in the same room. So good headphones and a stable video connection give practically the same effect as meeting in person; over years of working online I have not seen a meaningful difference in results.',
    why2: 'My one condition is simple: a quiet place for 60–90 minutes where nobody will interrupt you.',
    howTitle: 'How an online session works',
    steps: [
      { title: 'Initial consultation (free)', text: 'We discuss your request, I explain the method and answer your questions. 20–30 minutes on Telegram or Zoom.' },
      { title: 'Preparation', text: 'You find a quiet, comfortable spot, put on headphones and join at the agreed time.' },
      { title: 'Session', text: 'A full session over Zoom, 60–90 minutes. You remain fully aware and in control.' },
      { title: 'Integration', text: 'After the session we discuss the experience and anchor the result. I stay in touch between meetings.' },
    ],
    helpTitle: 'What you can bring to an online session',
    help: ['Anxiety and panic attacks', 'Fears and phobias', 'Procrastination and blocks', 'Smoking and addictions', 'Excess weight and eating habits', 'Psychosomatic symptoms', 'Low self-esteem', 'Regression hypnosis'],
    needTitle: 'What you need for an online session',
    need: ['A laptop, tablet or phone with a camera', 'Headphones (recommended)', 'A quiet place with no one around', 'A comfortable chair or bed where you can relax', 'Zoom or Telegram (already on your phone)'],
    ctaTitle: 'Ready to try?', ctaBefore: 'Message me the code word', ctaAfter: 'and I will give you a free 30-minute consultation',
    note: 'Deep subconscious work · Mykhailo Kolomoitsev · kolomoitsev.com',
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
      cta={{ title: t.ctaTitle, text: <CtaText before={t.ctaBefore} locale={locale} after={t.ctaAfter} />, button: CODE_WORD[locale].button, note: t.note }}
    >
      <Stats items={t.stats} />
      <div className="space-y-12 leading-relaxed">
        <Block title={t.whyTitle}><p>{t.why1}</p><p className="mt-4">{t.why2}</p></Block>
        <Block title={t.howTitle}><Steps items={t.steps} /></Block>
        <Block title={t.helpTitle}><CheckList columns items={t.help} /></Block>
        <Block title={t.needTitle}><CheckList items={t.need} /></Block>
      </div>
    </ServiceShell>
  );
}
