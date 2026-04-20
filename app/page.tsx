const forWhomItems = [
  {
    title: "Только начинаете бегать",
    text: "Хотите стартовать грамотно — без боли в коленях и потерянного времени.",
  },
  {
    title: "Застряли на одном результате",
    text: "Уже бегаете, но прогресс остановился — нужна система и внешний взгляд.",
  },
  {
    title: "Готовитесь к старту",
    text: "5К, полумарафон или марафон — хотите финишировать с результатом.",
  },
  {
    title: "Ищете сообщество",
    text: "Бегать в одиночестве скучно. Нужны люди, которые понимают и мотивируют.",
  },
];

const features = [
  {
    icon: "🗂️",
    title: "Персональный план тренировок",
    text: "Составляется под ваш уровень, цель и расписание. Обновляется каждый месяц.",
  },
  {
    icon: "💬",
    title: "Чат с тренером",
    text: "Задавайте вопросы в любой день. Ответ в течение 24 часов.",
  },
  {
    icon: "📊",
    title: "Разбор ваших тренировок",
    text: "Загружаете файл из Garmin или Strava — получаете разбор с рекомендациями.",
  },
  {
    icon: "🎥",
    title: "Видеоуроки и база знаний",
    text: "Техника бега, питание, восстановление — всё структурировано и доступно сразу.",
  },
  {
    icon: "🏅",
    title: "Клубные челленджи",
    text: "Еженедельные задания, которые поддерживают мотивацию и создают ритм.",
  },
];

const steps = [
  {
    title: "Заполняете анкету",
    text: "Рассказываете о своём уровне, цели и расписании. Занимает 3 минуты.",
  },
  {
    title: "Получаете план",
    text: "Тренер формирует персональный план тренировок в течение 24 часов.",
  },
  {
    title: "Тренируетесь и растёте",
    text: "Следуете плану, получаете обратную связь, видите прогресс.",
  },
];

const stats = [
  {
    value: "–18 мин",
    label: "средний прирост на полумарафоне за 3 месяца",
  },
  {
    value: "94%",
    label: "участников рекомендуют клуб",
  },
  {
    value: "1 200",
    label: "финишей на стартах в 2024 году",
  },
  {
    value: "0",
    label: "участников бросили из-за травмы в первый месяц",
  },
];

const testimonials = [
  {
    initials: "АК",
    name: "Анна К.",
    city: "Москва · полумарафон",
    quote:
      "«За 4 месяца улучшила время на 22 минуты. Раньше не верила, что это возможно без стресса.»",
  },
  {
    initials: "ДМ",
    name: "Дмитрий М.",
    city: "Санкт-Петербург · марафон",
    quote:
      "«Наконец-то понял, как работает восстановление. Первый марафон — 3:54. Спасибо клубу.»",
  },
];

const communityItems = [
  {
    icon: "💬",
    title: "Закрытый чат участников",
    text: "800+ атлетов делятся тренировками, опытом и поддерживают друг друга каждый день.",
  },
  {
    icon: "📍",
    title: "Совместные пробежки",
    text: "Офлайн-встречи в Москве, Питере и других городах. Можно просто прийти.",
  },
  {
    icon: "🏆",
    title: "Клубные старты",
    text: "Выезжаем на соревнования вместе — от местных 5К до крупных марафонов.",
  },
];

