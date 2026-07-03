"use client";

/**
 * Interactive collaboration mockup: the weekly Agenda (calendar view) as the
 * background, with a WhatsApp chat floating over it. The visitor can chat with
 * the assistant to book an appointment — it asks for a name and a time, creates
 * the appointment and it appears live on the agenda. State is ephemeral: a
 * reload resets everything. Pure markup + CSS, no assets.
 */

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* --- agenda model ------------------------------------------------------ */
const DAYS = [
  { kw: ["lun"], short: "lun", num: 15 },
  { kw: ["mar"], short: "mar", num: 16 },
  { kw: ["mié", "mie"], short: "mié", num: 17 },
  { kw: ["jue"], short: "jue", num: 18 },
  { kw: ["vie"], short: "vie", num: 19 },
  { kw: ["sáb", "sab"], short: "sáb", num: 20 },
  { kw: ["dom"], short: "dom", num: 21 },
];
const TODAY = 4; // vie 19
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
const ROW = 54;

type Tone = "amber" | "blue" | "brand";
type Appt = { id: number; day: number; hour: number; patient: string; tone: Tone; isNew?: boolean };

const tones: Record<Tone, string> = {
  amber: "border-[#e2b340] bg-[#fdf3df] text-[#8a6d1f]",
  blue: "border-[#3a7bd5] bg-tint-blue text-[#2c5aa0]",
  brand: "border-brand bg-tint-brand text-brand",
};

const seed: Appt[] = [
  { id: 1, day: 5, hour: 11, patient: "Carlos Manuel", tone: "amber" },
  { id: 2, day: 4, hour: 14, patient: "Natalia Martos", tone: "amber" },
  { id: 3, day: 4, hour: 15, patient: "Alejandro Villarreal", tone: "amber" },
  { id: 4, day: 6, hour: 15, patient: "Silvia Alicia", tone: "blue" },
];

const pad = (n: number) => String(n).padStart(2, "0");

