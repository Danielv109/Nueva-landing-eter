import { Container } from "@/components/ui/Container";
import { Quote } from "@/components/ui/Icons";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-accent">Clientes</p>
          <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Equipos que ya construyen mejor
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.author}
              className="flex flex-col gap-6 rounded-2xl border border-border bg-surface/60 p-7"
            >
              <Quote width={28} height={28} className="text-brand" />
              <blockquote className="text-[15px] leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand to-accent text-sm font-semibold text-white">
                  {t.author.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-foreground">
                    {t.author}
                  </span>
                  <span className="block text-sm text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
