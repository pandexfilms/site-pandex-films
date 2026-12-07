"use client";

import { useEffect, useRef } from "react";
import { HERO_VIDEO_VIMEO_ID, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site";
import { Eyebrow, PrimaryLink, SecondaryLink } from "./ui";

// Topo: a página abre preta com o panda no centro. O vídeo aparece por dentro do rosto do panda
// e, conforme a pessoa rola, o panda cresce até o vídeo tomar a tela. No fim entram texto, botões e logo.
// A máscara fica numa camada preta por cima do vídeo (preto em tudo, menos no rosto do panda).
const FOREHEAD_Y = 22; // altura da testa do panda no símbolo, em %: é para onde o zoom vai.

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const total = el.offsetHeight - window.innerHeight;
      const raw = reduce || total <= 0 ? 1 : Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      const z = Math.min(1, raw / 0.8); // o zoom termina em 80% do trecho; o resto é do texto
      const start = Math.min(window.innerWidth, window.innerHeight) * 0.42;
      const end = window.innerHeight * 11;
      const size = start * Math.pow(end / start, z);
      el.style.setProperty("--s", `${size}px`);
      el.style.setProperty("--py", `${50 - (50 - FOREHEAD_Y) * z}%`);
      el.style.setProperty("--veil", String(z >= 1 ? 0 : 1));
      el.style.setProperty("--hint", String(Math.max(0, 1 - raw * 6)));
      const show = Math.min(1, Math.max(0, (raw - 0.8) / 0.15));
      el.style.setProperty("--show", String(show));
      if (content.current) content.current.style.pointerEvents = show > 0.5 ? "auto" : "none";
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="inicio" ref={ref} className="relative h-[200vh] bg-brand-black motion-reduce:h-[100svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <iframe
          src={`https://player.vimeo.com/video/${HERO_VIDEO_VIMEO_ID}?background=1&autoplay=1&loop=1&muted=1&quality=1080p`}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
          allow="autoplay; fullscreen"
          title="Vídeo de fundo"
          tabIndex={-1}
          aria-hidden
        />
        {/* véu para o texto do fim, que cresce junto com ele */}
        <div className="absolute inset-0 bg-scrim" style={{ opacity: "var(--show, 0)" }} aria-hidden />
        <div
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-ground"
          style={{ opacity: "var(--show, 0)" }}
          aria-hidden
        />
        {/* camada preta com o panda vazado */}
        <div
          aria-hidden
          className="absolute inset-0 bg-brand-black"
          style={{
            opacity: "var(--veil, 1)",
            WebkitMaskImage: "linear-gradient(#000 0 0), url(/logo-mark.png)",
            maskImage: "linear-gradient(#000 0 0), url(/logo-mark.png)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "100% 100%, var(--s, 42vmin) var(--s, 42vmin)",
            maskSize: "100% 100%, var(--s, 42vmin) var(--s, 42vmin)",
            WebkitMaskPosition: "0 0, 50% var(--py, 50%)",
            maskPosition: "0 0, 50% var(--py, 50%)",
          }}
        />

        <p
          className="absolute inset-x-0 bottom-8 text-center text-xs font-medium uppercase tracking-[0.14em] text-ink-muted"
          style={{ opacity: "var(--hint, 1)" }}
          aria-hidden
        >
          Role para entrar
        </p>

        <div
          ref={content}
          className="absolute inset-0 flex flex-col justify-end px-5 pb-6 md:pb-8"
          style={{ opacity: "var(--show, 0)", pointerEvents: "none" }}
        >
          {/* texto e botões ficam embaixo, logo acima do nome: o meio da tela é do vídeo */}
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Produtora audiovisual · Recife</Eyebrow>
              <h1 className="mt-4 max-w-xl font-display text-3xl font-medium lowercase leading-[1.02] md:text-5xl">
                <span className="text-ink-muted">a emoção não acaba.</span> ela vira filme.
              </h1>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <PrimaryLink href={whatsappLink(WHATSAPP_MESSAGES.home)} external>
                Chama a Pandex
              </PrimaryLink>
              <SecondaryLink href="#filmes">Ver filmes</SecondaryLink>
            </div>
          </div>
          {/* "pandex" com 13vw e "films" com 43% disso: juntos ocupam ~93% da largura */}
          <p
            className="mt-8 flex items-baseline justify-center gap-[1.2vw] border-t border-line pt-6 font-display leading-[0.85] text-ink select-none md:mt-10"
            aria-hidden
          >
            <span className="text-[13vw]">pandex</span>
            <span className="text-[5.6vw]">films</span>
          </p>
        </div>
      </div>
    </section>
  );
}
