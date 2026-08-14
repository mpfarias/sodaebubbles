import Image from "next/image";
import { FLAVORS } from "@/lib/data";

const SHOTS = [
  {
    src: FLAVORS[0].sodaImage,
    alt: "Soda Italiana Maçã Verde",
    caption: "Maçã Verde — soda vibrante",
  },
  {
    src: FLAVORS[3].teaImage!,
    alt: "Bubble Tea Morango",
    caption: "Morango — bubble tea",
  },
  {
    src: FLAVORS[1].sodaImage,
    alt: "Soda Italiana Limão",
    caption: "Limão — twist cítrico",
  },
  {
    src: FLAVORS[2].teaImage!,
    alt: "Bubble Tea Maracujá",
    caption: "Maracujá — tropical com bolhas",
  },
  {
    src: FLAVORS[4].sodaImage,
    alt: "Soda Italiana Cranberry",
    caption: "Cranberry — azedinho pop",
  },
  {
    src: FLAVORS[0].teaImage!,
    alt: "Bubble Tea Maçã Verde",
    caption: "Maçã Verde — + chá verde",
  },
];

export function Gallery() {
  return (
    <section id="galeria" className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
      <header className="mx-auto mb-8 max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan glow-text-cyan">
          Galeria
        </p>
        <h2 className="font-display mt-2 text-3xl md:text-4xl">Momentos com vibe S&amp;B</h2>
        <p className="mt-3 text-white/70">
          Do balcão à pista — cores, bolhas e aquela foto que pede replay.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SHOTS.map((shot) => (
          <figure
            key={shot.src}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-transparent"
          >
            <div className="relative aspect-square">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain object-center transition duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-white/75">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
