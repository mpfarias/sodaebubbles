/** WhatsApp comercial Soda & Bubbles (DDI 55 + DDD 61) */
export const WHATSAPP_NUMBER = "5561999729293";

const DEFAULT_MESSAGE =
  "Olá, Soda & Bubbles! 👋 Vim pelo site e quero saber mais sobre as bebidas e opções para eventos.";

const EVENT_MESSAGE =
  "Olá, Soda & Bubbles! 👋 Vim pelo site e quero um orçamento para evento (casamento, aniversário ou outro). Podem me ajudar?";

export function whatsappUrl(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function whatsappEventUrl(details?: {
  name?: string;
  eventType?: string;
  eventDate?: string;
  guests?: number;
  city?: string;
}): string {
  if (!details?.eventType && !details?.guests) {
    return whatsappUrl(EVENT_MESSAGE);
  }

  const lines = [
    "Olá, Soda & Bubbles! 👋",
    "Vim pelo site e quero um orçamento para evento.",
    "",
    details.name ? `Nome: ${details.name}` : null,
    details.eventType ? `Tipo: ${details.eventType}` : null,
    details.eventDate ? `Data: ${details.eventDate}` : null,
    details.guests ? `Convidados: ${details.guests}` : null,
    details.city ? `Cidade: ${details.city}` : null,
    "",
    "Podem me retornar com valores e disponibilidade?",
  ].filter(Boolean);

  return whatsappUrl(lines.join("\n"));
}

export const WHATSAPP_DEFAULT_URL = whatsappUrl();
export const WHATSAPP_EVENT_URL = whatsappEventUrl();
