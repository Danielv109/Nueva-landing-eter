"use client";

/**
 * Clinical record ("Historia clínica") product mockup — light theme, built
 * with markup + CSS (no assets). All fields hold realistic medical data.
 * With `animate`, the motivo is typed and the antecedentes tags appear one by
 * one in a loop (a "video"-like demo); otherwise everything renders filled.
 */

import { useEffect, useState, type ReactNode, type SVGProps } from "react";

const ico: SVGProps<SVGSVGElement> = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Icon({ children, size = 16 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...ico}>
      {children}
    </svg>
  );
}

const days = [
  { d: "jue", n: 18 },
  { d: "vie", n: 19 },
  { d: "sáb", n: 20, active: true },
  { d: "dom", n: 21 },
  { d: "lun", n: 22 },
];

const nav: { label: string; icon: ReactNode; active?: boolean }[] = [
  { label: "Paciente", icon: <path d="M16 20a4 4 0 0 0-8 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" /> },
  { label: "Historia", icon: <path d="M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3V5ZM4 5a2 2 0 0 0 0 4" />, active: true },
  { label: "Notas", icon: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" /> },
  { label: "Receta", icon: <path d="M7 4h6a3 3 0 0 1 0 6H7zM7 10v10M7 10l8 10" /> },
  { label: "Estudios", icon: <path d="M9 3v6l-5 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-9V3M8 3h8" /> },
  { label: "Referencias", icon: <path d="M8 12a4 4 0 1 0 8 0M9 8l6-3M9 16l6 3" /> },
  { label: "Consentimientos", icon: <path d="M6 3h8l4 4v14H6zM9 14l2 2 4-4" /> },
  { label: "Archivos", icon: <path d="M21 12.5 12.5 21a4 4 0 0 1-6-6l8-8a3 3 0 0 1 4 4l-8 8" /> },
];

const historial = [
  { t: "Consulta general", d: "12 may 2026" },
  { t: "Control de hipertensión", d: "3 abr 2026" },
  { t: "Electrocardiograma", d: "3 abr 2026" },
];

const datos = [
  { label: "Nombre", value: "Alejandro Villarreal" },
  { label: "Fecha de nacimiento", value: "12/03/1985 · 41 años" },
  { label: "Sexo", value: "Masculino" },
  { label: "Teléfono", value: "+52 618 123 4567" },
];

const MOTIVO =
  "Dolor torácico opresivo de esfuerzo, de dos semanas de evolución, irradiado al brazo izquierdo. Refiere disnea leve al subir escaleras.";

const antecedentes: { label: string; chips: string[] }[] = [
  { label: "Alergias", chips: ["Penicilina"] },
  { label: "Enfermedades crónicas", chips: ["Hipertensión arterial", "Diabetes tipo 2"] },
  { label: "Antecedentes heredofamiliares", chips: ["Padre con cardiopatía isquémica", "Madre con diabetes"] },
  { label: "Antecedentes personales no patológicos", chips: ["Tabaquismo 5/día", "Sedentarismo"] },
  { label: "Cirugías / antecedentes importantes", chips: ["Apendicectomía (2010)"] },
  { label: "Medicamentos actuales", chips: ["Losartán 50 mg", "Metformina 850 mg"] },
];

const TOTAL_CHIPS = antecedentes.reduce((n, a) => n + a.chips.length, 0);

const patients = [
  "Mariana Soto",
  "Carlos Manuel Reyes",
  "Alejandro Villarreal",
  "Natalia Martos",
  "Diego Antúnez",
  "Gerardo Méndez",
  "Lucía Fernández",
  "Ana Cuevas",
  "Roberto Salazar",
];

const acciones: { label: string; icon: ReactNode }[] = [
  { label: "Nota de evolución", icon: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" /> },
  { label: "Hacer receta", icon: <path d="M7 4h6a3 3 0 0 1 0 6H7zM7 10v10M7 10l8 10" /> },
  { label: "Solicitar análisis", icon: <path d="M9 3v6l-5 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-9V3M8 3h8" /> },
  { label: "Agendar cita", icon: <path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4" /> },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-tint-blue/50 px-2 py-1 text-[11px] text-foreground/80">
      {children}
    </span>
  );
}

function Field({ label, chips, shown }: { label: string; chips: string[]; shown: number }) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-medium text-muted">{label}</p>
      <div className="flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5">
        {chips.slice(0, shown).map((c) => (
          <Chip key={c}>{c}</Chip>
        ))}
      </div>
    </div>
  );
}

