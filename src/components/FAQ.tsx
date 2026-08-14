"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/data";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
      <header className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan glow-text-cyan">
          FAQ
        </p>
        <h2 className="font-display mt-2 text-3xl md:text-4xl">Dúvidas que mais pipocam</h2>
      </header>
      <div className="space-y-2">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-white/12 bg-navy/50"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left font-display text-lg"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.q}
                <span className={`text-cyan transition ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
              {isOpen && (
                <p className="border-t border-white/10 px-4 pb-4 pt-3 text-sm text-white/70">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
