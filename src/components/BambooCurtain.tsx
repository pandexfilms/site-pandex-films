"use client";

import { useEffect, useRef } from "react";
import { FILMS } from "@/lib/site";

// O vídeo que roda atrás da cortina: o recap da Imersão EVM, case de evento.
const BEHIND = FILMS.find((f) => f.slug === "imersao-evm") ?? FILMS[0];

// Cortina de bambu antes dos filmes: hastes que se abrem para os lados ao rolar,
// revelando o título da seção. Com movimento reduzido, a cortina não aparece.
const STALKS = 16;

// Gerador simples e fixo, para as hastes saírem iguais no servidor e no navegador.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

// Uma haste: tom cilíndrico (bordas escuras, brilho perto do lado esquerdo) e nós salientes.
function Stalk({ i }: { i: number }) {
  const width = 0.8 + rand(i) * 0.6; // larguras diferentes
  const tone = 225 + Math.round(rand(i + 7) * 25); // haste um pouco mais clara ou mais escura
  const c = (d: number) => `rgb(${tone - d},${tone - d},${tone - d})`;
  const nodes: number[] = [];
  let y = -rand(i + 3) * 18;
  while (y < 110) {
    nodes.push(y);
    y += 16 + rand(i * 13 + nodes.length) * 12; // de 16% a 28% da altura entre nós
  }
  return (
    <div
      className="relative h-full rounded-[3px]"
      style={{
        flexGrow: width,
        background: `linear-gradient(90deg, ${c(110)} 0%, ${c(30)} 18%, ${c(-20)} 34%, ${c(0)} 52%, ${c(45)} 80%, ${c(120)} 100%)`,
      }}
    >
      {nodes.map((top, k) => (
        <span
          key={k}
          className="absolute -inset-x-[5%] h-[9px] rounded-full"
          style={{
            top: `${top}%`,
            background: `linear-gradient(90deg, ${c(140)} 0%, ${c(50)} 20%, ${c(-10)} 38%, ${c(30)} 70%, ${c(150)} 100%)`,
            boxShadow: "0 2px 0 rgba(0,0,0,.35), 0 -1px 0 rgba(255,255,255,.4)",
          }}
        />
      ))}
    </div>
  );
}

export function BambooCurtain() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 1;
      el.style.setProperty("--open", String(1 - Math.pow(1 - p, 2)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const half = STALKS / 2;
  return (
    <section ref={ref} aria-labelledby="filmes-titulo" className="relative h-[200vh] bg-ground motion-reduce:h-auto">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden px-5 motion-reduce:static motion-reduce:h-auto motion-reduce:py-24">
        <div className="absolute inset-0 overflow-hidden motion-reduce:hidden" aria-hidden>
          <iframe
            src={`https://player.vimeo.com/video/${BEHIND.vimeoId}?background=1&autoplay=1&loop=1&muted=1&quality=1080p`}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
            allow="autoplay; fullscreen"
            loading="lazy"
            title="Vídeo de fundo"
            tabIndex={-1}
          />
          <div className="absolute inset-0 bg-scrim" />
        </div>
        <h2
          id="filmes-titulo"
          className="relative max-w-5xl text-center font-display text-[11vw] font-medium leading-[0.95] md:text-[7.5vw]"
        >
          filmes reais para marcas reais.
        </h2>
        <div aria-hidden className="pointer-events-none absolute inset-0 flex motion-reduce:hidden">
          <div className="flex w-1/2 gap-[5px] pr-[3px]" style={{ transform: "translateX(calc(var(--open, 0) * -104%))" }}>
            {Array.from({ length: half }, (_, i) => (
              <Stalk key={i} i={i} />
            ))}
          </div>
          <div className="flex w-1/2 gap-[5px] pl-[3px]" style={{ transform: "translateX(calc(var(--open, 0) * 104%))" }}>
            {Array.from({ length: half }, (_, i) => (
              <Stalk key={i} i={i + half} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
