type Feature = {
  title: string;
  description: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

const audience = [
  "хочешь бегать с пользой, а не наугад",
  "только начинаешь и не знаешь, с чего стартовать",
  "уже бегаешь, но топчешься на месте",
  "хочешь вернуться после травмы без лишнего риска",
  "ищешь понятный план, а не хаотичные советы из интернета",
];

const features: Feature[] = [
  {
    title: "Индивидуальный план на неделю",
    description: "Под твой уровень, цель и график",
  },
  {
    title: "Личный кабинет с календарём тренировок",
    description: "Все тренировки и комментарии в одном месте",
  },
  {
    title: "Синхронизация с часами и приложениями",
    description: "Apple Watch, Garmin, Polar, Coros и другие",
  },
  {
    title: "Обратная связь на каждую тренировку",
    description: "Не просто \"молодец\", а понятный разбор",
  },
  {
    title: "Гибкая корректировка плана",
    description: "Под самочувствие, занятость и реальную жизнь",
  },
  {
    title: "Силовые и беговые упражнения",
    description: "С видео и понятными объяснениями",
  },
];

const steps = [
  "Получаешь план на неделю в личный кабинет",
  "Выполняешь тренировки в удобном ритме",
  "Данные подтягиваются с часов или телефона",
  "Отправляешь отчёт и получаешь обратную связь",
  "План обновляется по твоему состоянию и графику",
];

const coreValue = [
  "понятный и эффективный план",
  "поддержка тренера",
  "разбор техники бега",
  "обратная связь",
  "гибкость и адаптация",
  "сила, техника и восстановление",
  "сообщество, где поддержат и поймут",
];

const results = [
  "вышли на первые 5 км за 33 минуты, а затем пробежали полумарафон за 2 часа",
  "пробежали первый марафон без развала на последних километрах",
  "начали тренироваться регулярно, без откатов",
  "перестали бегать хаотично и начали понимать, что и зачем делают",
  "улучшили технику — ушёл дискомфорт, стало легче бежать",
  "впервые почувствовали удовольствие от системных тренировок",
];

const faqItems: FaqItem[] = [
  {
    question: "Я новичок — мне подойдёт?",
    answer:
      "Да. План подстраивается даже под самый базовый уровень. Начнём спокойно и постепенно.",
  },
  {
    question: "У меня нет беговых часов и пульсометра — что делать?",
    answer:
      "Можно начать с обычного телефона. Я подскажу, как всё удобно настроить.",
  },
  {
    question: "Если пропущу тренировку?",
    answer:
      "Ничего страшного. План адаптируется. Главное — быть на связи, а не пытаться делать идеально.",
  },
  {
    question: "Если у меня загруженный график?",
    answer:
      "Это нормально. План подстраивается под твою неделю: можно менять дни и объём.",
  },
  {
    question: "У меня была травма — не станет ли хуже?",
    answer:
      "Нет. Мы учитываем твой фон и строим прогрессию аккуратно: через адаптацию, технику и силовые.",
  },
  {
    question: "Сколько времени занимают тренировки?",
    answer:
      "Зависит от цели и возможностей. Можно начать даже с 30 минут 3 раза в неделю.",
  },
  {
    question: "Можно ли бегать на дорожке?",
    answer: "Да, план спокойно адаптируется и под дорожку.",
  },
  {
    question: "Как выглядит план и обратная связь?",
    answer:
      "У тебя будет личный кабинет с календарём, а после тренировок — комментарии, подсказки и корректировки.",
  },
  {
    question: "С кем я буду бегать?",
    answer:
      "С сообществом людей, которые тоже тренируются, делятся отчётами и поддерживают друг друга.",
  },
  {
    question: "А если мне не подойдёт?",
    answer:
      "Ты всегда можешь остановиться. Без давления и лишних обязательств.",
  },
];

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-10 md:py-14">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 max-w-3xl text-base text-zinc-600">{subtitle}</p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <header className="border-b border-zinc-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <p className="text-sm font-semibold tracking-wide text-zinc-900">
            Igor Run Club
          </p>
          <a
            href="#final-cta"
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            Записаться
          </a>
        </div>
      </header>

      <main className="bg-zinc-50 pb-24 text-zinc-900">
        <section className="py-14 md:py-20">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
            <div className="rounded-3xl border border-zinc-200 bg-white px-5 py-10 shadow-[0_12px_36px_rgba(15,23,42,0.06)] sm:px-8">
              <p className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                Осознанный бег с поддержкой тренера
              </p>
              <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Бегай с умом, без травм и откатов
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-600 sm:text-lg">
                С планом и поддержкой, которые реально дают результат
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#final-cta"
                  className="rounded-full bg-zinc-900 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-zinc-700 sm:text-base"
                >
                  Записаться в клуб
                </a>
                <a
                  href="#how-it-works"
                  className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-center text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100 sm:text-base"
                >
                  Как это работает
                </a>
              </div>
            </div>
          </div>
        </section>

        <Section id="coach" title="Тренер рядом">
          <p className="max-w-3xl text-base leading-7 text-zinc-700">
            Я — Игорь, тренер по бегу.
            <br />
            Помогаю бегать без травм и с результатом.
            <br />
            Работаю с новичками и теми, кто застрял в прогрессе.
          </p>
        </Section>

        <Section id="for-whom" title="Кому подойдёт клуб">
          <ul className="space-y-3">
            {audience.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-700 shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="features" title="Что ты получаешь в клубе">
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-semibold text-zinc-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="how-it-works" title="Как это работает">
          <ol className="space-y-3">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-4 shadow-sm"
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <span className="text-zinc-700">{step}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Клуб закрывает ключевые потребности бегуна">
          <ul className="grid gap-3 sm:grid-cols-2">
            {coreValue.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-700 shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section
          title="Ты не остаёшься один на один с тренировками"
          subtitle="В клубе тёплая и мотивирующая атмосфера. Участники делятся отчётами, задают вопросы, поддерживают друг друга и вместе идут к своим целям. Я регулярно даю полезную информацию по темам тренировок, восстановления, питания и техники бега."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-100 p-3 shadow-sm">
              <div className="aspect-[4/5] rounded-xl bg-gradient-to-b from-zinc-200 to-zinc-100" />
              <p className="mt-3 text-sm text-zinc-600">Скриншот чата клуба</p>
            </div>
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-100 p-3 shadow-sm">
              <div className="aspect-[4/5] rounded-xl bg-gradient-to-b from-zinc-200 to-zinc-100" />
              <p className="mt-3 text-sm text-zinc-600">
                Пример отчётов участников
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-100 p-3 shadow-sm">
              <div className="aspect-[4/5] rounded-xl bg-gradient-to-b from-zinc-200 to-zinc-100" />
              <p className="mt-3 text-sm text-zinc-600">
                Полезные материалы от тренера
              </p>
            </div>
          </div>
        </Section>

        <Section
          title="Результаты учеников"
          subtitle="Вот несколько примеров того, к чему приходят участники клуба:"
        >
          <ul className="space-y-3">
            {results.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-700 shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="faq" title="Частые вопросы">
          <div className="space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-zinc-200 bg-white px-4 py-4 shadow-sm"
              >
                <summary className="cursor-pointer list-none pr-6 text-base font-medium text-zinc-900">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Section>

        <Section id="final-cta" title="Хочешь тренироваться осознанно и с результатом?">
          <div className="rounded-3xl bg-zinc-900 px-5 py-8 text-white shadow-[0_16px_40px_rgba(15,23,42,0.2)] sm:px-8 sm:py-10">
            <p className="max-w-3xl text-base leading-7 text-zinc-200">
              Оставь заявку — я свяжусь с тобой, задам пару вопросов и подскажу,
              подойдёт ли тебе клуб.
            </p>
            <a
              href="#"
              className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200 sm:text-base"
            >
              Оставить заявку
            </a>
          </div>
        </Section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <a
          href="#final-cta"
          className="block rounded-full bg-zinc-900 px-5 py-3 text-center text-sm font-semibold text-white"
        >
          Записаться в клуб
        </a>
      </div>
    </>
  );
}

export default Home;
