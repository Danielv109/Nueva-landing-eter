import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DashboardMockup } from "@/components/ui/DashboardMockup";
import { ArrowRight } from "@/components/ui/Icons";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      {/* Subtle top tint */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
        style={{
          background:
            "radial-gradient(75% 55% at 70% -10%, rgba(37,99,235,0.12) 0%, transparent 60%)",
        }}
      />

      <Container>
        {/* Headline — left aligned, restrained and elegant */}
        <h1 className="max-w-2xl text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[2.875rem]">
          {hero.title}
        </h1>

        {/* Subtitle on the left, announcement pinned to the right */}
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            {hero.subtitle}
          </p>

          <Link
            href={hero.announcement.href}
            className="group inline-flex shrink-0 items-center gap-2 text-[13px] text-subtle transition-colors hover:text-foreground"
          >
            <span className="text-foreground/90">Nuevo</span>
            <span className="h-3 w-px bg-border-strong" />
            {hero.announcement.label}
            <ArrowRight
              width={13}
              height={13}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Container>

      {/* Wide product shot — the centerpiece, larger than the text column */}
      <div className="mx-auto mt-16 w-full max-w-[1400px] px-4 sm:mt-20 sm:px-6">
        <div className="relative">
          {/* Side glows — blurred blue (left) and gray (right) */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/4 -left-16 -z-10 h-3/4 w-72 rounded-full bg-[#3a7bd5]/25 blur-[110px] sm:-left-28 sm:w-96"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/4 -right-16 -z-10 h-3/4 w-72 rounded-full bg-slate-400/30 blur-[110px] sm:-right-28 sm:w-96"
          />
          <div
            aria-hidden
            className="absolute inset-x-10 -top-6 bottom-0 -z-10 rounded-[28px] bg-brand/[0.05] blur-3xl"
          />
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
