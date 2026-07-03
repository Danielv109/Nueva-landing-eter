# ETER — Landing

Landing y sitio de **ETER**, un SaaS médico para clínicas y consultorios:
expediente clínico digital, agenda inteligente y un asistente de IA que agenda
citas por WhatsApp.

Construido con **Next.js 15 (App Router)**, **TypeScript** y **Tailwind CSS v4**.

## Stack

- [Next.js 15](https://nextjs.org/) — App Router, React 19, Server Components.
- [Tailwind CSS v4](https://tailwindcss.com/) — tema (tokens) definido en `globals.css`.
- TypeScript estricto · ESLint (`next/core-web-vitals` + `next/typescript`).
- Tipografía `Inter` vía `next/font` (sin peticiones externas en runtime).

## Scripts

```bash
npm run dev     # servidor de desarrollo  -> http://localhost:3000
npm run build   # build de producción
npm run start   # sirve el build
npm run lint    # ESLint
```

> Nota: no ejecutes `npm run build` mientras `npm run dev` está activo (comparten
> la carpeta `.next`). Si aparece un error del tipo `Cannot find module ./xxx.js`,
> borra `.next` y reinicia: `Remove-Item -Recurse -Force .next; npm run dev`.

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Home (hero animado, secciones de producto, highlights, testimonios, CTA). |
| `/agenda` | Página de la función de Agenda + asistente de citas por WhatsApp. |
| `/expediente` | Página del Expediente clínico (mockup animado). |
| `/blog` · `/blog/[slug]` | Blog e artículos (contenido en `lib/blog.ts`). |
| `/terminos` · `/aviso-de-privacidad` · `/aviso-legal` · `/cookies` | Páginas legales (`lib/legal.ts`). |

## Estructura

```
src/
├─ app/
│  ├─ layout.tsx            # <html>, metadata/SEO, fuente, estilos globales
│  ├─ page.tsx              # composición de la home
│  ├─ globals.css           # tokens de tema (@theme) + utilidades y animaciones
│  ├─ agenda/               # /agenda
│  ├─ expediente/           # /expediente
│  ├─ blog/                 # /blog y /blog/[slug]
│  └─ (terminos|aviso-de-privacidad|aviso-legal|cookies)/   # legales
├─ components/
│  ├─ layout/               # Navbar, Footer
│  ├─ sections/             # bloques de página (Hero, Features, Highlights, …)
│  └─ ui/                   # piezas reutilizables y mockups
│     ├─ Button, Container, Icons        # UI base
│     ├─ DashboardMockup                 # hero: demo animada del dashboard
│     ├─ CollabBoard                     # agenda + chat de WhatsApp (interactivo)
│     ├─ HistoriaMockup                  # expediente/historia clínica (app | record)
│     ├─ Figures                         # ilustraciones isométricas animadas
│     └─ BlogCover                       # portadas SVG por artículo
├─ lib/
│  ├─ content.ts            # todo el copy/datos de marketing, centralizado
│  ├─ blog.ts               # artículos del blog (modelo de bloques)
│  └─ legal.ts              # textos legales
└─ types/
   └─ global.d.ts           # declaraciones (imports CSS, etc.)
```

## Principios de diseño del código

- **Contenido separado de la presentación**: textos y datos viven en `src/lib/*`.
- **Server Components por defecto**; solo los componentes con estado/animación en
  cliente llevan `"use client"` (Navbar, DashboardMockup, CollabBoard, HistoriaMockup).
- **Tema con tokens**: colores, radios y sombras se definen una vez en `@theme`
  y se consumen como utilidades de Tailwind (`bg-surface`, `text-muted`, `text-brand`, …).
- **Accesibilidad**: HTML semántico, `aria-*` en controles, foco visible y soporte
  para `prefers-reduced-motion` (todas las animaciones se desactivan).
- **Sin assets de terceros**: logos propios; iconos, mockups e ilustraciones en SVG/CSS.
```