const faqItems = [
  {
    q: "Подходит ли клуб, если я совсем новичок?",
    a: "Да. Большинство участников начинали с нуля. Тренер составит план с учётом вашего текущего уровня.",
  },
  {
    q: "Сколько времени нужно уделять в неделю?",
    a: "От 3 часов в неделю. Планы адаптируются под ваш график и занятость.",
  },
  {
    q: "Можно ли отменить подписку?",
    a: "Да, в любой момент. Никаких скрытых условий и штрафов.",
  },
  {
    q: "Нужно ли специальное оборудование?",
    a: "Нет. Достаточно кроссовок и смартфона. Пульсометр и часы — приветствуются, но не обязательны.",
  },
  {
    q: "Как быстро я увижу результат?",
    a: "Большинство участников замечают улучшения уже через 4–6 недель регулярных тренировок.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[390px] bg-[#F2F3F5] text-[15px] leading-[1.6] text-[#14213D]">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8EAF0] bg-white px-5 py-[18px]">
        <div className="text-base font-semibold tracking-[-0.2px] text-[#14213D]">
          STRIDE CLUB
        </div>
        <button className="rounded-[10px] bg-[#4A7CB5] px-4 py-2 text-[13px] font-medium text-white">
          Вступить
        </button>
      </header>

      <main>
        <section className="px-5 pb-8 pt-7">
          <div className="relative mb-5 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#1A3060] to-[#243B70] px-[22px] pb-6 pt-7 before:absolute before:-right-10 before:-top-10 before:h-[180px] before:w-[180px] before:rounded-full before:bg-[rgba(74,124,181,0.18)] before:content-[''] after:absolute after:-bottom-[30px] after:-left-5 after:h-[120px] after:w-[120px] after:rounded-full after:bg-[rgba(255,255,255,0.04)] after:content-['']">
            <p className="mb-4 text-[11px] font-normal uppercase tracking-[0.1em] text-[rgba(255,255,255,0.55)]">
              Онлайн-клуб для бегунов
            </p>
            <h1 className="mb-3 text-[30px] font-semibold leading-[1.18] tracking-[-0.4px] text-white">
              Бегайте быстрее.
              <br />
              Без травм.
              <br />В сильном сообществе.
            </h1>
            <p className="mb-[22px] text-sm leading-[1.7] text-[rgba(255,255,255,0.65)]">
              Персональные планы, поддержка тренера и 800+ атлетов рядом — всё в
              одном клубе.
            </p>
            <button className="mb-[10px] block w-full rounded-[13px] bg-[#4A7CB5] px-[22px] py-[15px] text-[15px] font-medium text-white">
              Начать бесплатно — 7 дней
            </button>
            <button className="block w-full rounded-[13px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] px-[22px] py-[13px] text-sm font-normal text-[rgba(255,255,255,0.8)]">
              Узнать подробнее
            </button>
            <div className="mt-[18px] flex items-center gap-[10px]">
              <div className="h-1.5 w-1.5 rounded-full bg-[#5B9FE0]" />
              <p className="text-xs text-[rgba(255,255,255,0.5)]">
                Тренируются прямо сейчас — 340 участников
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-[#E8EAF0] bg-white px-4 py-[14px]">
            <div className="flex flex-1 flex-col items-center">
              <p className="text-[17px] font-semibold text-[#14213D]">800+</p>
              <p className="mt-px text-[11px] text-[#9CA3AF]">Атлетов</p>
            </div>
            <div className="h-8 w-px bg-[#E8EAF0]" />
            <div className="flex flex-1 flex-col items-center">
              <p className="text-[17px] font-semibold text-[#14213D]">3 года</p>
              <p className="mt-px text-[11px] text-[#9CA3AF]">Клубу</p>
            </div>
            <div className="h-8 w-px bg-[#E8EAF0]" />
            <div className="flex flex-1 flex-col items-center">
              <p className="text-[17px] font-semibold text-[#14213D]">4.9 ★</p>
              <p className="mt-px text-[11px] text-[#9CA3AF]">Рейтинг</p>
            </div>
          </div>
        </section>

        <div className="mx-5 h-px bg-[#E8EAF0]" />

        <section className="bg-white px-5 py-12">
          <p className="mb-[14px] inline-block rounded-[20px] bg-[#E8F0FB] px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A7CB5]">
            Для кого
          </p>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.22] tracking-[-0.3px] text-[#14213D]">
            Вы в нужном месте, если...
          </h2>
          <div className="mt-[18px]">
            {forWhomItems.map((item) => (
              <article
                key={item.title}
                className="mb-3 rounded-[18px] border-l-[3px] border-[#4A7CB5] bg-[#F7F8FA] p-[18px] last:mb-0"
              >
                <h3 className="mb-1.5 text-base font-medium text-[#14213D]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.6] text-[#6B7280]">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mx-5 h-px bg-[#E8EAF0]" />

        <section className="px-5 py-12">
          <p className="mb-[14px] inline-block rounded-[20px] bg-[#E8F0FB] px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A7CB5]">
            Что вы получаете
          </p>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.22] tracking-[-0.3px] text-[#14213D]">
            Всё для роста. Ничего лишнего.
          </h2>
          <div className="mt-[18px] flex flex-col gap-3">
            {features.map((item) => (
              <article
                key={item.title}
                className="flex items-start gap-[14px] rounded-[18px] border border-[#E8EAF0] bg-white p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#E8F0FB] text-xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="mb-1.5 text-base font-medium text-[#14213D]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-[#6B7280]">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mx-5 h-px bg-[#E8EAF0]" />

        <section className="bg-white px-5 py-12">
          <p className="mb-[14px] inline-block rounded-[20px] bg-[#E8F0FB] px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A7CB5]">
            Как это работает
          </p>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.22] tracking-[-0.3px] text-[#14213D]">
            Три шага до результата
          </h2>
          <div className="mt-5 flex flex-col gap-[18px]">
            {steps.map((step, i) => (
              <article key={step.title} className="flex items-start gap-[14px]">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-[13px] font-semibold text-white">
                  {i + 1}
                </div>
                <div>
                  <h3 className="mb-1.5 text-base font-medium text-[#14213D]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-[#6B7280]">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mx-5 h-px bg-[#E8EAF0]" />

        <section className="px-5 py-12">
          <p className="mb-[14px] inline-block rounded-[20px] bg-[#E8F0FB] px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A7CB5]">
            Результаты
          </p>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.22] tracking-[-0.3px] text-[#14213D]">
            Цифры наших атлетов
          </h2>
          <div className="mb-[18px] mt-[18px] grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <article key={stat.label} className="rounded-2xl bg-[#F2F3F5] px-4 py-[18px]">
                <p className="text-4xl font-semibold tracking-[-1px] text-[#14213D]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-[#6B7280]">{stat.label}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-[18px] border border-[#E8EAF0] bg-white p-5"
              >
                <div className="mb-[10px] flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D8E6F5] text-[13px] font-medium text-[#1A4A7A]">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#14213D]">{item.name}</p>
                    <p className="text-xs text-[#9CA3AF]">{item.city}</p>
                  </div>
                </div>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#374151]">
                  {item.quote}
                </p>
              </article>
            ))}
          </div>
        </section>

        <div className="mx-5 h-px bg-[#E8EAF0]" />

        <section className="bg-white px-5 py-12">
          <p className="mb-[14px] inline-block rounded-[20px] bg-[#E8F0FB] px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A7CB5]">
            Сообщество
          </p>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.22] tracking-[-0.3px] text-[#14213D]">
            Вы не одни
          </h2>
          <p className="mb-[18px] text-sm leading-[1.6] text-[#6B7280]">
            В клубе есть живые люди с похожими целями — и это меняет всё.
          </p>
          {communityItems.map((item) => (
            <article
              key={item.title}
              className="mb-3 rounded-[18px] bg-[#F2F3F5] p-5 last:mb-0"
            >
              <div className="mb-[10px] flex items-center gap-[10px]">
                <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#E8F0FB] text-base">
                  {item.icon}
                </div>
                <h3 className="text-base font-medium text-[#14213D]">{item.title}</h3>
              </div>
              <p className="text-sm leading-[1.6] text-[#6B7280]">{item.text}</p>
            </article>
          ))}
        </section>

        <div className="mx-5 h-px bg-[#E8EAF0]" />

        <section className="px-5 py-12">
          <p className="mb-[14px] inline-block rounded-[20px] bg-[#E8F0FB] px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A7CB5]">
            FAQ
          </p>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.22] tracking-[-0.3px] text-[#14213D]">
            Частые вопросы
          </h2>
          <div className="mt-3">
            {faqItems.map((item, idx) => (
              <article
                key={item.q}
                className={`py-[18px] ${
                  idx === faqItems.length - 1
                    ? "border-b-0"
                    : "border-b border-[#E8EAF0]"
                }`}
              >
                <h3 className="text-[15px] font-medium text-[#14213D]">{item.q}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#6B7280]">{item.a}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <section className="px-0 pb-10">
        <div className="mx-5 rounded-3xl bg-[#14213D] px-6 py-8 text-center">
          <p className="mb-4 inline-block rounded-[20px] bg-[rgba(74,124,181,0.2)] px-3 py-[5px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#92BBE8]">
            Начать сейчас
          </p>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.22] tracking-[-0.3px] text-white">
            Попробуйте 7 дней
            <br />
            бесплатно
          </h2>
          <p className="mb-6 text-sm leading-[1.65] text-[rgba(255,255,255,0.55)]">
            Никакой карты. Никаких обязательств.
            <br />
            Просто начните бегать правильно.
          </p>
          <button className="mb-[10px] block w-full rounded-[14px] bg-[#4A7CB5] px-4 py-4 text-base font-medium text-white">
            Вступить в клуб — бесплатно
          </button>
          <button className="block w-full rounded-[13px] border border-[rgba(255,255,255,0.15)] bg-transparent px-4 py-[13px] text-sm text-[rgba(255,255,255,0.55)]">
            Задать вопрос тренеру
          </button>
          <p className="mt-3 text-xs text-[rgba(255,255,255,0.35)]">
            990 ₽/мес после пробного периода · Отмена в любое время
          </p>
        </div>
        <footer className="px-5 pt-6 text-center">
          <p className="text-xs text-[#9CA3AF]">
            © 2025 Stride Club · Все права защищены
          </p>
        </footer>
      </section>
    </div>
  );
}
