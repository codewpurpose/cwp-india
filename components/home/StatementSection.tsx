import { LINKS } from "@/lib/links";
import { Badge, DecodeLabel } from "@/components/Fx";

/* Each line is something the site already says about CWP India workshops. */
const FACTS = [
  { word: "Free", note: "All our workshops are free" },
  { word: <em>Students</em>, note: "Our workshops are led by students" },
  { word: "Beginners", note: "Beginners are welcome" },
];

/** A big centred line about CWP India, then three huge words with a note under each. */
export function StatementSection() {
  return (
    <section className="relative py-16 md:py-24">
      <Badge
        text="FREE CODING • LED BY STUDENTS • "
        size={112}
        className="absolute top-10 right-[6%] hidden text-[var(--home-ink)] lg:block"
      />
      <div className="home-wrap flex flex-col items-center text-center">
        <p className="home-label home-label-center"><DecodeLabel text="02 / Why" /></p>
        <h2 className="home-heading mt-5 max-w-4xl text-[clamp(2rem,4.2vw,3.6rem)]">
          A student-run nonprofit making tech education free and accessible for{" "}
          <em>every student in India.</em>
        </h2>
        <a href={LINKS.about} className="mt-7 font-semibold text-[var(--home-link-green)] underline decoration-[var(--home-leaf)] decoration-2 underline-offset-4 hover:decoration-[var(--home-forest)]">
          Read our story
        </a>
      </div>
      <div className="home-wrap mt-14 md:mt-20">
        <ul className="home-facts">
          {FACTS.map((fact) => (
            <li key={fact.note} className="home-fact-big px-4">
              <p className="home-title text-[clamp(3rem,7vw,6rem)]">{fact.word}</p>
              <p className="mt-3 text-[0.95rem] text-[var(--home-ink-soft)]">{fact.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
