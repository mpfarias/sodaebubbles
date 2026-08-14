import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import type { ContactPayload, EventType, FlavorId } from "@/lib/data";

const EVENT_TYPES: EventType[] = [
  "casamento",
  "aniversario",
  "formatura",
  "corporativo",
  "cha-bebe",
  "festa-infantil",
  "outro",
];

const FLAVORS: FlavorId[] = ["apple", "lemon", "passion", "berry", "cran"];

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const eventType = body.eventType as EventType | undefined;
    const eventDate = String(body.eventDate ?? "").trim();
    const guests = Number(body.guests);
    const city = String(body.city ?? "").trim();
    const products = Array.isArray(body.products)
      ? body.products.map(String)
      : [];
    const flavors = Array.isArray(body.flavors)
      ? (body.flavors.filter((f): f is FlavorId =>
          FLAVORS.includes(f as FlavorId)
        ) as FlavorId[])
      : [];
    const ledCups = Boolean(body.ledCups);
    const customLabel = Boolean(body.customLabel);
    const message = String(body.message ?? "").trim();

    const errors: string[] = [];
    if (name.length < 2) errors.push("Informe seu nome.");
    if (!isEmail(email)) errors.push("E-mail inválido.");
    if (!isPhone(phone)) errors.push("Telefone/WhatsApp inválido.");
    if (!eventType || !EVENT_TYPES.includes(eventType)) {
      errors.push("Selecione o tipo de evento.");
    }
    if (!eventDate) errors.push("Informe a data do evento.");
    if (!Number.isFinite(guests) || guests < 1 || guests > 2000) {
      errors.push("Informe o número de convidados (1–2000).");
    }
    if (city.length < 2) errors.push("Informe a cidade.");
    if (products.length === 0) {
      errors.push("Escolha ao menos um produto de interesse.");
    }

    if (errors.length) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const payload: ContactPayload & { createdAt: string; id: string } = {
      id: `evt_${Date.now()}`,
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      eventType: eventType!,
      eventDate,
      guests,
      city,
      products,
      flavors,
      ledCups,
      customLabel,
      message,
    };

    const dataDir = path.join(process.cwd(), "data");
    await fs.mkdir(dataDir, { recursive: true });
    const file = path.join(dataDir, "leads.json");

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      existing = JSON.parse(raw) as unknown[];
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.push(payload);
    await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({
      ok: true,
      message:
        "Pedido recebido! Em breve a equipe S&B retorna com o orçamento.",
      id: payload.id,
    });
  } catch {
    return NextResponse.json(
      { ok: false, errors: ["Não foi possível enviar. Tente novamente."] },
      { status: 500 }
    );
  }
}
