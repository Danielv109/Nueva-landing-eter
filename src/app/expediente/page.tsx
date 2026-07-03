import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { HistoriaMockup } from "@/components/ui/HistoriaMockup";

export const metadata: Metadata = {
  title: "Expediente clínico digital — ETER",
  description:
    "El expediente clínico de ETER: historia, notas, recetas, estudios y antecedentes de cada paciente en un solo lugar, con apoyo de IA y conforme a la NOM-004.",
};

const capabilities: { title: string; description: string }[] = [
  {
    title: "Historia clínica centralizada",
    description:
      "Datos del paciente, motivo de consulta y antecedentes (heredofamiliares, patológicos y no patológicos) siempre a la mano.",
  },
  {
    title: "Notas y recetas con IA",
    description:
      "Genera notas de evolución y recetas a partir de lo esencial de la consulta. Tú revisas y firmas en segundos.",
  },
  {
    title: "Estudios y archivos",
    description:
      "Adjunta laboratorios, imágenes y documentos al expediente y encuéntralos con una búsqueda.",
  },
  {
    title: "Recetas y medicamentos",
    description:
      "Registra el tratamiento actual y el historial de recetas, con un formato claro para el paciente.",
  },
  {
    title: "Acceso por roles",
    description:
      "Cada miembro del equipo ve solo lo que necesita. Información cifrada y respaldada de forma automática.",
  },
  {
    title: "Conforme a la NOM-004",
    description:
      "Notas fechadas y atribuibles a su autor, pensadas para cumplir la norma del expediente clínico.",
  },
];

const steps: { n: string; title: string; description: string }[] = [
  {
    n: "01",
    title: "Abre el expediente",
    description:
      "Busca al paciente o créalo en segundos. Verás alergias, última receta y próxima cita de un vistazo.",
  },
  {
    n: "02",
    title: "Captura con ayuda de IA",
    description:
      "Dicta o escribe lo esencial; la IA propone la nota y las etiquetas de antecedentes. Tú revisas.",
  },
  {
    n: "03",
    title: "Firma y comparte",
    description:
      "Crea el borrador, fírmalo y genera la receta o la solicitud de estudios sin salir del expediente.",
  },
];

export default function ExpedientePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
            style={{
              background:
                "radial-gradient(75% 55% at 70% -10%, rgba(37,99,235,0.12) 0%, transparent 60%)",
            }}
          />
          <Container>
            <p className="text-sm font-medium text-accent">Expediente</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]">
              El expediente clínico, completo y vivo
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Toda la información del paciente —historia, notas, recetas, estudios
              y antecedentes— en un solo lugar, con apoyo de IA y lista cuando la
              necesitas. Mira cómo se crea un expediente en tiempo real.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#cta" variant="primary" size="lg">
                Empieza gratis
              </Button>
              <Button href="/#cta" variant="secondary" size="lg">
                Agendar una demo
              </Button>
            </div>
          </Container>

          {/* Animated product shot (video-like) */}
          <div className="mx-auto mt-14 w-full max-w-[1320px] px-6 sm:mt-16">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-x-10 -top-6 bottom-0 -z-10 rounded-[28px] bg-brand/[0.06] blur-3xl"
              />
              <HistoriaMockup animate />
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-20 sm:py-28">
          <Container>
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Todo lo que vive en un expediente
              </h2>
              <p className="mt-4 text-lg text-muted">
                Diseñado para el día a día de médicos y clínicas, sin fricción y
                con la información donde debe estar.
              </p>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((c) => (
                <article key={c.title} className="flex flex-col gap-3 bg-surface p-7">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-tint-blue text-brand">
                    <Check width={18} height={18} />
                  </span>
                  <h3 className="text-base font-medium text-foreground">{c.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{c.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* How it works */}
        <section className="pb-24">
          <Container>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-accent">Cómo funciona</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Del paciente a la nota firmada, en minutos
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div
                  key={s.n}
                  className="rounded-2xl border border-border bg-surface p-7 shadow-[var(--shadow-card)]"
                >
                  <span className="font-mono text-sm text-brand">{s.n}</span>
                  <h3 className="mt-3 text-lg font-medium text-foreground">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(50% 80% at 50% 100%, rgba(37,99,235,0.12) 0%, transparent 70%)",
            }}
          />
          <Container className="flex flex-col items-center text-center">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Lleva el expediente de tu consultorio a ETER
            </h2>
            <p className="mt-4 max-w-lg text-lg text-muted">
              Empieza gratis hoy. Sin tarjeta de crédito. Tu información, segura y
              en regla.
            </p>
            <div className="mt-8">
              <Button href="/#cta" variant="primary" size="lg">
                Empieza gratis
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
