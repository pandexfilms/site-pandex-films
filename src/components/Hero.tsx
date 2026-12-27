"use client";

import { useEffect, useRef } from "react";
import { HERO_POSTER, HERO_VIDEO_VIMEO_ID, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site";
import { BackgroundVideo } from "./BackgroundVideo";
import { PrimaryLink, SecondaryLink } from "./ui";

// Topo: a página abre preta com o panda no centro. O vídeo aparece por dentro do rosto do panda
// e, conforme a pessoa rola, o panda cresce até o vídeo tomar a tela. Texto e botões ficam visíveis desde o início.
// A máscara fica numa camada preta por cima do vídeo (preto em tudo, menos no rosto do panda).
const FOREHEAD_Y = 22; // altura da testa do panda no símbolo, em %: é para onde o zoom vai.
const START_Y = 34; // posição inicial do panda: acima do centro, pra sobrar espaço pro texto

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const total = el.offsetHeight - window.innerHeight;
      const raw = reduce || total <= 0 ? 1 : Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      const z = Math.min(1, raw / 0.9); // o zoom termina em 90% do trecho
      const start = Math.min(window.innerWidth, window.innerHeight) * 0.46;
      const end = window.innerHeight * 11;
      const size = start * Math.pow(end / start, z);
      el.style.setProperty("--s", `${size}px`);
      el.style.setProperty("--py", `${START_Y - (START_Y - FOREHEAD_Y) * z}%`);
      el.style.setProperty("--veil", String(z >= 1 ? 0 : 1));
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
    <section id="inicio" ref={ref} className="relative h-[170vh] bg-brand-black motion-reduce:h-[100svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <BackgroundVideo vimeoId={HERO_VIDEO_VIMEO_ID} poster={HERO_POSTER} />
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
            WebkitMaskSize: "100% 100%, var(--s, 46vmin) var(--s, 46vmin)",
            maskSize: "100% 100%, var(--s, 46vmin) var(--s, 46vmin)",
            WebkitMaskPosition: "0 0, 50% var(--py, 34%)",
            maskPosition: "0 0, 50% var(--py, 34%)",
          }}
        />

        {/* fade fixo no pé: segura a leitura do texto em qualquer ponto do zoom */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-b from-transparent to-brand-black" aria-hidden />

        <div className="absolute inset-0 flex flex-col justify-end px-5 pb-10 md:pb-14">
          {/* texto e botões ficam embaixo: o resto da tela é do vídeo */}
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-ink md:text-xs md:tracking-[0.14em]">
                Produtora audiovisual · Recife &amp; Brasil
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-3xl font-medium lowercase leading-[1.02] md:text-5xl">
                a emoção não acaba. ela vira filme.
              </h1>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <PrimaryLink href={whatsappLink(WHATSAPP_MESSAGES.home)} external>
                Chama a Pandex
              </PrimaryLink>
              <SecondaryLink href="#filmes">Ver filmes</SecondaryLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
