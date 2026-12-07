import { Eyebrow, Section } from "./ui";

// Sobre: a frase da marca grande, como manifesto; o texto corre numa coluna estreita à direita.
export function About() {
  return (
    <Section id="sobre" className="bg-ground">
      <Eyebrow>Sobre a Pandex</Eyebrow>
      <h2 className="mt-6 font-display text-6xl font-medium lowercase leading-[0.92] md:text-[9rem]">
        percepção
        <br />
        <span className="text-ink-muted">gera valor.</span>
      </h2>
      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12">
        <div className="space-y-5 text-lg leading-relaxed text-ink-muted md:col-span-5 md:col-start-7">
          <p>
            Tem empresa que é muito melhor do que parece. O evento foi incrível e sobrou foto de celular. A marca é
            séria e o vídeo não mostra isso.
          </p>
          <p>
            A Pandex Films existe pra fechar essa distância. A gente filma pessoas reais, momentos reais e transforma
            isso em filme, com direção e edição pensadas pra onde o vídeo vai circular depois.
          </p>
        </div>
        <p className="border-l-2 border-ink pl-5 font-display text-2xl font-medium lowercase leading-snug md:col-span-5 md:col-start-7 md:text-3xl">
          numa época de conteúdo gerado por IA, o que é real vale mais.
        </p>
      </div>
    </Section>
  );
}
