import { Container } from "@/components/ui/Container";
import { logos } from "@/lib/content";

export function LogoCloud() {
  return (
    <section className="border-y border-border py-14">
      <Container>
        <p className="text-center text-sm text-subtle">
          Equipos de producto de alto rendimiento confían en Eter
        </p>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
          {logos.map((name) => (
            <div
              key={name}
              className="flex items-center justify-center text-lg font-semibold tracking-tight text-muted/70 transition-colors hover:text-foreground"
            >
              {name}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
