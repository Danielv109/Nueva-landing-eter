import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Check } from "@/components/ui/Icons";
import { CollabBoard } from "@/components/ui/CollabBoard";

export const metadata: Metadata = {
  title: "Agenda y citas por WhatsApp — ETER",
  description:
    "La agenda de ETER: vistas por médico y consultorio, disponibilidad en tiempo real, recordatorios automáticos y un asistente de IA que agenda por WhatsApp.",
};

const capabilities: { title: string; description: string }[] = [
  {
    title: "Vistas por médico y consultorio",
    description:
      "Día, semana o por profesional. Cambia de vista en un clic y ve toda la ocupación de un vistazo.",
  },
  {
    title: "Disponibilidad en tiempo real",
    description:
      "Los espacios se actualizan al instante: nada de dobles reservas ni huecos sin cubrir.",
  },
  {
    title: "Asistente de IA por WhatsApp",
    description:
      "Tus pacientes agendan, reagendan y confirman conversando por WhatsApp, a cualquier hora.",
  },
  {
    title: "Recordatorios automáticos",
    description:
      "Confirmaciones y recordatorios que reducen el ausentismo, sin trabajo manual.",
  },
  {
    title: "Lista de espera inteligente",
    description:
      "Cuando alguien cancela, el espacio se ofrece a quien está esperando. Tu agenda no se queda vacía.",
  },
  {
    title: "Bloqueo de horarios y salas",
    description:
      "Gestiona descansos, consultorios y recursos compartidos sin conflictos.",
  },
];

const steps: { n: string; title: string; description: string }[] = [
  {
    n: "01",
    title: "El paciente escribe",
    description:
      "Manda un mensaje por WhatsApp pidiendo una cita; el asistente entiende lo que necesita.",
  },
  {
    n: "02",
    title: "El asistente agenda",
    description:
      "Propone los horarios disponibles, confirma y registra al paciente, todo en segundos.",
  },
  {
    n: "03",
    title: "Aparece en tu agenda",
    description:
      "La cita queda en el sistema con su recordatorio programado. Tú solo atiendes.",
  },
];

export default function AgendaPage() {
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
            <p className="text-sm font-medium text-accent">Agenda</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]">
              Tu agenda, siempre sincronizada
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Citas, recordatorios y disponibilidad en un solo lugar, con un
              asistente de IA que agenda por WhatsApp. Pruébalo aquí abajo:
              escríbele al asistente y mira cómo se crea la cita.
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

          {/* Interactive product shot */}
          <div className="mx-auto mt-14 w-full max-w-[1320px] px-6 sm:mt-16">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-x-10 -top-6 bottom-0 -z-10 rounded-[28px] bg-brand/[0.06] blur-3xl"
              />
              <CollabBoard />
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-20 sm:py-28">
          <Container>
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Una agenda que trabaja por ti
              </h2>
              <p className="mt-4 text-lg text-muted">
                Pensada para clínicas con varios médicos y consultorios, sin
                fricción y siempre al día.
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
                De un mensaje a una cita confirmada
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
              Deja que los pacientes agenden solos
            </h2>
            <p className="mt-4 max-w-lg text-lg text-muted">
              Empieza gratis hoy. Sin tarjeta de crédito. Tu agenda, siempre llena
              y en orden.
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
