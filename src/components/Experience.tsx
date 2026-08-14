import Image from "next/image";

const LED_SHOTS = [
  {
    src: "/images/led/led-apple.png",
    alt: "Copo LED Maçã Verde — base iluminada",
    label: "Maçã Verde",
    span: "col-span-2",
  },
  {
    src: "/images/led/led-lemon.png",
    alt: "Copo LED Limão — brilho amarelo",
    label: "Limão",
  },
  {
    src: "/images/led/led-passion.png",
    alt: "Copo LED Maracujá — glow tropical",
    label: "Maracujá",
  },
] as const;

export function Experience() {
  return (
    <section
      id="experiencia"
      className="relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden px-4 py-12 md:grid-cols-2 md:px-8 md:py-16"
    >
      <div className="pointer-events-none absolute right-[10%] top-[20%] h-80 w-80 rounded-full bg-pink opacity-20 blur-[100px]" />
      <div className="relative flex max-w-md flex-col items-start gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan glow-text-cyan">
          Destaque
        </p>
        <h2 className="font-display text-3xl md:text-4xl">Copo LED: a noite ganha cor</h2>
        <p className="text-white/70">
          Peça a opção com copo LED e leve a vibe S&amp;B para a festa — brilho, bolhas e sabor no
          mesmo gole. Ideal para open bar temático e fotos que viralizam.
        </p>
        <ul className="space-y-1.5 text-sm text-white/75">
          <li className="flex gap-2">
            <span className="text-lime">✦</span> Base que acende e realça as bolhas
          </li>
          <li className="flex gap-2">
            <span className="text-cyan">✦</span> Combina com sodas e bubble teas
          </li>
          <li className="flex gap-2">
            <span className="text-pink">✦</span> Perfeito para fotos e momentos VIP
          </li>
        </ul>
        <a
          href="#contato"
          className="glow-lime inline-flex rounded-full bg-lime px-5 py-3 text-sm font-semibold text-navy-deep transition hover:-translate-y-0.5"
        >
          Incluir no orçamento
        </a>
      </div>

      <div className="relative grid grid-cols-2 gap-3">
        {LED_SHOTS.map((shot) => (
          <figure
            key={shot.src}
            className={`group relative overflow-hidden rounded-3xl border border-cyan/30 bg-transparent ${
              "span" in shot ? shot.span : ""
            }`}
          >
            <div className={`relative ${"span" in shot ? "aspect-[16/11]" : "aspect-square"}`}>
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-contain object-center transition duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/20 bg-navy-deep/70 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              {shot.label} · LED
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
