# Soda & Bubbles

Landing page em **Next.js 15** da marca Soda & Bubbles: cardápio, kits de eventos, quiz de sabor e formulário de orçamento.

## Rodar local

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## O que tem no site

- Hero + identidade visual (logo S&B)
- Cardápio: Sodas Italianas e Bubble Teas
- Kits para casamento, aniversário, corporativo e chá/revelação
- Copo LED / experiência
- Quiz “Qual sabor combina com você?”
- Galeria
- Formulário de eventos com estimativa de volume (`POST /api/contato` → `data/leads.json`)
- FAQ + botão flutuante WhatsApp

## Personalizar

- Número do WhatsApp: `src/lib/whatsapp.ts` (`61 9 9972-9293`)
- Preços e kits: `src/lib/data.ts`
