import Image from "next/image";
import { CLIENTS } from "@/lib/site";
import { Eyebrow } from "./ui";

// Logos de clientes, sempre em branco sobre preto. Sem nenhuma logo cadastrada, a seção não aparece.
export function Clients() {
  if (CLIENTS.length === 0) return null;
  return (
    <section aria-label="Clientes" className="border-b border-line bg-ground px-5 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Quem já filmou com a Pandex</Eyebrow>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-10 md:justify-between">
          {CLIENTS.map((c) => (
            <li key={c.name} className="relative h-12 w-28 md:h-16 md:w-40">
              <Image src={c.logo} alt={c.name} fill sizes="160px" className="object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
