const FEATURES = [
  {
    title: "Colorido",
    text: "Sabores vibrantes que brilham no copo.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" aria-hidden>
        <path d="M32 8c8 10 22 14 22 28a22 22 0 1 1-44 0c0-14 14-18 22-28Z" fill="url(#splash)" opacity=".9" />
        <circle cx="22" cy="36" r="4" fill="#00E5FF" />
        <circle cx="38" cy="30" r="3" fill="#FF2095" />
        <circle cx="34" cy="44" r="2.5" fill="#FFD600" />
        <defs>
          <linearGradient id="splash" x1="10" y1="8" x2="54" y2="56">
            <stop stopColor="#00E5FF" />
            <stop offset=".45" stopColor="#FF2095" />
            <stop offset="1" stopColor="#FFD600" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Refrescante",
    text: "Geladas, leves e feitas na hora.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" aria-hidden>
        <path d="M32 10v8M32 46v8M10 32h8M46 32h8M16 16l6 6M42 42l6 6M48 16l-6 6M22 42l-6 6" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="32" r="10" stroke="#00E5FF" strokeWidth="3" />
      </svg>
    ),
  },
  {
    title: "Com bolhas",
    text: "Textura crocante e diversão em cada gole.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" aria-hidden>
        <circle cx="24" cy="38" r="10" fill="#00E5FF" opacity=".85" />
        <circle cx="40" cy="28" r="8" fill="#A855F7" opacity=".9" />
        <circle cx="44" cy="44" r="6" fill="#FF2095" />
      </svg>
    ),
  },
  {
    title: "Copo LED",
    text: "A opção que transforma a noite — e a festa.",
    icon: (
      <svg viewBox="0 0 64 64" className="h-9 w-9" fill="none" aria-hidden>
        <path d="M22 18h20l-2 30a8 8 0 0 1-8 7 8 8 0 0 1-8-7l-2-30Z" fill="#0A1A3A" stroke="#39FF14" strokeWidth="2.5" />
        <path d="M28 10h8v10h-8V10Z" fill="#39FF14" opacity=".7" />
        <path d="M32 4v8" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="32" cy="34" rx="6" ry="10" fill="#FF2095" opacity=".55" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-4 pb-12 md:grid-cols-4 md:px-8 md:pb-16" aria-label="Diferenciais">
      {FEATURES.map((f) => (
        <article key={f.title} className="px-2 py-4 text-center">
          <div className="glow-cyan mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full border border-cyan/45 bg-cyan/10">
            {f.icon}
          </div>
          <h2 className="font-display text-lg">{f.title}</h2>
          <p className="mt-1 text-sm text-white/70">{f.text}</p>
        </article>
      ))}
    </section>
  );
}
