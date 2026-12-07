import { Eyebrow, Section } from "./ui";

// Sobre: a frase da marca grande, como manifesto. Embaixo, dois parágrafos lado a lado
// e a frase sobre o real fechando a seção.
export function About() {
  return (
    <Section id="sobre" className="bg-ground">
      <Eyebrow>Sobre a Pandex</Eyebrow>
      {/* tamanho acompanha a largura da tela para "percepção" caber inteira; entrelinha folgada para a cedilha não encostar */}
      <h2 className="mt-6 font-display text-[min(10.2vw,8.4rem)] font-medium lowercase leading-[1.22]">
        <span className="block">percepção</span>
        <span className="block text-ink-muted">gera valor.</span>
      </h2>

      <div className="mt-14 grid gap-8 text-lg leading-relaxed text-ink-muted md:mt-20 md:grid-cols-12 md:gap-12">
        <p className="md:col-span-5">
          Tem empresa que é muito melhor do que parece. O evento foi incrível e sobrou foto de celular. A marca é séria
          e o vídeo não mostra isso.
        </p>
        <p className="md:col-span-5 md:col-start-7">
          A Pandex Films existe pra fechar essa distância. A gente filma pessoas reais, momentos reais e transforma isso
          em filme, com direção e edição pensadas pra onde o vídeo vai circular depois.
        </p>
      </div>
      <p className="mt-12 border-t border-line pt-6 text-xl font-semibold leading-snug text-ink md:text-2xl">
        Numa época de conteúdo gerado por IA, o que é real vale mais.
      </p>
    </Section>
  );
}
