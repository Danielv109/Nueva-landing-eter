"use client";

/**
 * Animated light medical dashboard mockup (pure markup + CSS, no assets).
 * Looping "demo": a query is typed into the home search, then the view
 * switches to the patients page where the "Registrar paciente" modal walks
 * through its steps (Datos generales → … → Confirmación) filling fields and
 * finishing. Recreates the product UI shown in the reference video.
 * Motion is skipped under prefers-reduced-motion.
 */

import { useEffect, useRef, useState, type ReactNode, type SVGProps } from "react";

const ico: SVGProps<SVGSVGElement> = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Icon({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...ico}>
      {children}
    </svg>
  );
}

/* --- icons ------------------------------------------------------------- */
const I = {
  home: <path d="M4 11 12 4l8 7M6 10v9h12v-9" />,
  calendar: <path d="M4 6h16v14H4zM4 9h16M9 3v4M15 3v4" />,
  stetho: <path d="M6 4v6a5 5 0 0 0 10 0V4M11 15v2a4 4 0 0 0 8 0v-1M19 13a2 2 0 1 0 0 4" />,
  patients: <path d="M16 20a4 4 0 0 0-8 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" />,
  file: <path d="M6 3h8l4 4v14H6zM14 3v4h4" />,
  card: <path d="M5 6h14v12H5zM5 10h14M9 14h2" />,
  clip: <path d="M8 4h8v3H8zM6 6h12v15H6zM9 11h6M9 15h4" />,
  chart: <path d="M5 19V9M10 19V5M15 19v-7M20 19H4" />,
  shield: <path d="M12 3l7 3v5c0 5-3 8-7 9-4-1-7-4-7-9V6z" />,
  pin: (
    <>
      <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  checkCircle: <path d="M9 12l2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  check: <path d="M20 6 9 17l-5-5" />,
  user: <path d="M16 20a4 4 0 0 0-8 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" />,
};

const railIcons = [I.home, I.calendar, I.stetho, I.patients, I.file, I.card, I.clip, I.chart, I.shield];

const days = [
  { d: "lun", n: 15 },
  { d: "mar", n: 16 },
  { d: "mié", n: 17, active: true },
  { d: "jue", n: 18 },
  { d: "vie", n: 19 },
];

const cards = [
  { title: "Iniciar consulta", sub: "Busca una cita o paciente para atender.", tint: "var(--color-tint-brand)", color: "#2563eb", icon: I.stetho },
  { title: "Nuevo paciente", sub: "Abre el alta desde pacientes.", tint: "var(--color-tint-indigo)", color: "#6366f1", icon: <path d="M15 20a4 4 0 0 0-8 0M11 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M18 8v4M16 10h4" /> },
  { title: "Ver citas de hoy", sub: "Abre la agenda del día.", tint: "var(--color-tint-amber)", color: "#d99a1c", icon: <path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4M8 14h3" /> },
  { title: "Buscar paciente", sub: "Filtra el registro por nombre.", tint: "var(--color-tint-blue)", color: "#3a7bd5", icon: <path d="M10 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 20a6 6 0 0 1 9-5M15 15l5 5" /> },
];

const QUERY = "Dar de alta a un paciente nuevo";

/* --- modal step data --------------------------------------------------- */
type Field = { label: string; value: string; full?: boolean; opt?: boolean; sex?: boolean };

const steps: {
  key: string;
  icon: ReactNode;
  title: string;
  sub: string;
  fields?: Field[];
}[] = [
  {
    key: "Datos generales",
    icon: I.user,
    title: "Datos generales",
    sub: "Captura los datos principales del paciente para crear su expediente.",
    fields: [
      { label: "Nombre completo", value: "Natalia Martos", full: true },
      { label: "Fecha de nacimiento", value: "14/06/1990", opt: true },
      { label: "Sexo", value: "Femenino", sex: true },
      { label: "Teléfono", value: "+52 555 123 4567", opt: true },
    ],
  },
  {
    key: "Domicilio",
    icon: I.pin,
    title: "Domicilio",
    sub: "Registra la dirección de contacto del paciente.",
    fields: [
      { label: "Calle y número", value: "Av. del Bosque 124", full: true },
      { label: "Ciudad", value: "Monterrey" },
      { label: "Código postal", value: "64000" },
    ],
  },
  {
    key: "Emergencia",
    icon: I.phone,
    title: "Contacto de emergencia",
    sub: "A quién avisar en caso de urgencia.",
    fields: [
      { label: "Nombre del contacto", value: "Luis Martos", full: true },
      { label: "Parentesco", value: "Hermano" },
      { label: "Teléfono", value: "+52 555 987 6543" },
    ],
  },
  {
    key: "Privacidad",
    icon: I.shield,
    title: "Aviso de privacidad",
    sub: "Registra el consentimiento del paciente al tratamiento de sus datos.",
  },
  {
    key: "Confirmación",
    icon: I.checkCircle,
    title: "Confirmación",
    sub: "Revisa el resumen antes de crear el expediente.",
  },
];

const patientsList = [
  { in: "DA", name: "Diego Antúnez", exp: "EXP-4823", tone: "#d2596e" },
  { in: "G", name: "Gerardo Méndez", exp: "EXP-4821", tone: "#d99a1c" },
  { in: "DS", name: "Diego Salar Díaz", exp: "EXP-4805", tone: "#3a7bd5" },
  { in: "AC", name: "Ana Cuevas", exp: "EXP-4799", tone: "#7c3aed" },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function DashboardMockup() {
  const [scene, setScene] = useState<"home" | "form">("home");
  const [typed, setTyped] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(0);
  const [filled, setFilled] = useState(0);
  const [privacy, setPrivacy] = useState(false);
  const [saved, setSaved] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(QUERY);
      return;
    }
    const el = rootRef.current;
    if (!el) return;

    type Token = { cancelled: boolean };
    let token: Token = { cancelled: false };

    const resetHome = () => {
      setScene("home");
      setTyped("");
      setSubmitting(false);
      setStep(0);
      setFilled(0);
      setPrivacy(false);
      setSaved(false);
    };

    async function runOnce(t: Token) {
      resetHome();
      await sleep(1000);
      if (t.cancelled) return;

      for (let i = 1; i <= QUERY.length; i++) {
        if (t.cancelled) return;
        setTyped(QUERY.slice(0, i));
        await sleep(46);
      }
      await sleep(600);
      if (t.cancelled) return;
      setSubmitting(true);
      await sleep(750);
      if (t.cancelled) return;

      setScene("form");
      setSubmitting(false);
      await sleep(750);

      for (let s = 0; s < steps.length; s++) {
        if (t.cancelled) return;
        setStep(s);
        setFilled(0);
        await sleep(450);

        if (steps[s].key === "Privacidad") {
          await sleep(700);
          if (t.cancelled) return;
          setPrivacy(true);
          await sleep(950);
        } else if (steps[s].key === "Confirmación") {
          await sleep(550);
          if (t.cancelled) return;
          setSaved(true);
          await sleep(2000);
        } else {
          const n = steps[s].fields!.length;
          for (let i = 1; i <= n; i++) {
            if (t.cancelled) return;
            setFilled(i);
            await sleep(430);
          }
          await sleep(550);
        }
      }
    }

    // Each time the demo enters view it plays exactly twice, then stops.
    async function play(t: Token) {
      for (let cycle = 0; cycle < 2 && !t.cancelled; cycle++) {
        await runOnce(t);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          token.cancelled = true; // stop any previous session
          token = { cancelled: false };
          play(token);
        } else {
          token.cancelled = true; // out of view → pause (freeze frame)
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);

    return () => {
      token.cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-xl border border-border-strong bg-surface shadow-[var(--shadow-glow)]"
    >
      {/* macOS window dots */}
      <div className="flex items-center gap-2 border-b border-border bg-[#fbfbfc] px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>

      {/* top app bar */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5 text-[12px]">
        <span className="text-base font-semibold tracking-tight text-foreground">eter</span>
        <span className="hidden items-center gap-1 text-muted sm:flex">
          <Icon size={13}>{I.pin}</Icon>
          Hospital del bosque <span className="text-subtle">▾</span>
        </span>

        <div className="mx-auto hidden items-center gap-2 md:flex">
          <span className="text-subtle">‹</span>
          {days.map((day) => (
            <div
              key={day.n}
              className={`flex flex-col items-center rounded-lg px-2.5 py-1 leading-none ${
                day.active ? "bg-foreground text-white" : "text-muted"
              }`}
            >
              <span className="text-[9px]">{day.d}</span>
              <span className="mt-0.5 text-[12px] font-medium">{day.n}</span>
            </div>
          ))}
          <span className="text-subtle">›</span>
        </div>

        <div className="ml-auto flex items-center gap-3 text-muted">
          <span className="hidden items-center gap-1.5 rounded-full border border-border px-2.5 py-1 sm:flex">
            <Icon size={12}>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </Icon>
            9:22 p.m.
          </span>
          <span className="relative">
            <Icon size={16}>
              <path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 21a2 2 0 0 1-3.4 0" />
            </Icon>
            <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-brand text-[8px] text-white">
              1
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-foreground">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-tint-blue text-[10px] font-semibold text-[#3a7bd5]">
              DV
            </span>
            <span className="hidden text-[12px] font-medium lg:inline">Daniel Villarreal</span>
          </span>
        </div>
      </div>

      {/* body */}
      <div className="flex min-h-[460px] sm:min-h-[640px]">
        {/* icon rail */}
        <nav className="hidden w-14 shrink-0 flex-col items-center gap-1.5 border-r border-border py-4 sm:flex">
          {railIcons.map((icon, i) => {
            const active = scene === "home" ? i === 0 : i === 3;
            return (
              <span
                key={i}
                className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  active ? "bg-tint-green text-brand" : "text-subtle hover:bg-black/[0.03]"
                }`}
              >
                <Icon>{icon}</Icon>
              </span>
            );
          })}
        </nav>

        {/* main — two scenes cross-fade */}
        <div className="relative flex-1 overflow-hidden bg-background">
          {/* ---------------------------- HOME ---------------------------- */}
          <div
            className={`absolute inset-0 flex flex-col items-center bg-surface px-5 pt-16 pb-14 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:pt-28 sm:pb-20 ${
              scene === "home" ? "translate-x-0 opacity-100" : "pointer-events-none -translate-x-6 opacity-0"
            }`}
          >
            <h3 className="text-gradient text-2xl font-semibold tracking-tight sm:text-[2.25rem]">
              ¿Qué haremos hoy, Daniel?
            </h3>

            <div
              className={`mt-6 flex w-full max-w-xl items-center gap-2 rounded-full border bg-surface px-4 py-2.5 shadow-[var(--shadow-card)] transition-colors ${
                typed ? "border-brand/40" : "border-border"
              }`}
            >
              {typed ? (
                <span className="text-foreground">
                  {typed}
                  <span className="animate-caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-brand" />
                </span>
              ) : (
                <span className="text-muted">Escribe lo que necesitas…</span>
              )}
              <span
                className={`ml-auto flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${
                  submitting ? "scale-95 bg-brand text-white" : "bg-[#eef0f3] text-foreground"
                }`}
              >
                →
              </span>
            </div>

            <div className="mt-6 w-full max-w-xl">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium tracking-wide text-subtle uppercase">Recomendados</span>
                <span className="text-subtle">
                  También puedes usar{" "}
                  <span className="rounded border border-border px-1 text-foreground/70">Ctrl K</span>
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 xs:grid-cols-2">
                {cards.map((c) => {
                  const highlight = submitting && c.title === "Nuevo paciente";
                  return (
                    <div
                      key={c.title}
                      className={`flex items-center gap-3 rounded-xl border bg-surface p-3 shadow-[var(--shadow-card)] transition-all duration-200 ${
                        highlight ? "-translate-y-0.5 border-brand/50 ring-2 ring-brand/20" : "border-border"
                      }`}
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                        style={{ background: c.tint, color: c.color }}
                      >
                        <Icon>{c.icon}</Icon>
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-foreground">{c.title}</p>
                        <p className="truncate text-[11px] text-muted">{c.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ---------------------------- FORM ---------------------------- */}
          <div
            className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              scene === "form" ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-6 opacity-0"
            }`}
          >
            {/* patients page background */}
            <div className="absolute inset-0 overflow-hidden px-6 py-6 sm:px-8">
              <p className="inline-block rounded bg-tint-green px-2 py-0.5 text-[10px] font-medium text-brand">
                Pacientes
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                Registro de pacientes
              </h3>
              <p className="mt-1 text-[12px] text-muted">
                17 pacientes registrados. Cada expediente en un solo lugar.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
                  <p className="text-[11px] text-muted">Total</p>
                  <p className="mt-1 text-2xl font-semibold text-foreground">17</p>
                  <p className="text-[11px] text-subtle">Pacientes registrados</p>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
                  <div>
                    <p className="text-[11px] text-muted">Con expediente</p>
                    <p className="mt-1 text-2xl font-semibold text-foreground">17</p>
                    <p className="text-[11px] text-subtle">Expediente asignado</p>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-brand/30 text-brand">
                    <Icon size={16}>{I.check}</Icon>
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[12px] text-muted">
                <Icon size={14}>
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </Icon>
                Buscar por nombre…
              </div>

              <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface shadow-[var(--shadow-card)]">
                {patientsList.map((p) => (
                  <div key={p.exp} className="flex items-center gap-3 px-4 py-2.5">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                      style={{ background: p.tone }}
                    >
                      {p.in}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-foreground">{p.name}</p>
                      <p className="font-mono text-[10px] text-subtle">{p.exp}</p>
                    </div>
                    <span className="ml-auto rounded-full bg-tint-green px-2 py-0.5 text-[10px] text-brand">
                      Activo
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* dim + blur overlay */}
            <div className="absolute inset-0 bg-foreground/15 backdrop-blur-[2px]" />

            {/* ---------------------- Registrar paciente modal ---------------------- */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
                <header className="flex items-start gap-3 border-b border-border px-5 py-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-tint-indigo text-[#6366f1]">
                    <Icon size={16}>{I.user}</Icon>
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Registrar paciente</h4>
                    <p className="text-[11px] text-subtle">
                      Crea un expediente desde cero o prellena datos desde una cita pendiente.
                    </p>
                  </div>
                  <span className="ml-auto text-subtle">✕</span>
                </header>

                <div className="flex min-h-[300px]">
                  {/* steps nav */}
                  <nav className="hidden w-44 shrink-0 flex-col gap-1 border-r border-border p-4 sm:flex">
                    {steps.map((s, i) => {
                      const done = i < step;
                      const active = i === step;
                      return (
                        <div
                          key={s.key}
                          className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] transition-colors ${
                            active ? "bg-tint-green text-foreground" : "text-muted"
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              done
                                ? "border-brand bg-brand text-white"
                                : active
                                  ? "border-brand text-brand"
                                  : "border-border-strong text-subtle"
                            }`}
                          >
                            {done ? <Icon size={11}>{I.check}</Icon> : <Icon size={11}>{s.icon}</Icon>}
                          </span>
                          {s.key}
                        </div>
                      );
                    })}
                  </nav>

                  {/* step content */}
                  <div className="flex-1 px-5 py-4">
                    <h5 className="text-[13px] font-semibold text-foreground">{steps[step].title}</h5>
                    <p className="mt-0.5 text-[11px] text-muted">{steps[step].sub}</p>

                    {steps[step].fields && (
                      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5">
                        {steps[step].fields!.map((f, i) => {
                          const done = i < filled;
                          const active = i === filled;
                          const show = done || active;
                          if (f.sex) {
                            return (
                              <div key={f.label}>
                                <label className="mb-1.5 block text-[11px] font-medium text-muted">
                                  {f.label} <span className="text-[#d2596e]">*</span>
                                </label>
                                <div className="flex gap-2">
                                  <span className="flex-1 rounded-lg border border-border px-3 py-1.5 text-center text-[12px] text-muted">
                                    Masculino
                                  </span>
                                  <span
                                    className={`flex-1 rounded-lg border px-3 py-1.5 text-center text-[12px] transition-colors ${
                                      show ? "border-brand bg-tint-green text-foreground" : "border-border text-muted"
                                    }`}
                                  >
                                    Femenino
                                  </span>
                                </div>
                              </div>
                            );
                          }
                          return (
                            <div key={f.label} className={f.full ? "col-span-2" : ""}>
                              <label className="mb-1.5 block text-[11px] font-medium text-muted">
                                {f.label}{" "}
                                {f.opt ? (
                                  <span className="text-subtle">Opcional</span>
                                ) : (
                                  <span className="text-[#d2596e]">*</span>
                                )}
                              </label>
                              <div
                                className={`flex h-9 items-center rounded-lg border bg-surface px-3 transition-colors ${
                                  active ? "border-brand ring-2 ring-brand/15" : "border-border"
                                }`}
                              >
                                <span className={`text-[12px] ${show ? "text-foreground" : "text-transparent"}`}>
                                  {show ? f.value : "·"}
                                </span>
                                {active && (
                                  <span className="animate-caret ml-0.5 inline-block h-4 w-px bg-brand" />
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {steps[step].key === "Privacidad" && (
                      <div className="mt-4">
                        <div className="rounded-lg border border-border bg-background px-4 py-3 text-[11px] leading-relaxed text-muted">
                          Los datos recopilados son de uso estrictamente clínico y confidencial. El
                          paciente tiene derecho a acceder, rectificar y cancelar su información conforme
                          a la normativa de protección de datos vigente.
                        </div>
                        <div className="mt-3 flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                              privacy ? "border-brand bg-brand text-white" : "border-border-strong"
                            }`}
                          >
                            {privacy && <Icon size={10}>{I.check}</Icon>}
                          </span>
                          <p className="text-[12px] text-foreground/80">
                            El paciente leyó y aceptó el aviso de privacidad.{" "}
                            <span className="text-subtle">Se registrará la fecha y hora de aceptación.</span>
                          </p>
                        </div>
                      </div>
                    )}

                    {steps[step].key === "Confirmación" && (
                      <div className="mt-4 flex flex-col items-center justify-center py-6 text-center">
                        <span
                          className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors ${
                            saved ? "bg-tint-green text-brand" : "bg-background text-subtle"
                          }`}
                        >
                          <Icon size={26}>{I.checkCircle}</Icon>
                        </span>
                        <p className="mt-3 text-[13px] font-medium text-foreground">
                          {saved ? "Expediente creado" : "Listo para crear el expediente"}
                        </p>
                        <p className="mt-1 text-[11px] text-muted">
                          Natalia Martos · EXP-4824 · Hospital del bosque
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <footer className="flex items-center justify-between border-t border-border px-5 py-3">
                  <span className="rounded-lg border border-border px-3.5 py-1.5 text-[12px] text-muted">
                    ‹ Anterior
                  </span>
                  <span
                    className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors ${
                      saved ? "bg-brand" : "bg-foreground"
                    }`}
                  >
                    {steps[step].key === "Confirmación" ? (
                      saved ? (
                        <>
                          <Icon size={13}>{I.check}</Icon> Creado
                        </>
                      ) : (
                        "Crear expediente"
                      )
                    ) : (
                      "Siguiente ›"
                    )}
                  </span>
                </footer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
