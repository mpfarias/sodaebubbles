import { EVENT_KITS } from "@/lib/data";

const accentMap = {
  cyan: "border-cyan/50 text-cyan glow-cyan",
  pink: "border-pink/50 text-pink glow-pink",
  lime: "border-lime/50 text-lime glow-lime",
  purple: "border-purple/50 text-purple",
};

export function EventKits() {
  return (
    <section id="kits" className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pink glow-text-pink">
          Eventos &amp; festas
        </p>
        <h2 className="font-display mt-2 text-3xl md:text-4xl">
          Levamos o glow S&amp;B para a sua celebração
        </h2>
        <p className="mt-3 text-white/70">
          Casamentos, aniversários, formaturas, corporativos e chás — com estação de bebidas,
          copos LED e personalização.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {EVENT_KITS.map((kit) => (
          <article
            key={kit.id}
            className={`rounded-3xl border bg-navy/60 p-6 backdrop-blur-md ${accentMap[kit.accent]}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl text-white">{kit.title}</h3>
                <p className="mt-1 text-sm text-white/70">{kit.subtitle}</p>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/90">
                {kit.guests}
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              {kit.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-lg text-white">{kit.priceFrom}</p>
              <a
                href="#contato"
                className="rounded-full border border-current/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                Quero este kit
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-cyan/25 bg-cyan/5 p-5 text-center md:p-6">
        <p className="font-display text-xl md:text-2xl">
          Extras que elevam o evento:{" "}
          <span className="text-cyan">copo LED</span>,{" "}
          <span className="text-pink">etiqueta com nome</span>,{" "}
          <span className="text-lime">estação para fotos</span> e cardápio no tema da festa.
        </p>
      </div>
    </section>
  );
}
