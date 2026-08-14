import Image from "next/image";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-cyan/15 px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo-sb.png"
            alt=""
            width={48}
            height={48}
            className="h-11 w-11 object-contain"
          />
          <Image
            src="/images/nome-sb.png"
            alt="Soda & Bubbles"
            width={180}
            height={54}
            className="h-9 w-auto object-contain"
          />
        </div>
        <nav className="flex flex-wrap gap-4 text-sm text-white/65">
          <a href="#cardapio" className="hover:text-cyan">
            Cardápio
          </a>
          <a href="#kits" className="hover:text-cyan">
            Eventos
          </a>
          <a href="#contato" className="hover:text-cyan">
            Orçamento
          </a>
          <a href="#faq" className="hover:text-cyan">
            FAQ
          </a>
        </nav>
        <p className="text-sm text-white/55">
          © {year} Soda &amp; Bubbles. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
