import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 80% at 50% 100%, rgba(94,106,210,0.22) 0%, transparent 70%)",
        }}
      />
      <Container className="flex flex-col items-center text-center">
        <h2 className="text-gradient max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Planifica el presente.
          <br />
          Construye el futuro.
        </h2>
        <p className="mt-5 max-w-lg text-lg text-muted">
          Empieza gratis en minutos. Sin tarjeta de crédito. Invita a tu equipo
          cuando quieras.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Button href="#" variant="primary" size="lg">
            Empieza gratis
          </Button>
          <Button href="#" variant="secondary" size="lg">
            Hablar con ventas
          </Button>
        </div>
      </Container>
    </section>
  );
}
