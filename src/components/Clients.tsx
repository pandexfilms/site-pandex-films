import Image from "next/image";
import { CLIENTS, type Client } from "@/lib/site";
import { Eyebrow } from "./ui";

// Logos de clientes, sempre em branco sobre preto. Sem nenhuma logo cadastrada, a seção não aparece.
// Todas ocupam área parecida, seja a logo larga ou alta, para nenhuma gritar mais que a outra.
const AREA = 9800; // px² de cada logo no computador

function displayWidth({ width, height, weight }: Client) {
  return Math.round(Math.sqrt(AREA * weight * (width / height)));
}

export function Clients() {
  if (CLIENTS.length === 0) return null;
  return (
    <section aria-label="Clientes" className="border-b border-line bg-ground px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Quem já filmou com a Pandex</Eyebrow>
        <ul className="mt-10 grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-10 [--k:0.8] sm:grid-cols-4 md:mt-12 md:[--k:1] lg:flex lg:flex-wrap lg:justify-between lg:gap-x-8">
          {CLIENTS.map((c) => (
            <li key={c.name} style={{ width: `calc(${displayWidth(c)}px * var(--k))` }}>
              <Image src={c.logo} alt={c.name} width={c.width} height={c.height} sizes="220px" unoptimized={c.logo.endsWith(".svg")} className="h-auto w-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
