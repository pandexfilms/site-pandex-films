"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site";

const NAV = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#filmes", label: "Filmes" },
  { href: "/eventos", label: "Eventos" },
  { href: "/#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();
  // botão de contato sempre à mão; na /eventos ele já abre com a mensagem de eventos
  const cta = whatsappLink(pathname?.startsWith("/eventos") ? WHATSAPP_MESSAGES.eventos : WHATSAPP_MESSAGES.home);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid || open ? "bg-ground/95 backdrop-blur border-b border-line" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link
          href="/"
          className="flex items-center"
          aria-label="Pandex Films, página inicial"
          onClick={() => setOpen(false)}
        >
          <Image src="/logo-mark.png" alt="" width={38} height={38} priority />
        </Link>

        <nav className="ml-auto hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-ink-muted transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-0">
        <a
          href={cta}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm bg-ink px-3.5 py-2 text-xs font-semibold text-ink-inverse transition-colors hover:bg-ink-muted md:ml-8 md:px-4 md:text-sm"
        >
          Chama a Pandex
        </a>
        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-px w-6 bg-ink" />
          <span className={`mt-2 block h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className="mt-2 block h-px w-6 bg-ink" />
        </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" className="border-t border-line px-5 pb-6 md:hidden" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border-b border-line py-4 text-base"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
