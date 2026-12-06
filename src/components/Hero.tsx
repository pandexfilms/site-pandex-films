import { HERO_VIDEO_VIMEO_ID, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site";
import { Eyebrow, PrimaryLink, SecondaryLink, VimeoBackground } from "./ui";

// Topo com o logo gigante por cima do vídeo: "pandex" ocupa a largura da tela.
export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-6 pt-28 md:pb-8">
      <VimeoBackground vimeoId={HERO_VIDEO_VIMEO_ID} />
      <div className="relative mx-auto w-full max-w-6xl">
        <Eyebrow>Produtora audiovisual · Recife</Eyebrow>
        <h1 className="mt-5 max-w-2xl text-3xl font-bold leading-[1.08] tracking-tight md:text-5xl">
          <span className="text-ink-muted">A emoção não acaba.</span> Ela vira filme.
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <PrimaryLink href={whatsappLink(WHATSAPP_MESSAGES.home)} external>
            Chama a Pandex
          </PrimaryLink>
          <SecondaryLink href="#filmes">Ver filmes</SecondaryLink>
        </div>
      </div>
      {/* "pandex" com 13vw e "films" com 43% disso: juntos ocupam ~93% da largura da tela. */}
      <p
        className="relative mt-16 flex items-baseline justify-center gap-[1.2vw] font-display leading-[0.85] text-ink select-none"
        aria-hidden
      >
        <span className="text-[13vw]">pandex</span>
        <span className="text-[5.6vw]">films</span>
      </p>
    </section>
  );
}
