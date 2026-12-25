import type { Locale } from './articles';

/** Home page blocks. Session ranges mirror the table on /skilky-seansi-hipnozu — change them together. */
export const TOPICS: { slug: string; title: Record<Locale, string>; sessions: Record<Locale, string> }[] = [
  { slug: 'hipnoz-vid-tryvohy-panichni-ataky', title: { uk: 'Тривога та панічні атаки', ru: 'Тревога и панические атаки', en: 'Anxiety and panic attacks' }, sessions: { uk: 'орієнтовно 6–8 сеансів', ru: 'ориентировочно 6–8 сеансов', en: 'roughly 6–8 sessions' } },
  { slug: 'hipnoz-vid-fobiy', title: { uk: 'Фобія або конкретний страх', ru: 'Фобия или конкретный страх', en: 'A phobia or specific fear' }, sessions: { uk: 'орієнтовно 6–8 сеансів', ru: 'ориентировочно 6–8 сеансов', en: 'roughly 6–8 sessions' } },
  { slug: 'hipnoz-kynuty-palyty', title: { uk: 'Куріння', ru: 'Курение', en: 'Smoking' }, sessions: { uk: 'орієнтовно 6–8 сеансів', ru: 'ориентировочно 6–8 сеансов', en: 'roughly 6–8 sessions' } },
  { slug: 'hipnoz-vid-prokrastynatsiyi', title: { uk: 'Прокрастинація та самосаботаж', ru: 'Прокрастинация и самосаботаж', en: 'Procrastination and self-sabotage' }, sessions: { uk: 'орієнтовно 6–8 сеансів', ru: 'ориентировочно 6–8 сеансов', en: 'roughly 6–8 sessions' } },
  { slug: 'hipnoz-dlya-schudnennya', title: { uk: 'Вага та харчова поведінка', ru: 'Вес и пищевое поведение', en: 'Weight and eating habits' }, sessions: { uk: 'орієнтовно 6–8 сеансів', ru: 'ориентировочно 6–8 сеансов', en: 'roughly 6–8 sessions' } },
  { slug: 'hipnoz-vid-zalezhnostey', title: { uk: 'Залежності', ru: 'Зависимости', en: 'Addictions' }, sessions: { uk: 'орієнтовно 6–8 сеансів, за потреби разом із лікарем', ru: 'ориентировочно 6–8 сеансов, при необходимости вместе с врачом', en: 'roughly 6–8 sessions, alongside a doctor when needed' } },
];

