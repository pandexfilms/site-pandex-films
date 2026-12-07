import { Eyebrow, Section } from "./ui";

// Sobre: a frase da marca grande, como manifesto. Embaixo, foto de bastidor à esquerda
// e o texto à direita, terminando na frase sobre o real.
export function About() {
  return (
    <Section id="sobre" className="bg-ground">
      <Eyebrow>Sobre a Pandex</Eyebrow>
      {/* entrelinha folgada: a cedilha de "percepção" não pode encostar na linha de baixo */}
      <h2 className="mt-6 font-display text-[15vw] font-medium lowercase leading-[1.22] md:text-[8.5rem]">
        <span className="block">percepção</span>
        <span className="block text-ink-muted">gera valor.</span>
      </h2>

      <div className="mt-14 grid items-end gap-10 md:mt-20 md:grid-cols-12 md:gap-12">
        {/* Foto de bastidor: equipe filmando, em preto e branco. Espaço reservado até chegar a foto. */}
        <figure className="md:col-span-5">
          <div className="flex aspect-[4/5] items-center justify-center border border-dashed border-line-strong bg-surface p-6 text-center text-sm text-ink-subtle">
            Foto de bastidor
            <br />
            (equipe filmando, em preto e branco)
          </div>
          <figcaption className="mt-3 text-xs uppercase tracking-[0.14em] text-ink-subtle">Bastidores · Recife</figcaption>
        </figure>

        <div className="md:col-span-6 md:col-start-7">
          <div className="space-y-5 text-lg leading-relaxed text-ink-muted">
            <p>
              Tem empresa que é muito melhor do que parece. O evento foi incrível e sobrou foto de celular. A marca é
              séria e o vídeo não mostra isso.
            </p>
            <p>
              A Pandex Films existe pra fechar essa distância. A gente filma pessoas reais, momentos reais e
              transforma isso em filme, com direção e edição pensadas pra onde o vídeo vai circular depois.
            </p>
          </div>
          <p className="mt-10 border-t border-line pt-6 text-xl font-semibold leading-snug text-ink md:text-2xl">
            Numa época de conteúdo gerado por IA, o que é real vale mais.
          </p>
        </div>
      </div>
    </Section>
  );
}
