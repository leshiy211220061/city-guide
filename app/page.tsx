
const places = [
  {
    name: "Уютные улицы",
    category: "АТМОСФЕРА ГОРОДА",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
  },
  {
    name: "Архитектура",
    category: "КРАСИВЫЕ ЗДАНИЯ",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900",
  },
  {
    name: "Места для двоих",
    category: "РОМАНТИКА",
    image:
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=900",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#292824]">
      <header className="flex items-center justify-between px-6 py-6 md:px-16">
        <a href="#" className="text-xl tracking-[0.18em] font-serif">
          PETERSBURG
          <span className="text-[#a58b6a]">.</span>
        </a>

        <nav className="hidden items-center gap-10 text-sm md:flex">
          <a href="#places" className="hover:text-[#a58b6a]">
            Места
          </a>
          <a href="#about" className="hover:text-[#a58b6a]">
            О проекте
          </a>
          <a href="#map" className="hover:text-[#a58b6a]">
            Карта
          </a>
        </nav>

        <a
          href="#places"
          className="border border-[#292824] px-5 py-2 text-xs tracking-widest hover:bg-[#292824] hover:text-white transition"
        >
          ИССЛЕДОВАТЬ
        </a>
      </header>

      <section className="px-5 md:px-16">
        <div className="relative flex min-h-[570px] items-center overflow-hidden bg-[#77736c] md:min-h-[680px]">
          <img
            src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=2000"
            alt="Атмосфера Петербурга"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 max-w-3xl px-8 py-24 text-white md:px-20">
            <p className="mb-6 text-xs tracking-[0.35em]">
              ТВОЙ ЛИЧНЫЙ ПУТЕВОДИТЕЛЬ
            </p>
            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Петербург,
              <br />
              который хочется
              <br />
              запомнить.
            </h1>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/85 md:text-base">
              Находи особенные места, открывай новые маршруты
              и собирай свою коллекцию красивых воспоминаний.
            </p>
            <a
              href="#places"
              className="mt-9 inline-block bg-[#faf9f6] px-8 py-4 text-xs tracking-widest text-[#292824] transition hover:bg-[#e8dfd2]"
            >
              ОТКРЫТЬ ПОДБОРКУ
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-24 text-center md:px-16">
        <p className="text-xs tracking-[0.3em] text-[#a58b6a]">
          ГОРОД В ДЕТАЛЯХ
        </p>
        <h2 className="mt-5 font-serif text-4xl md:text-5xl">
          Красота ближе, чем кажется
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77736c]">
          Мы собираем места, в которые хочется возвращаться.
          От тихих двориков до впечатляющих интерьеров —
          вдохновение для твоих прогулок по Петербургу.
        </p>
      </section>

      <section id="places" className="px-6 pb-24 md:px-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#a58b6a]">
              НАША КОЛЛЕКЦИЯ
            </p>
            <h2 className="mt-3 font-serif text-4xl">
              Места, которые вдохновляют
            </h2>
          </div>
          <span className="hidden text-sm text-[#77736c] md:block">
            Санкт-Петербург · 2026
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {places.map((place) => (
            <article key={place.name} className="group">
              <div className="overflow-hidden bg-[#e8e3dc]">
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-[10px] tracking-[0.25em] text-[#a58b6a]">
                {place.category}
              </p>
              <h3 className="mt-2 font-serif text-2xl">{place.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="map" className="mx-5 mb-20 bg-[#eae6df] px-6 py-20 text-center md:mx-16">
        <p className="text-xs tracking-[0.3em] text-[#a58b6a]">
          СОБЕРИ СВОЙ МАРШРУТ
        </p>
        <h2 className="mt-5 font-serif text-4xl">
          Петербург на твоей карте
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#77736c]">
          Все наши любимые места в одном пространстве.
          Выбирай направление и отправляйся исследовать город.
        </p>
        <button className="mt-8 border border-[#292824] px-9 py-4 text-xs tracking-widest transition hover:bg-[#292824] hover:text-white">
          СКОРО ОТКРОЕМ КАРТУ
        </button>
      </section>

      <footer className="border-t border-[#e8e3dc] px-6 py-8 text-center text-xs tracking-widest text-[#77736c]">
        MADE WITH LOVE IN ST. PETERSBURG
      </footer>
    </main>
  );
}