export const HOME: Record<Locale, {
  stats: { value: string; label: string }[];
  topics: { label: string; title: string; desc: string };
  tried: { label: string; title: string; items: { title: string; text: string }[] };
  fit: string;
  /** Retold from the owner's own video (youtube O8prn_Gi4Bw). Do not add facts that are not in it. */
  story: { label: string; title: string; link: string; videoTitle: string; videoNote: string; paragraphs: string[]; quote: string };
}> = {
  uk: {
    stats: [{ value: '30 хв', label: 'перша розмова безкоштовно' }, { value: '12', label: 'країн, звідки клієнти' }, { value: '11', label: 'відеовідгуків' }],
    topics: { label: 'З чим працюю', title: 'Знайдіть свій запит', desc: 'Зазвичай це 6–8 сеансів. Це орієнтир, а не обіцянка: вона залежить від людини та глибини проблеми.' },
    tried: { label: 'Чому не виходило', title: 'Ви вже щось пробували?', items: [
      { title: 'Силу волі', text: 'Воля тримає, поки є сили. Звичка чи страх спрацьовують автоматично, тому після втоми чи стресу все повертається.' },
      { title: 'Зрозуміти причину', text: 'Можна чудово все розуміти й реагувати так само. У трансі ми працюємо не лише з поясненням, а й з самою реакцією.' },
      { title: 'Афірмації та книжки', text: 'Фраза, в яку ви не вірите, викликає внутрішню суперечку. Спершу варто знайти, що саме заперечує.' },
      { title: 'Лікування в лікаря', text: 'Не кидайте його. Гіпнотерапія може доповнювати лікування, а призначення змінює лише лікар.' },
    ] },
    fit: 'Якщо на розмові побачу, що не зможу допомогти, скажу прямо й пораджу, до кого звернутися.',
    story: {"label": "Моя історія", "title": "Я теж займався не своїм", "link": "▶ Моя історія у відео, 13 хв", "videoTitle": "Як я можу вам допомогти", "videoNote": "Відео російською, 13 хвилин", "paragraphs": ["У мене був бізнес в Україні, я працював в IT-компаніях і доларових стартапах. Здавалося б, є все для успіху, але мене не відпускало відчуття, що я займаюся чимось не тим. Допомагати людям і розуміти їх здавалося «для душі», а не справою. Згодом я зрозумів: мене тримав страх, що так, як я хочу, «неправильно».", "Я пробував психолога, медитації, йогу, багато займався спортом. Поки тренуєшся, про проблеми не думаєш, а в тиші ті самі голоси повертаються.", "Три роки тому знайомий запропонував мені кілька платних проробок. Вони допомогли розібратися з особистим життям і важким емоційним станом. Відтоді я пройшов понад сорок проробок сам."], "quote": "Я не чарівник, я провідник."},
  },
  ru: {
    stats: [{ value: '30 мин', label: 'первый разговор бесплатно' }, { value: '12', label: 'стран, откуда клиенты' }, { value: '11', label: 'видеоотзывов' }],
    topics: { label: 'С чем работаю', title: 'Найдите свой запрос', desc: 'Обычно это 6–8 сеансов. Это ориентир, а не обещание: оно зависит от человека и глубины проблемы.' },
    tried: { label: 'Почему не получалось', title: 'Вы уже что-то пробовали?', items: [
      { title: 'Силу воли', text: 'Воля держит, пока есть силы. Привычка или страх срабатывают автоматически, поэтому после усталости или стресса всё возвращается.' },
      { title: 'Понять причину', text: 'Можно прекрасно всё понимать и реагировать так же. В трансе мы работаем не только с объяснением, но и с самой реакцией.' },
      { title: 'Аффирмации и книги', text: 'Фраза, в которую вы не верите, вызывает внутренний спор. Сначала стоит найти, что именно возражает.' },
      { title: 'Лечение у врача', text: 'Не бросайте его. Гипнотерапия может дополнять лечение, а назначения меняет только врач.' },
    ] },
    fit: 'Если на разговоре увижу, что не смогу помочь, скажу прямо и посоветую, к кому обратиться.',
    story: {"label": "Моя история", "title": "Я тоже занимался не своим", "link": "▶ Моя история на видео, 13 мин", "videoTitle": "Как я могу вам помочь", "videoNote": "13 минут", "paragraphs": ["У меня был бизнес в Украине, я работал в IT-компаниях и долларовых стартапах. Казалось бы, есть всё для успеха, но меня не отпускало ощущение, что я занимаюсь чем-то не тем. Помогать людям и понимать их казалось чем-то «для души», а не делом. Потом я понял: меня держал страх, что так, как я хочу, «неправильно».", "Я пробовал психолога, медитации, йогу, много занимался спортом. Пока тренируешься, о проблемах не думаешь, а в тишине те же голоса возвращаются.", "Три года назад знакомый предложил мне несколько платных проработок. Они помогли разобраться с личной жизнью и тяжёлым эмоциональным состоянием. С тех пор я прошёл больше сорока проработок сам."], "quote": "Я не волшебник, я проводник."},
  },
  en: {
    stats: [{ value: '30 min', label: 'first conversation, free' }, { value: '12', label: 'countries my clients are from' }, { value: '11', label: 'video testimonials' }],
    topics: { label: 'What I work with', title: 'Find your concern', desc: 'It is usually 6–8 sessions. That is a guide, not a promise: they depend on the person and how deep the problem goes.' },
    tried: { label: 'Why it did not work', title: 'Have you already tried something?', items: [
      { title: 'Willpower', text: 'Willpower holds while you have energy. Habits and fears fire automatically, so tiredness or stress brings them back.' },
      { title: 'Understanding the cause', text: 'You can understand everything and still react the same way. In trance we work with the reaction itself, not only the explanation.' },
      { title: 'Affirmations and books', text: 'A phrase you do not believe starts an inner argument. First it helps to find what exactly is objecting.' },
      { title: 'Medical treatment', text: 'Do not stop it. Hypnotherapy can complement treatment, and only your doctor changes prescriptions.' },
    ] },
    fit: 'If I see during our call that I cannot help, I will say so directly and suggest who to turn to.',
    story: {"label": "My story", "title": "I was living the wrong life too", "link": "▶ My story on video, 13 min", "videoTitle": "How I can help you", "videoNote": "Video in Russian, 13 minutes", "paragraphs": ["I had a business in Ukraine and worked in IT companies and dollar-funded startups. It looked like everything needed for success was there, yet I could not shake the feeling that I was doing the wrong thing. Helping and understanding people seemed like something “for the soul”, not real work. Later I saw that I was held by a fear that what I wanted was “not right”.", "I had tried a psychologist, meditation, yoga and a lot of sport. While you train you do not think about problems, but in the silence the same voices come back.", "Three years ago someone I had met offered me a few paid sessions. They helped me with my personal life and a hard emotional state. Since then I have been through more than forty sessions myself."], "quote": "I am not a wizard, I am a guide."},
  },
};
