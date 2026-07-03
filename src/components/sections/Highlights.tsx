import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { CollabBoard } from "@/components/ui/CollabBoard";
import { HistoriaMockup } from "@/components/ui/HistoriaMockup";
import { highlights } from "@/lib/content";

type Item = (typeof highlights)[number];

function Heading({
  item,
  bulletCols,
  cta,
}: {
  item: Item;
  bulletCols?: boolean;
  cta?: { tag: string; label: string; href: string };
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium text-accent">{item.eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {item.title}
      </h2>
      <p className="mt-4 text-lg text-muted">{item.description}</p>
      <ul className={`mt-6 grid gap-3 ${bulletCols ? "sm:grid-cols-2" : ""}`}>
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3 text-foreground/90">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
              <Check width={13} height={13} />
            </span>
            <span className="text-[15px]">{bullet}</span>
          </li>
        ))}
      </ul>
      {cta && (
        <Link
          href={cta.href}
          className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
        >
          <span className="text-brand">{cta.tag}</span>
          <span className="h-3.5 w-px bg-border-strong" />
          {cta.label}
          <ArrowRight
            width={15}
            height={15}
            className="text-brand transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}

export function Highlights() {
  const [agenda, expediente] = highlights;

  return (
    <section id="workflow" className="py-12 sm:py-16">
      <Container className="flex flex-col gap-28 sm:gap-36">
        {/* Agenda — heading on top, full visual below */}
        <div>
          <Heading
            item={agenda}
            bulletCols
            cta={{ tag: "Ver", label: "agenda", href: "/agenda" }}
          />
          <div className="relative mt-10">
            <div
              aria-hidden
              className="absolute inset-x-10 -top-6 bottom-0 -z-10 rounded-[28px] bg-brand/[0.05] blur-3xl"
            />
            <CollabBoard />
          </div>
        </div>

        {/* Expediente — text left (aligned to top of the shot), narrow record right */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <Heading
            item={expediente}
            cta={{ tag: "Ver", label: "expediente", href: "/expediente" }}
          />
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-x-10 -top-6 bottom-0 -z-10 rounded-[28px] bg-brand/[0.05] blur-3xl"
            />
            <HistoriaMockup view="record" />
          </div>
        </div>
      </Container>
    </section>
  );
}
