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
      {/* caule que cresce em gomos de 56px: cada nó é um respiro curto com um anel um pouco mais largo */}
      <div
        className="absolute left-0 top-0 w-full origin-top"
        style={{
          height: "calc(var(--p) * 100%)",
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 51px, var(--color-ink) 51px 53px, transparent 53px 56px), repeating-linear-gradient(to bottom, var(--color-ink) 0 49px, transparent 49px 56px)",
          backgroundSize: "6px 100%, 2px 100%",
          backgroundPosition: "3px 0, 5px 0",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
}
