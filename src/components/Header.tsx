"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#kits", label: "Eventos" },
  { href: "#quiz", label: "Quiz" },
  { href: "#contato", label: "Orçamento" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 flex h-[4.5rem] items-center gap-4 border-b border-cyan/15 bg-navy-deep/75 px-4 backdrop-blur-xl md:px-8">
      <Link href="#top" className="mr-auto flex items-center gap-2.5" onClick={() => setOpen(false)}>
        <Image
          src="/images/logo-sb.png"
          alt=""
          width={52}
          height={52}
          className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_0_10px_rgba(0,229,255,0.45)]"
        />
        <Image
          src="/images/nome-sb.png"
          alt="Soda & Bubbles"
          width={200}
          height={60}
          className="hidden h-9 w-auto object-contain sm:block md:h-10"
        />
      </Link>

      <nav className="hidden items-center gap-6 text-sm font-medium text-white/70 md:flex">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="transition hover:text-cyan hover:glow-text-cyan">
            {l.label}
          </a>
        ))}
      </nav>

      <a
        href="#contato"
        className="glow-pink hidden rounded-full bg-pink px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 md:inline-flex"
      >
        Pedir orçamento
      </a>

      <button
        type="button"
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-cyan/40 md:hidden"
        aria-expanded={open}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`block h-0.5 w-4 bg-cyan shadow-[0_0_8px_#00e5ff] transition ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`block h-0.5 w-4 bg-cyan shadow-[0_0_8px_#00e5ff] transition ${open ? "opacity-0" : ""}`} />
        <span className={`block h-0.5 w-4 bg-cyan shadow-[0_0_8px_#00e5ff] transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>

      {open && (
        <nav className="absolute left-0 right-0 top-full flex flex-col border-b border-cyan/20 bg-navy-deep/95 px-4 py-2 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-b border-white/5 py-3 text-white/80"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
