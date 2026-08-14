import Image from "next/image";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:px-8 md:py-14"
    >
      <div className="flex max-w-lg flex-col items-start gap-4">
        <p className="glow-cyan inline-flex rounded-full border border-cyan bg-black/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]">
          Sip. Pop. Refresh.
        </p>
        <h1 className="m-0 w-full max-w-md">
          <span className="sr-only">Soda &amp; Bubbles</span>
          <Image
            src="/images/nome-sb.png"
            alt="Soda & Bubbles"
            width={720}
            height={220}
            priority
            className="h-auto w-full drop-shadow-[0_0_24px_rgba(0,229,255,0.35)]"
          />
        </h1>
        <p className="max-w-md text-lg text-white/70">
          Mais que uma bebida… uma experiência de sabores — no balcão ou na sua festa.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <a
            href="#cardapio"
            className="glow-cyan inline-flex rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-navy-deep transition hover:-translate-y-0.5"
          >
            Ver cardápio
          </a>
          <a
            href="#kits"
            className="inline-flex rounded-full border border-cyan/55 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:glow-cyan"
          >
            Kits para eventos
          </a>
        </div>
      </div>

      <div className="relative grid place-items-center">
        <div
          className="animate-float absolute aspect-square w-[min(80%,22rem)] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "conic-gradient(from 180deg, #00E5FF, #FF2095, #FFD600, #39FF14, #00E5FF)",
          }}
        />
        <Image
          src="/images/logo-sb.png"
          alt=""
          width={560}
          height={560}
          priority
          className="animate-logo-glow relative w-full max-w-md drop-shadow-2xl"
        />
      </div>
    </section>
  );
}
