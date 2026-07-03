import type { ComponentType, SVGProps } from "react";
import {
  Bolt,
  ChartBar,
  Layers,
  Sparkles,
  Target,
  Workflow,
} from "@/components/ui/Icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/* ------------------------------------------------------------------ */
/*  Navigation                                                        */
/* ------------------------------------------------------------------ */
export const navLinks = [
  { label: "Producto", href: "/#features" },
  { label: "Citas con IA", href: "/#workflow" },
  { label: "Agenda", href: "/#workflow" },
  { label: "Clientes", href: "/#testimonials" },
  { label: "Blog", href: "/blog" },
] as const;

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */
export const hero = {
  announcement: {
    label: "Asistente de IA que agenda por WhatsApp",
    href: "/#workflow",
  },
  title: "La clínica digital que se organiza sola",
  subtitle:
    "ETER reúne expediente, agenda y pacientes en un solo lugar, con un asistente de IA que agenda citas por WhatsApp y mantiene todo en orden por ti.",
  primaryCta: { label: "Empieza gratis", href: "#cta" },
  secondaryCta: { label: "Agendar una demo", href: "#cta" },
} as const;

/* ------------------------------------------------------------------ */
/*  Social proof                                                      */
/* ------------------------------------------------------------------ */
export const logos = [
  "Clínica del Bosque",
  "Consultorios San Ángel",
  "Centro Médico Vértice",
  "Hospital del Valle",
  "Dermalia",
  "OdontoPlus",
] as const;

/* ------------------------------------------------------------------ */
/*  Statement + pillars                                               */
/* ------------------------------------------------------------------ */
export const statement = {
  lead: "Hecho para médicos y clínicas que quieren dejar el papel atrás.",
  rest: "ETER digitaliza el expediente, ordena la agenda y automatiza lo repetitivo con inteligencia artificial, para que dediques tu tiempo a los pacientes y no a la administración.",
};

export const pillars: {
  fig: string;
  title: string;
  description: string;
  figure: "records" | "network" | "vitals";
}[] = [
  {
    fig: "FIG 0.1",
    title: "Expediente clínico digital",
    description:
      "Historia, notas, recetas y estudios de cada paciente reunidos en un solo expediente seguro.",
    figure: "records",
  },
  {
    fig: "FIG 0.2",
    title: "Asistente con inteligencia artificial",
    description:
      "La IA resume consultas, redacta notas y agenda citas para que nada se te escape.",
    figure: "network",
  },
  {
    fig: "FIG 0.3",
    title: "Agenda viva y conectada",
    description:
      "Citas, recordatorios y disponibilidad sincronizados en tiempo real, sin huecos ni empalmes.",
    figure: "vitals",
  },
];

/* ------------------------------------------------------------------ */
/*  Feature grid                                                      */
/* ------------------------------------------------------------------ */
export const features: {
  icon: Icon;
  title: string;
  description: string;
}[] = [
  {
    icon: Layers,
    title: "Expediente clínico digital",
    description:
      "Historia, diagnósticos, recetas y estudios centralizados y accesibles en segundos desde cualquier dispositivo.",
  },
  {
    icon: Target,
    title: "Agenda inteligente",
    description:
      "Citas, salas y disponibilidad por médico en una vista clara que evita huecos, empalmes y dobles reservas.",
  },
  {
    icon: Sparkles,
    title: "Asistente de IA por WhatsApp",
    description:
      "Un asistente conversa con tus pacientes por WhatsApp para agendar, reagendar y confirmar citas, día y noche.",
  },
  {
    icon: Bolt,
    title: "Recordatorios automáticos",
    description:
      "Reduce el ausentismo con confirmaciones y recordatorios automáticos antes de cada cita.",
  },
  {
    icon: Workflow,
    title: "Notas y recetas asistidas",
    description:
      "Genera notas de evolución y recetas más rápido con ayuda de la IA, listas para firmar y compartir.",
  },
  {
    icon: ChartBar,
    title: "Datos seguros y en regla",
    description:
      "Cifrado en tránsito y reposo, respaldos y control de accesos por roles para proteger la información clínica.",
  },
];

/* ------------------------------------------------------------------ */
/*  Workflow highlights (alternating sections)                        */
/* ------------------------------------------------------------------ */
export const highlights: {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  align: "left" | "right";
}[] = [
  {
    eyebrow: "Agenda",
    title: "Tu agenda, siempre bajo control",
    description:
      "Visualiza el día, la semana o por médico y consultorio. ETER mantiene la disponibilidad al día para que reservar una cita tome segundos.",
    bullets: [
      "Vistas por médico, consultorio y día",
      "Disponibilidad sincronizada en tiempo real",
      "Bloqueo de horarios y gestión de salas",
    ],
    align: "left",
  },
  {
    eyebrow: "Expediente",
    title: "Toda la historia del paciente en un lugar",
    description:
      "Cada consulta queda registrada: notas, recetas, estudios y antecedentes. Encuentra lo que necesitas con una búsqueda y atiende con el contexto completo.",
    bullets: [
      "Historia clínica y antecedentes centralizados",
      "Recetas y notas con apoyo de IA",
      "Acceso por roles para tu equipo",
    ],
    align: "right",
  },
];

/* ------------------------------------------------------------------ */
/*  Testimonials                                                      */
/* ------------------------------------------------------------------ */
export const testimonials: {
  quote: string;
  author: string;
  role: string;
}[] = [
  {
    quote:
      "Desde que los pacientes agendan por WhatsApp, dejamos de perder llamadas y el ausentismo bajó casi a la mitad.",
    author: "Dra. Mariana Solís",
    role: "Medicina interna, Clínica del Bosque",
  },
  {
    quote:
      "Tener el expediente completo en segundos cambió mis consultas. Llego preparado y dedico el tiempo al paciente.",
    author: "Dr. Daniel Ferrer",
    role: "Director médico, Centro Médico Vértice",
  },
  {
    quote:
      "Coordinar a cuatro médicos en una sola agenda dejó de ser un caos. Todo el equipo ve lo mismo, al instante.",
    author: "Lucía Romero",
    role: "Administradora, Consultorios San Ángel",
  },
];

/* ------------------------------------------------------------------ */
/*  Footer                                                            */
/* ------------------------------------------------------------------ */
export const contactEmail = "team@eter-mx.com";

export const footerColumns: {
  heading: string;
  links: { label: string; href: string }[];
}[] = [
  {
    heading: "Producto",
    links: [
      { label: "Funcionalidades", href: "/#features" },
      { label: "Citas con IA", href: "/#workflow" },
      { label: "Agenda", href: "/#workflow" },
      { label: "Seguridad", href: "/#features" },
    ],
  },
  {
    heading: "Recursos",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Clientes", href: "/#testimonials" },
      { label: "Agendar demo", href: "/#cta" },
      { label: "Contacto", href: `mailto:${contactEmail}` },
    ],
  },
  {
    heading: "Empresa",
    links: [
      { label: "Sobre ETER", href: "/#statement" },
      { label: "Para clínicas", href: "/#features" },
      { label: "Para médicos", href: "/#workflow" },
      { label: "Contacto", href: `mailto:${contactEmail}` },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Términos de uso", href: "/terminos" },
      { label: "Aviso de privacidad", href: "/aviso-de-privacidad" },
      { label: "Aviso legal", href: "/aviso-legal" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
];
