import type { Locale } from './articles';

/** Home page blocks. Session ranges mirror the table on /skilky-seansi-hipnozu — change them together. */
export const TOPICS: { slug: string; title: Record<Locale, string>; sessions: Record<Locale, string> }[] = [
  { slug: 'hipnoz-vid-tryvohy-panichni-ataky', title: { uk: 'Тривога та панічні атаки', ru: 'Тревога и панические атаки', en: 'Anxiety and panic attacks' }, sessions: { uk: 'орієнтовно 3–5 сеансів', ru: 'ориентировочно 3–5 сеансов', en: 'roughly 3–5 sessions' } },
  { slug: 'hipnoz-vid-fobiy', title: { uk: 'Фобія або конкретний страх', ru: 'Фобия или конкретный страх', en: 'A phobia or specific fear' }, sessions: { uk: 'орієнтовно 1–3 сеанси', ru: 'ориентировочно 1–3 сеанса', en: 'roughly 1–3 sessions' } },
  { slug: 'hipnoz-kynuty-palyty', title: { uk: 'Куріння', ru: 'Курение', en: 'Smoking' }, sessions: { uk: 'орієнтовно 1–2 сеанси', ru: 'ориентировочно 1–2 сеанса', en: 'roughly 1–2 sessions' } },
  { slug: 'hipnoz-vid-prokrastynatsiyi', title: { uk: 'Прокрастинація та самосаботаж', ru: 'Прокрастинация и самосаботаж', en: 'Procrastination and self-sabotage' }, sessions: { uk: 'орієнтовно 2–4 сеанси', ru: 'ориентировочно 2–4 сеанса', en: 'roughly 2–4 sessions' } },
  { slug: 'hipnoz-dlya-schudnennya', title: { uk: 'Вага та харчова поведінка', ru: 'Вес и пищевое поведение', en: 'Weight and eating habits' }, sessions: { uk: 'орієнтовно 3–6 сеансів', ru: 'ориентировочно 3–6 сеансов', en: 'roughly 3–6 sessions' } },
  { slug: 'hipnoz-vid-zalezhnostey', title: { uk: 'Залежності', ru: 'Зависимости', en: 'Addictions' }, sessions: { uk: 'орієнтовно 4–8 сеансів, за потреби разом із лікарем', ru: 'ориентировочно 4–8 сеансов, при необходимости вместе с врачом', en: 'roughly 4–8 sessions, alongside a doctor when needed' } },
];

export const HOME: Record<Locale, {
  stats: { value: string; label: string }[];
  topics: { label: string; title: string; desc: string };
  tried: { label: string; title: string; items: { title: string; text: string }[] };
  fit: string;
}> = {
  uk: {
    stats: [{ value: '30 хв', label: 'перша розмова безкоштовно' }, { value: '12', label: 'країн, звідки клієнти' }, { value: '11', label: 'відеовідгуків' }],
    topics: { label: 'З чим працюю', title: 'Знайдіть свій запит', desc: 'Кількість сеансів — орієнтир, а не обіцянка: вона залежить від людини та глибини проблеми.' },
    tried: { label: 'Чому не виходило', title: 'Ви вже щось пробували?', items: [
      { title: 'Силу волі', text: 'Воля тримає, поки є сили. Звичка чи страх спрацьовують автоматично, тому після втоми чи стресу все повертається.' },
      { title: 'Зрозуміти причину', text: 'Можна чудово все розуміти й реагувати так само. У трансі ми працюємо не лише з поясненням, а й з самою реакцією.' },
      { title: 'Афірмації та книжки', text: 'Фраза, в яку ви не вірите, викликає внутрішню суперечку. Спершу варто знайти, що саме заперечує.' },
      { title: 'Лікування в лікаря', text: 'Не кидайте його. Гіпнотерапія може доповнювати лікування, а призначення змінює лише лікар.' },
    ] },
    fit: 'Якщо на розмові побачу, що не зможу допомогти, скажу прямо й пораджу, до кого звернутися.',
  },
  ru: {
    stats: [{ value: '30 мин', label: 'первый разговор бесплатно' }, { value: '12', label: 'стран, откуда клиенты' }, { value: '11', label: 'видеоотзывов' }],
    topics: { label: 'С чем работаю', title: 'Найдите свой запрос', desc: 'Количество сеансов — ориентир, а не обещание: оно зависит от человека и глубины проблемы.' },
    tried: { label: 'Почему не получалось', title: 'Вы уже что-то пробовали?', items: [
      { title: 'Силу воли', text: 'Воля держит, пока есть силы. Привычка или страх срабатывают автоматически, поэтому после усталости или стресса всё возвращается.' },
      { title: 'Понять причину', text: 'Можно прекрасно всё понимать и реагировать так же. В трансе мы работаем не только с объяснением, но и с самой реакцией.' },
      { title: 'Аффирмации и книги', text: 'Фраза, в которую вы не верите, вызывает внутренний спор. Сначала стоит найти, что именно возражает.' },
      { title: 'Лечение у врача', text: 'Не бросайте его. Гипнотерапия может дополнять лечение, а назначения меняет только врач.' },
    ] },
    fit: 'Если на разговоре увижу, что не смогу помочь, скажу прямо и посоветую, к кому обратиться.',
  },
  en: {
    stats: [{ value: '30 min', label: 'first conversation, free' }, { value: '12', label: 'countries my clients are from' }, { value: '11', label: 'video testimonials' }],
    topics: { label: 'What I work with', title: 'Find your concern', desc: 'Session counts are a guide, not a promise: they depend on the person and how deep the problem goes.' },
    tried: { label: 'Why it did not work', title: 'Have you already tried something?', items: [
      { title: 'Willpower', text: 'Willpower holds while you have energy. Habits and fears fire automatically, so tiredness or stress brings them back.' },
      { title: 'Understanding the cause', text: 'You can understand everything and still react the same way. In trance we work with the reaction itself, not only the explanation.' },
      { title: 'Affirmations and books', text: 'A phrase you do not believe starts an inner argument. First it helps to find what exactly is objecting.' },
      { title: 'Medical treatment', text: 'Do not stop it. Hypnotherapy can complement treatment, and only your doctor changes prescriptions.' },
    ] },
    fit: 'If I see during our call that I cannot help, I will say so directly and suggest who to turn to.',
  },
};
