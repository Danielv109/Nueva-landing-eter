import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/Icons";
import type { LegalDoc } from "@/lib/legal";

export function LegalArticle({ doc }: { doc: LegalDoc }) {
  return (
    <article className="pt-28 pb-24">
      <Container className="max-w-3xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowRight
            width={14}
            height={14}
            className="rotate-180 transition-transform group-hover:-translate-x-0.5"
          />
          Volver al inicio
        </Link>

        <header className="mt-8 border-b border-border pb-8">
          <p className="text-sm font-medium text-accent">{doc.kicker}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {doc.title}
          </h1>
          {doc.subtitle && <p className="mt-3 text-lg text-muted">{doc.subtitle}</p>}
          <p className="mt-4 text-sm text-subtle">Última actualización: {doc.updated}</p>
        </header>

        <div className="mt-10 flex flex-col gap-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-base font-semibold text-foreground">
                {section.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-4">
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
