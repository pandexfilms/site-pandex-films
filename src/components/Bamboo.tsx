"use client";

import { useEffect, useRef } from "react";

// Bambu na lateral esquerda: cresce, com nós, conforme a página rola.
// Só aparece em telas largas, onde sobra margem para ele.
export function Bamboo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ref.current?.style.setProperty("--p", String(p));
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
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed bottom-6 left-2 top-20 z-30 hidden w-3 lg:block"
      style={{ ["--p" as string]: 0 }}
    >
      {/* trilho apagado */}
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line" />
      {/* caule que cresce, com um nó a cada 56px */}
      <div
        className="absolute left-0 top-0 w-full origin-top"
        style={{
          height: "calc(var(--p) * 100%)",
          backgroundImage:
            "linear-gradient(to right, transparent 5px, var(--color-ink) 5px, var(--color-ink) 7px, transparent 7px), repeating-linear-gradient(to bottom, transparent 0 54px, var(--color-ink) 54px 56px)",
        }}
      />
    </div>
  );
}
