import { Container } from "@/components/ui/Container";
import { features } from "@/lib/content";

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-accent">Hecho para construir</p>
          <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Todo lo que tu equipo necesita para entregar
          </h2>
          <p className="mt-4 text-lg text-muted">
            Una base sólida de funcionalidades diseñadas para que planificar y
            construir sea fluido de principio a fin.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group flex flex-col gap-4 bg-background p-8 transition-colors hover:bg-surface"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border-strong bg-white/5 text-accent transition-colors group-hover:border-brand/50">
                <Icon width={22} height={22} />
              </span>
              <h3 className="text-lg font-medium text-foreground">{title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
