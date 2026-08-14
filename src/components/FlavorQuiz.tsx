"use client";

import { useMemo, useState } from "react";
import { FLAVORS, QUIZ_STEPS, type FlavorId } from "@/lib/data";

type Scores = Partial<Record<FlavorId, number>>;

export function FlavorQuiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Scores>({});
  const [done, setDone] = useState(false);

  const winner = useMemo(() => {
    const entries = Object.entries(scores) as [FlavorId, number][];
    if (!entries.length) return null;
    entries.sort((a, b) => b[1] - a[1]);
    return FLAVORS.find((f) => f.id === entries[0][0]) ?? null;
  }, [scores]);

  function pick(optionScores: Scores) {
    setScores((prev) => {
      const next = { ...prev };
      for (const [k, v] of Object.entries(optionScores) as [FlavorId, number][]) {
        next[k] = (next[k] ?? 0) + v;
      }
      return next;
    });

    if (step >= QUIZ_STEPS.length - 1) {
      setDone(true);
    } else {
      setStep((s) => s + 1);
    }
  }

  function reset() {
    setStep(0);
    setScores({});
    setDone(false);
  }

  const current = QUIZ_STEPS[step];

  return (
    <section id="quiz" className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
      <div className="glass-panel mx-auto max-w-2xl rounded-3xl p-6 md:p-8">
        <header className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">
            Quiz divertido
          </p>
          <h2 className="font-display mt-2 text-3xl">Qual sabor combina com você?</h2>
          <p className="mt-2 text-sm text-white/70">
            3 perguntas rápidas — descubra seu match S&amp;B (e já leve a dica para o evento).
          </p>
        </header>

        {!done ? (
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-cyan">
              Pergunta {step + 1} de {QUIZ_STEPS.length}
            </p>
            <h3 className="font-display mb-4 text-xl">{current.question}</h3>
            <div className="grid gap-2">
              {current.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => pick(opt.scores as Scores)}
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-left text-sm font-medium transition hover:border-cyan/50 hover:bg-cyan/10"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center">
            {winner && (
              <div className="relative mx-auto mb-4 h-36 w-36 overflow-hidden rounded-full border-2 bg-transparent"
                style={{
                  borderColor: winner.color,
                  boxShadow: `0 0 28px ${winner.color}88`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={winner.sodaImage}
                  alt={winner.name}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <p className="text-sm text-white/70">Seu sabor match é</p>
            <h3 className="font-display text-3xl" style={{ color: winner?.color }}>
              {winner?.name}
            </h3>
            <p className="mt-2 text-white/70">{winner?.tagline}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="#contato"
                className="glow-pink rounded-full bg-pink px-5 py-2.5 text-sm font-semibold"
              >
                Incluir no orçamento
              </a>
              <button
                type="button"
                onClick={reset}
                className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold"
              >
                Refazer quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
