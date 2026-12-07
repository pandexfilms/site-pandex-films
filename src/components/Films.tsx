import { FILMS, MORE_WORK_URL } from "@/lib/site";
import { FilmCard } from "./FilmCard";
import { Eyebrow, Section, SecondaryLink } from "./ui";

export function Films() {
  const [first, ...rest] = FILMS;
  return (
    <Section id="filmes" className="bg-ground">
      <Eyebrow>
        Filmes<span className="hidden mouse:inline"> · passe o mouse para dar cor</span>
      </Eyebrow>
      <div className="mt-10 grid gap-16">
        <FilmCard film={first} large />
        <div className="grid gap-12 md:grid-cols-2">
          {rest.map((film) => (
            <FilmCard key={film.slug} film={film} />
          ))}
        </div>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
        <p className="text-lg text-ink-muted">Tem mais filmes, eventos e campanhas no nosso acervo.</p>
        <SecondaryLink href={MORE_WORK_URL} external>
          Ver mais trabalhos
        </SecondaryLink>
      </div>
    </Section>
  );
}
