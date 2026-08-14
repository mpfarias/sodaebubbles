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
    <header className="site-header sticky top-0 z-50">
      <div className="site-header__bar mx-auto flex h-[4.75rem] max-w-6xl items-center gap-4 px-4 md:px-6">
        <Link
          href="#top"
          className="mr-auto flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo-sb.png"
            alt=""
            width={52}
            height={52}
            className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.45)]"
          />
          <Image
            src="/images/nome-sb.png"
            alt="Soda & Bubbles"
            width={200}
            height={60}
            className="hidden h-9 w-auto object-contain sm:block md:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/25 p-1.5 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-white/75 transition hover:bg-purple/25 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="glow-pink hidden rounded-full bg-gradient-to-r from-pink to-purple px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 md:inline-flex"
        >
          Pedir orçamento
        </a>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-pink/40 bg-pink/10 md:hidden"
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-0.5 w-4 bg-pink shadow-[0_0_8px_#ff2095] transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-4 bg-pink shadow-[0_0_8px_#ff2095] transition ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-4 bg-pink shadow-[0_0_8px_#ff2095] transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="site-header__drawer flex flex-col px-4 py-2 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-b border-white/10 py-3 text-white/85"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="mt-3 mb-2 rounded-full bg-gradient-to-r from-pink to-purple py-3 text-center text-sm font-semibold"
            onClick={() => setOpen(false)}
          >
            Pedir orçamento
          </a>
        </nav>
      )}
    </header>
  );
}
