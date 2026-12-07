"use client";

import { useEffect, useState } from "react";
import { Eyebrow } from "./ui";

// As seis letras formam "pandex" grande, lado a lado. Funciona como carrossel:
// uma letra fica em destaque por vez e, embaixo, aparece o que ela significa.
// Passa sozinho a cada poucos segundos. Passar o mouse sobre uma letra mostra ela (no celular, tocar).
// Com movimento reduzido, não passa sozinho.
const LETTERS = [
  { l: "p", word: "presença", text: "Câmera discreta no meio do evento. As pessoas esquecem que estão sendo filmadas, e é aí que o filme acontece." },
  { l: "a", word: "autenticidade", text: "Nada de cena montada nem banco de imagem. O que aparece no filme aconteceu de verdade." },
  { l: "n", word: "narrativa", text: "Todo filme tem começo, meio e fim, até o reels de 30 segundos. Vídeo solto ninguém lembra." },
  { l: "d", word: "dinamismo", text: "Edição com ritmo, pensada para prender quem está rolando o feed já nos primeiros segundos." },
  { l: "e", word: "experiência", text: "Quem não foi sente que estava lá. Quem foi quer voltar na próxima edição." },
  { l: "x", word: "fator x", text: "Conteúdo editado e entregue durante o evento, enquanto o assunto ainda está quente." },
];
const STEP_MS = 3500;

export function Acronym() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % LETTERS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, paused, reduce]);

  const current = LETTERS[active];

  return (
    <section aria-labelledby="pandex-titulo" className="theme-light bg-ground px-5 py-24 text-ink md:py-32">
      <div
        className="mx-auto max-w-6xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <Eyebrow>O que tem em cada filme</Eyebrow>
        <h2 id="pandex-titulo" className="sr-only">
          Pandex: presença, autenticidade, narrativa, dinamismo, experiência e fator X
        </h2>

        {/* a palavra, letra por letra */}
        <div role="tablist" aria-label="Letras de Pandex" className="mt-10 flex justify-between">
          {LETTERS.map((x, i) => (
            <button
              key={x.l}
              role="tab"
              id={`pandex-tab-${i}`}
              aria-selected={i === active}
              aria-controls="pandex-painel"
              aria-label={x.word}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`font-display text-[min(14vw,11.5rem)] font-medium leading-[0.8] transition-colors duration-500 ${
                i === active ? "text-ink" : "text-ink/15 hover:text-ink/40"
              }`}
            >
              {x.l}
            </button>
          ))}
        </div>

        {/* barra de progresso: um trecho por letra; o ativo enche enquanto a letra está em destaque */}
        <div className="mt-6 grid grid-cols-6 gap-2" aria-hidden>
          {LETTERS.map((x, i) => (
            <span key={x.l} className="h-[2px] overflow-hidden bg-line">
              <span
                key={i === active ? `on-${active}` : "off"}
                className={`block h-full bg-ink ${i < active ? "w-full" : "w-0"}`}
                style={
                  i === active
                    ? reduce || paused
                      ? { width: "100%" }
                      : { animation: `pandex-fill ${STEP_MS}ms linear forwards` }
                    : undefined
                }
              />
            </span>
          ))}
        </div>

        <div
          id="pandex-painel"
          role="tabpanel"
          aria-labelledby={`pandex-tab-${active}`}
          className="mt-10 grid min-h-[9rem] gap-3 md:grid-cols-12 md:gap-10"
        >
          <p key={`w-${active}`} className="pandex-in font-display text-4xl font-medium leading-none md:col-span-7 md:text-6xl">
            {current.word}
          </p>
          <p key={`t-${active}`} className="pandex-in text-lg leading-relaxed text-ink-muted md:col-span-5 md:col-start-8 md:text-xl">
            {current.text}
          </p>
        </div>
      </div>
    </section>
  );
}
