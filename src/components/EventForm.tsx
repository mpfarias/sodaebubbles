"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  EVENT_TYPES,
  FLAVORS,
  estimateCups,
  type EventType,
  type FlavorId,
} from "@/lib/data";
import { whatsappEventUrl } from "@/lib/whatsapp";

const PRODUCTS = [
  { id: "sodas", label: "Sodas italianas" },
  { id: "teas", label: "Bubble teas" },
  { id: "estacao", label: "Estação / open bar no local" },
  { id: "entrega", label: "Entrega de kits prontos" },
];

const initial = {
  name: "",
  email: "",
  phone: "",
  eventType: "" as "" | EventType,
  eventDate: "",
  guests: 40,
  city: "",
  products: [] as string[],
  flavors: [] as FlavorId[],
  ledCups: true,
  customLabel: false,
  message: "",
};

export function EventForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [successMsg, setSuccessMsg] = useState("");

  const estimate = useMemo(() => estimateCups(form.guests), [form.guests]);

  const waHref = useMemo(() => {
    const typeLabel =
      EVENT_TYPES.find((t) => t.value === form.eventType)?.label ?? form.eventType;
    return whatsappEventUrl({
      name: form.name || undefined,
      eventType: typeLabel || undefined,
      eventDate: form.eventDate
        ? new Date(form.eventDate + "T12:00:00").toLocaleDateString("pt-BR")
        : undefined,
      guests: form.guests,
      city: form.city || undefined,
    });
  }, [form.name, form.eventType, form.eventDate, form.guests, form.city]);

  function toggleProduct(id: string) {
    setForm((f) => ({
      ...f,
      products: f.products.includes(id)
        ? f.products.filter((p) => p !== id)
        : [...f.products, id],
    }));
  }

  function toggleFlavor(id: FlavorId) {
    setForm((f) => ({
      ...f,
      flavors: f.flavors.includes(id)
        ? f.flavors.filter((x) => x !== id)
        : [...f.flavors, id],
    }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrors([]);

    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok: boolean;
        errors?: string[];
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("err");
        setErrors(data.errors ?? ["Falha ao enviar."]);
        return;
      }

      setStatus("ok");
      setSuccessMsg(data.message ?? "Enviado!");
      setForm(initial);
    } catch {
      setStatus("err");
      setErrors(["Erro de conexão. Tente de novo."]);
    }
  }

  return (
    <section id="contato" className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
      <header className="mx-auto mb-8 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pink glow-text-pink">
          Orçamento de eventos
        </p>
        <h2 className="font-display mt-2 text-3xl md:text-4xl">
          Conte a festa — a gente monta o brinde
        </h2>
        <p className="mt-3 text-white/70">
          Preencha e receba uma proposta com volume sugerido, sabores e opcionais (LED,
          personalização).
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <form
          onSubmit={onSubmit}
          className="glass-panel-pink space-y-5 rounded-3xl p-5 md:p-7"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nome">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="field"
                placeholder="Seu nome"
              />
            </Field>
            <Field label="E-mail">
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="field"
                placeholder="voce@email.com"
              />
            </Field>
            <Field label="WhatsApp">
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="field"
                placeholder="(11) 99999-9999"
              />
            </Field>
            <Field label="Cidade">
              <input
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="field"
                placeholder="São Paulo"
              />
            </Field>
            <Field label="Tipo de evento">
              <select
                required
                value={form.eventType}
                onChange={(e) =>
                  setForm({ ...form, eventType: e.target.value as EventType })
                }
                className="field"
              >
                <option value="" disabled>
                  Selecione
                </option>
                {EVENT_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Data do evento">
              <input
                required
                type="date"
                value={form.eventDate}
                onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                className="field"
              />
            </Field>
          </div>

          <Field label={`Convidados: ${form.guests}`}>
            <input
              type="range"
              min={10}
              max={300}
              step={5}
              value={form.guests}
              onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
              className="w-full accent-pink"
            />
          </Field>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-white/90">
              O que você precisa?
            </legend>
            <div className="flex flex-wrap gap-2">
              {PRODUCTS.map((p) => {
                const on = form.products.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleProduct(p.id)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      on
                        ? "border-cyan bg-cyan/20 text-cyan"
                        : "border-white/20 text-white/75 hover:border-white/40"
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-white/90">
              Sabores favoritos (opcional)
            </legend>
            <div className="flex flex-wrap gap-2">
              {FLAVORS.map((f) => {
                const on = form.flavors.includes(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => toggleFlavor(f.id)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      on ? "text-navy-deep" : "border-white/20 text-white/75"
                    }`}
                    style={
                      on
                        ? { background: f.color, borderColor: f.color }
                        : { borderColor: `${f.color}66` }
                    }
                  >
                    {f.name}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-wrap gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.ledCups}
                onChange={(e) => setForm({ ...form, ledCups: e.target.checked })}
                className="accent-lime"
              />
              Quero opção <strong className="text-lime">Copo LED</strong>
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.customLabel}
                onChange={(e) => setForm({ ...form, customLabel: e.target.checked })}
                className="accent-pink"
              />
              Etiqueta / nome personalizado
            </label>
          </div>

          <Field label="Detalhes do evento">
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="field min-h-28 resize-y"
              placeholder="Horário, local, tema das cores, se precisa de equipe no local…"
            />
          </Field>

          {errors.length > 0 && (
            <ul className="rounded-2xl border border-pink/40 bg-pink/10 px-4 py-3 text-sm text-pink">
              {errors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          )}

          {status === "ok" && (
            <p className="rounded-2xl border border-lime/40 bg-lime/10 px-4 py-3 text-sm text-lime">
              {successMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="glow-pink w-full rounded-full bg-pink py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === "loading" ? "Enviando…" : "Solicitar orçamento"}
          </button>
        </form>

        <aside className="space-y-4">
          <div className="glow-cyan rounded-3xl border border-cyan/35 bg-navy/70 p-6">
            <h3 className="font-display text-xl text-cyan">Estimativa rápida</h3>
            <p className="mt-2 text-sm text-white/70">
              Para ~{form.guests} convidados, sugerimos (com margem de refil):
            </p>
            <ul className="mt-4 space-y-3 font-display text-2xl">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-base text-white/70">Sodas</span>
                <span>{estimate.sodas}</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-base text-white/70">Bubble teas</span>
                <span>{estimate.teas}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-base text-lime">Copos LED</span>
                <span className="text-lime">{estimate.leds}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-white/55">
              Valores finais dependem de sabores, deslocamento e personalização. Esta é só uma
              prévia para ajudar no planejamento.
            </p>
          </div>

          <div className="rounded-3xl border border-pink/30 bg-pink/10 p-6">
            <h3 className="font-display text-xl glow-text-pink text-pink">
              Vem provar essa explosão de sabores!
            </h3>
            <p className="mt-2 text-sm text-white/75">
              Prefere falar agora? Chame no WhatsApp e diga a data da festa.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-lime px-4 py-2.5 text-sm font-semibold text-navy-deep"
            >
              Abrir WhatsApp
            </a>
          </div>
        </aside>
      </div>

      </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-semibold text-white/90">{label}</span>
      {children}
    </label>
  );
}
