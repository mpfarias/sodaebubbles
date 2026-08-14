import Image from "next/image";
import { FLAVORS, type Flavor } from "@/lib/data";

function DrinkCup({
  color,
  straw,
  boba,
}: {
  color: string;
  straw: string;
  boba?: boolean;
}) {
  return (
    <div
      className="drink-cup"
      style={{ ["--drink" as string]: color, ["--straw" as string]: straw }}
    >
      <span className="drink-liquid" />
      {boba && <span className="drink-pearls" />}
      <span className="drink-straw" />
      <span className="drink-lid" />
    </div>
  );
}

function DrinkVisual({
  flavor,
  variant,
}: {
  flavor: Flavor;
  variant: "soda" | "tea";
}) {
  const src = variant === "soda" ? flavor.sodaImage : flavor.teaImage;

  if (!src) {
    return (
      <DrinkCup color={flavor.color} straw={flavor.straw} boba={variant === "tea"} />
    );
  }

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[11rem] overflow-hidden rounded-2xl">
      <Image
        src={src}
        alt={`${flavor.name} — ${variant === "soda" ? "Soda Italiana" : "Bubble Tea"}`}
        fill
        sizes="(max-width: 768px) 45vw, 180px"
        className="object-contain object-center drop-shadow-[0_0_18px_rgba(0,229,255,0.25)] transition duration-300 group-hover:scale-105"
      />
    </div>
  );
}

export function MenuSection() {
  return (
    <section id="cardapio" className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      <header className="mx-auto mb-10 max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan glow-text-cyan">
          Cardápio
        </p>
        <h2 className="font-display mt-2 text-3xl md:text-4xl">Escolha sua explosão de sabor</h2>
        <p className="mt-3 text-white/70">Consulte disponibilidade de sabores no ponto de venda.</p>
      </header>

      <div className="glass-panel mb-8 rounded-3xl p-5 md:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h3 className="glow-cyan rounded-xl border border-cyan px-3 py-1.5 font-display text-lg uppercase tracking-wide text-cyan glow-text-cyan md:text-xl">
            Sodas Italianas
          </h3>
          <span className="animate-pulse-glow rounded-full border border-pink bg-pink/15 px-4 py-2 text-sm font-bold">
            500 ml · R$ 16,90 cada
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {FLAVORS.map((f, i) => (
            <li
              key={f.id}
              className="group relative rounded-2xl px-2 py-4 text-center transition hover:-translate-y-1 hover:bg-cyan/5"
            >
              <span className="absolute left-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full border border-cyan bg-navy/80 text-[10px] font-bold text-cyan">
                {String(i + 1).padStart(2, "0")}
              </span>
              <DrinkVisual flavor={f} variant="soda" />
              <h4 className="font-display mt-3 text-base">{f.name}</h4>
              <p className="mt-1 text-xs text-white/65">{f.tagline}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="glass-panel-pink rounded-3xl p-5 md:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h3 className="glow-pink rounded-xl border border-pink px-3 py-1.5 font-display text-lg uppercase tracking-wide text-pink glow-text-pink md:text-xl">
            Bubble Teas
          </h3>
          <span className="animate-pulse-glow rounded-full border border-pink bg-pink/15 px-4 py-2 text-sm font-bold">
            500 ml · R$ 21,90 cada
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {FLAVORS.map((f, i) => (
            <li
              key={`tea-${f.id}`}
              className="group relative rounded-2xl px-2 py-4 text-center transition hover:-translate-y-1 hover:bg-pink/5"
            >
              <span className="absolute left-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full border border-cyan bg-navy/80 text-[10px] font-bold text-cyan">
                {String(i + 1).padStart(2, "0")}
              </span>
              <DrinkVisual flavor={f} variant="tea" />
              <h4 className="font-display mt-3 text-base">
                {f.name}
                <small className="mt-1 block text-[0.7rem] font-medium uppercase tracking-wide text-cyan">
                  + chá verde
                </small>
              </h4>
              <p className="mt-1 text-xs text-white/65">{f.tagline}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
