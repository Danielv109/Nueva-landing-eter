import { Container } from "@/components/ui/Container";
import {
  FigureNetwork,
  FigureRecords,
  FigureVitals,
} from "@/components/ui/Figures";
import { pillars, statement } from "@/lib/content";

const figures = {
  records: FigureRecords,
  network: FigureNetwork,
  vitals: FigureVitals,
} as const;

export function Statement() {
  return (
    <section id="statement" className="py-24 sm:py-32">
      <Container>
        {/* Two-tone manifesto line */}
        <p className="max-w-4xl text-xl leading-snug font-medium tracking-[-0.01em] sm:text-2xl lg:text-[2rem]">
          <span className="text-foreground">{statement.lead}</span>{" "}
          <span className="text-subtle">{statement.rest}</span>
        </p>

        {/* Three pillars with animated medical figures */}
        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:mt-20 sm:grid-cols-3 sm:divide-x sm:divide-border">
          {pillars.map((p) => {
            const Figure = figures[p.figure];
            return (
              <article key={p.fig} className="sm:px-8 sm:first:pl-0">
                <p className="font-mono text-xs tracking-widest text-subtle uppercase">
                  {p.fig}
                </p>
                <div className="my-6 flex h-44 items-center justify-center sm:h-52">
                  <Figure className="h-full w-full" />
                </div>
                <h3 className="text-sm font-medium text-foreground">{p.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {p.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
