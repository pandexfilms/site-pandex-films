"use client";

import { useEffect, useRef } from "react";

// Cortina de bambu antes dos filmes: hastes claras que se abrem para os lados ao rolar,
// revelando o título da seção. Com movimento reduzido, a cortina não aparece.
const STALKS = 12;

function Stalk({ i }: { i: number }) {
  // nós em alturas diferentes para cada haste, para não parecer grade
  const offset = (i * 37) % 120;
  return (
    <div
      className="h-full flex-1"
      style={{
        backgroundColor: i % 2 ? "#ececec" : "#f5f5f5",
        backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 ${offset + 130}px, #0a0a0a ${offset + 130}px ${offset + 133}px, #d6d6d6 ${offset + 133}px ${offset + 137}px, transparent ${offset + 137}px ${offset + 260}px), linear-gradient(to right, rgba(0,0,0,.10), transparent 25%, transparent 75%, rgba(0,0,0,.14))`,
        boxShadow: "inset -1px 0 0 #0a0a0a",
      }}
    />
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
        <h2
          id="filmes-titulo"
          className="max-w-5xl text-center font-display text-[11vw] leading-[0.95] md:text-[7.5vw]"
        >
          filmes reais para marcas reais.
        </h2>
        <div aria-hidden className="pointer-events-none absolute inset-0 flex motion-reduce:hidden">
          <div className="flex w-1/2" style={{ transform: "translateX(calc(var(--open, 0) * -102%))" }}>
            {Array.from({ length: half }, (_, i) => (
              <Stalk key={i} i={i} />
            ))}
          </div>
          <div className="flex w-1/2" style={{ transform: "translateX(calc(var(--open, 0) * 102%))" }}>
            {Array.from({ length: half }, (_, i) => (
              <Stalk key={i} i={i + half} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
