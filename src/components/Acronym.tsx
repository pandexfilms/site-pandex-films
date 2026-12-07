import { Eyebrow } from "./ui";

// As seis letras do nome, cada uma com o que ela promete. Seção branca, como a outra metade do panda.
// Cada linha aparece conforme entra na tela (classe .reveal no globals.css).
const LETTERS = [
  { l: "P", word: "Presença", text: "A câmera entra sem atrapalhar. A marca aparece sem forçar." },
  { l: "A", word: "Autenticidade", text: "Gente de verdade, momento de verdade. Nada de cena montada." },
  { l: "N", word: "Narrativa", text: "Todo filme tem começo, meio e fim, até o de 30 segundos." },
  { l: "D", word: "Dinamismo", text: "Edição com ritmo, feita para prender quem está rolando o feed." },
  { l: "E", word: "Experiência", text: "Quem assiste sente que estava lá." },
  { l: "X", word: "Fator X", text: "Entrega em tempo real: o conteúdo chega enquanto o evento ainda acontece." },
];

export function Acronym() {
  return (
    <section aria-labelledby="pandex-titulo" className="theme-light bg-ground px-5 py-24 text-ink md:py-32">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>O que tem em cada filme</Eyebrow>
        <h2 id="pandex-titulo" className="sr-only">
          Pandex: Presença, Autenticidade, Narrativa, Dinamismo, Experiência e Fator X
        </h2>
        <ol className="mt-10 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {LETTERS.map((x) => (
            <li
              key={x.l}
              className="reveal flex items-start gap-5 border-t border-line py-7"
            >
              <span className="w-16 shrink-0 font-display text-7xl font-medium leading-[0.8] md:w-20 md:text-8xl" aria-hidden>
                {x.l.toLowerCase()}
              </span>
              <div>
                <h3 className="font-display text-2xl font-medium lowercase leading-none lg:text-[1.65rem]">{x.word}</h3>
                <p className="mt-2 text-ink-muted">{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