function titleCase(s: string) {
  return s
    .trim()
    .slice(0, 26)
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/* The single available slot the assistant offers in this demo. */
const AVAIL = { day: 4, hour: 11, label: "vie 19" }; // vie 19, 11:00

/* --- chat -------------------------------------------------------------- */
type Msg = { from: "in" | "out"; text: ReactNode };
type Phase = "greet" | "askName" | "askConfirm" | "done";

function Bubble({ from, children }: { from: "in" | "out"; children: ReactNode }) {
  const out = from === "out";
  return (
    <div className={`flex ${out ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug shadow-sm ${
          out ? "rounded-br-sm bg-[#dcf8c6] text-[#1b2330]" : "rounded-bl-sm bg-surface text-foreground"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* --- component --------------------------------------------------------- */
export function CollabBoard() {
  const [appts, setAppts] = useState<Appt[]>(seed);
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "in",
      text: (
        <>
          Hola, soy <b>Julia</b>, asistente de ETER. ¿Le gustaría agendar una
          cita? Con gusto le ayudo.
        </>
      ),
    },
  ]);
  const [phase, setPhase] = useState<Phase>("greet");
  const [pendingName, setPendingName] = useState("");
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const reply = (text: ReactNode, delay = 550) =>
    setTimeout(() => setMessages((m) => [...m, { from: "in", text }]), delay);

  function send() {
    const t = input.trim();
    if (!t) return;
    setMessages((m) => [...m, { from: "out", text: t }]);
    setInput("");

    if (phase === "greet") {
      setPhase("askName");
      reply("Con gusto. ¿A nombre de quién agendo la cita?");
    } else if (phase === "askName") {
      const name = titleCase(t) || "Paciente";
      setPendingName(name);
      setPhase("askConfirm");
      reply(
        <>
          Para <b>{name}</b> tengo disponibilidad el{" "}
          <b>
            {AVAIL.label} a las {pad(AVAIL.hour)}:00
          </b>
          . ¿Le parece bien?
        </>,
      );
    } else if (phase === "askConfirm") {
      const name = pendingName || "Paciente";
      setAppts((a) => [
        ...a,
        { id: Date.now(), day: AVAIL.day, hour: AVAIL.hour, patient: name, tone: "brand", isNew: true },
      ]);
      setPhase("done");
      reply(
        <>
          Perfecto, <b>{name}</b>. Su cita quedó agendada para el{" "}
          <b>{AVAIL.label}</b> a las <b>{pad(AVAIL.hour)}:00</b>. Le enviaré un
          recordatorio. Quedo atenta a cualquier cosa.
        </>,
      );
    }
  }

  const done = phase === "done";

  return (
    <div className="relative overflow-hidden rounded-xl border border-border-strong bg-surface shadow-[var(--shadow-glow)]">
      {/* ----------------------------- Agenda (background) ----------------------------- */}
      <div className="hidden sm:block">
        {/* agenda header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2.5">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">Agenda</h3>
            <span className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] text-muted">
              Hospital del bosque
            </span>
          </div>
          <span className="flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-[12px] font-medium text-white">
            + Nueva cita
          </span>
        </div>
        <div className="flex items-center justify-between border-b border-border px-5 py-2 text-[12px]">
          <div className="flex items-center gap-1 rounded-lg bg-background p-0.5">
            <span className="rounded-md px-2.5 py-1 text-muted">Lista</span>
            <span className="rounded-md bg-surface px-2.5 py-1 font-medium text-foreground shadow-sm">
              Calendario
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted">
            <span className="text-subtle">‹</span>
            <span className="rounded-md border border-border px-2.5 py-1">15 - 21 jun, 2026</span>
            <span className="text-subtle">›</span>
            <span className="rounded-md border border-border px-2.5 py-1">Hoy</span>
          </div>
          <span className="rounded-lg border border-border px-2.5 py-1 text-muted">⚙ Filtros</span>
        </div>

        {/* day headers */}
        <div className="flex border-b border-border">
          <div className="w-14 shrink-0 py-2 text-center text-[10px] tracking-wide text-subtle uppercase">
            Hora
          </div>
          {DAYS.map((d, i) => (
            <div
              key={d.num}
              className={`flex-1 py-2 text-center ${i === TODAY ? "bg-tint-blue/40" : ""}`}
            >
              <p className="text-[10px] tracking-wide text-subtle uppercase">{d.short}</p>
              <p className={`text-[12px] font-medium ${i === TODAY ? "text-brand" : "text-foreground"}`}>
                {d.num}
              </p>
            </div>
          ))}
        </div>

        {/* grid body */}
        <div className="flex">
          <div className="w-14 shrink-0">
            {HOURS.map((h) => (
              <div key={h} className="relative border-t border-border" style={{ height: ROW }}>
                <span className="absolute right-2 -top-2 bg-surface px-1 text-[10px] text-subtle">
                  {pad(h)}:00
                </span>
              </div>
            ))}
          </div>
          {DAYS.map((d, di) => (
            <div
              key={d.num}
              className={`relative flex-1 border-l border-border ${di === TODAY ? "bg-tint-blue/20" : ""}`}
            >
              {HOURS.map((h) => (
                <div key={h} className="border-t border-border" style={{ height: ROW }} />
              ))}
              {appts
                .filter((a) => a.day === di)
                .map((a) => (
                  <div
                    key={a.id}
                    className={`absolute right-1 left-1 overflow-hidden rounded-md border-l-[3px] px-2 py-1 ${tones[a.tone]} ${
                      a.isNew ? "ring-2 ring-brand/30" : ""
                    }`}
                    style={{ top: (a.hour - 9) * ROW + 2, height: ROW - 6 }}
                  >
                    <p className="text-[11px] font-medium">Consulta</p>
                    <p className="truncate text-[10px] opacity-80">{a.patient}</p>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      {/* ----------------------------- WhatsApp chat (interactive) ----------------------------- */}
      <div className="relative z-10 w-full p-4 sm:absolute sm:top-24 sm:left-5 sm:w-[332px] sm:p-0">
        <div className="overflow-hidden rounded-xl border border-border-strong bg-[#e9eef0] shadow-2xl">
          <header className="flex items-center gap-2.5 bg-[#075e54] px-3.5 py-2.5 text-white">
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-black/10">
              <Image
                src="/logo-eter.png"
                alt="Julia"
                fill
                sizes="36px"
                className="object-contain p-1.5"
              />
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-medium">Julia</p>
              <p className="text-[10px] text-white/70">en línea · ETER</p>
            </div>
            <span className="ml-auto text-white/70">⋮</span>
          </header>

          <div ref={scrollRef} className="flex h-[260px] flex-col gap-2 overflow-y-auto px-3 py-3">
            {messages.map((m, i) => (
              <Bubble key={i} from={m.from}>
                {m.text}
              </Bubble>
            ))}
          </div>

          <form
            className="flex items-center gap-2 px-3 pb-3"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={done}
              placeholder={done ? "Cita agendada ✓" : "Escribe para agendar…"}
              aria-label="Mensaje para el asistente"
              className="flex-1 rounded-full border border-border bg-surface px-3 py-2 text-[12.5px] text-foreground outline-none focus:border-brand disabled:opacity-60"
            />
            <button
              type="submit"
              aria-label="Enviar"
              disabled={done}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white transition-transform active:scale-95 disabled:opacity-50"
            >
              ➤
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