export function HistoriaMockup({
  animate = false,
  view = "app",
}: {
  animate?: boolean;
  view?: "app" | "record";
}) {
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (!animate) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(MOTIVO);
      setRevealed(TOTAL_CHIPS);
      return;
    }
    let cancelled = false;
    async function run() {
      while (!cancelled) {
        setTyped("");
        setRevealed(0);
        await sleep(900);
        for (let i = 1; i <= MOTIVO.length; i++) {
          if (cancelled) return;
          setTyped(MOTIVO.slice(0, i));
          await sleep(26);
        }
        await sleep(500);
        for (let c = 1; c <= TOTAL_CHIPS; c++) {
          if (cancelled) return;
          setRevealed(c);
          await sleep(320);
        }
        await sleep(2600);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [animate]);

  const motivoText = animate ? typed : MOTIVO;
  const typing = animate && typed.length < MOTIVO.length;
  let offset = 0;

  const centerContent = (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[12px] font-semibold tracking-wide text-subtle uppercase">
          Historia clínica
        </h3>
        <span className="rounded-lg bg-foreground px-3 py-1.5 text-[12px] font-medium text-white">
          Crear borrador
        </span>
      </div>

      {/* 1 datos */}
      <div className="mb-4 rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
        <p className="mb-3 text-[11px] font-semibold tracking-wide text-subtle uppercase">
          1 · Datos del paciente
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
          {datos.map((d) => (
            <div key={d.label}>
              <p className="text-[11px] text-muted">{d.label}</p>
              <p className="mt-0.5 text-[13px] font-medium text-foreground">{d.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2 motivo */}
      <div className="mb-4 rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
        <p className="mb-3 text-[11px] font-semibold tracking-wide text-subtle uppercase">
          2 · Motivo de consulta
        </p>
        <div className="min-h-[64px] rounded-lg border border-border bg-background px-3 py-2.5 text-[13px] leading-relaxed text-foreground/90">
          {motivoText}
          {typing && (
            <span className="animate-caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-brand" />
          )}
        </div>
      </div>

      {/* 3 antecedentes */}
      <div className="rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
        <p className="text-[11px] font-semibold tracking-wide text-subtle uppercase">
          3 · Antecedentes
        </p>
        <p className="mt-1 mb-3 text-[11px] text-muted">
          Escribe y presiona Enter para crear una etiqueta.
        </p>
        <div className="grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
          {antecedentes.map((a) => {
            const start = offset;
            offset += a.chips.length;
            const shown = animate
              ? Math.max(0, Math.min(a.chips.length, revealed - start))
              : a.chips.length;
            return <Field key={a.label} label={a.label} chips={a.chips} shown={shown} />;
          })}
        </div>
      </div>
    </>
  );

  if (view === "record") {
    return (
      <div className="rounded-xl border border-border bg-background p-5 text-[13px] shadow-[var(--shadow-glow)] sm:p-6">
        {centerContent}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border-strong bg-surface text-[13px] shadow-[var(--shadow-glow)]">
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
          <Icon size={13}>
            <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.4" />
          </Icon>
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
            8:33 p.m.
          </span>
          <span className="flex items-center gap-1.5 text-foreground">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-tint-blue text-[10px] font-semibold text-[#3a7bd5]">
              DV
            </span>
            <span className="hidden text-[12px] font-medium lg:inline">Daniel Villarreal</span>
          </span>
        </div>
      </div>

      {/* patient header */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border px-5 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted">
          <Icon size={18}>
            <path d="M16 20a4 4 0 0 0-8 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" />
          </Icon>
        </span>
        <span className="text-[15px] font-semibold text-foreground">Alejandro Villarreal</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-tint-green px-2 py-0.5 text-[11px] font-medium text-brand">
          ● Expediente activo
        </span>
        <div className="ml-auto hidden items-center gap-2 sm:flex">
          <span className="rounded-lg border border-border px-3 py-1.5 text-[12px] text-muted">
            Notas Dr.
          </span>
          <span className="text-subtle">⋮</span>
        </div>
        <div className="flex w-full flex-wrap gap-x-6 gap-y-1 text-[11px] text-muted">
          <span>
            <span className="font-medium text-foreground/70">ALERGIAS</span> Penicilina
          </span>
          <span>
            <span className="font-medium text-foreground/70">ÚLTIMA RECETA</span> 12 may 2026
          </span>
          <span>
            <span className="font-medium text-foreground/70">PRÓXIMA CITA</span> 20 jun, 11:00
          </span>
        </div>
      </div>

      {/* body */}
      <div className="flex">
        {/* left nav */}
        <aside className="hidden w-52 shrink-0 flex-col border-r border-border p-3 lg:flex">
          <nav className="flex flex-col gap-0.5">
            {nav.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${
                  item.active ? "bg-tint-blue/60 font-medium text-foreground" : "text-muted"
                }`}
              >
                <Icon size={16}>{item.icon}</Icon>
                {item.label}
              </div>
            ))}
          </nav>
          <div className="mt-5 mb-2 flex items-center justify-between px-1">
            <span className="text-[11px] tracking-wide text-subtle uppercase">Historial · 3</span>
            <span className="rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted">
              Filtrar
            </span>
          </div>
          <div className="flex flex-col gap-1">
            {historial.map((h) => (
              <div key={h.t + h.d} className="rounded-lg border border-border bg-surface px-2.5 py-1.5">
                <p className="text-[12px] text-foreground/90">{h.t}</p>
                <p className="text-[10px] text-subtle">{h.d}</p>
              </div>
            ))}
          </div>
        </aside>

        {/* center */}
        <section className="min-w-0 flex-1 bg-background p-4 sm:p-5">{centerContent}</section>

        {/* right panel */}
        <aside className="hidden w-72 shrink-0 flex-col border-l border-border p-3 xl:flex">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wide text-subtle uppercase">
              Pacientes · 22
            </span>
            <span className="text-[12px] font-medium text-brand">+ Nuevo</span>
          </div>
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[12px] text-muted">
            <Icon size={14}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </Icon>
            Buscar…
          </div>
          <div className="flex flex-col">
            {patients.map((p) => {
              const active = p === "Alejandro Villarreal";
              return (
                <div
                  key={p}
                  className={`rounded-lg px-3 py-2 text-[13px] ${
                    active
                      ? "border-l-2 border-brand bg-tint-blue/50 font-medium text-foreground"
                      : "text-muted"
                  }`}
                >
                  {p}
                </div>
              );
            })}
          </div>

          <p className="mt-5 mb-2 px-1 text-[11px] font-semibold tracking-wide text-subtle uppercase">
            Acciones rápidas
          </p>
          <div className="grid grid-cols-2 gap-2">
            {acciones.map((a) => (
              <div
                key={a.label}
                className="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-surface px-2 py-3 text-center text-[11px] text-foreground/80 shadow-[var(--shadow-card)]"
              >
                <span className="text-brand">
                  <Icon size={18}>{a.icon}</Icon>
                </span>
                {a.label}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
