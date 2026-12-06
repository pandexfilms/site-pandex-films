import { FORMATS } from "@/lib/site";

// Faixa que corre com os formatos que a Pandex entrega.
// A lista vai duplicada para o loop não ter emenda; a cópia fica escondida de leitor de tela.
// Com movimento reduzido, a faixa para e a lista quebra em linhas.

// Separador: um gomo de bambu (traço vertical com um nó no meio).
function BambooNode() {
  return (
    <svg viewBox="0 0 10 28" className="h-[0.9em] w-auto" fill="currentColor">
      <rect x="4" y="0" width="2" height="28" />
      <rect x="0" y="13" width="10" height="2" />
    </svg>
  );
}
function List({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className={`flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
      aria-hidden={hidden || undefined}
    >
      {FORMATS.map((f, i) => (
        <li key={f} className="flex items-center">
          <span className={i === 0 ? "text-ink" : "text-ink-muted"}>{f}</span>
          <span className="px-6 text-ink-subtle md:px-8" aria-hidden>
            <BambooNode />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Formats() {
  return (
    <section aria-label="O que a gente entrega" className="overflow-hidden border-y border-line bg-ground py-6 md:py-8">
      <div className="flex w-max animate-marquee whitespace-nowrap text-xl font-semibold tracking-tight md:text-3xl motion-reduce:w-full motion-reduce:animate-none motion-reduce:whitespace-normal motion-reduce:px-5">
        <List />
        <List hidden />
      </div>
    </section>
  );
}
