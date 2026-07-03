/**
 * Blog content for ETER — original, in-depth articles about clinics, medical
 * practice and digitization. Body uses a small block model rendered by the
 * blog pages. Regulatory references (NOM-004, LFPDPPP, ARCO) are described in
 * general terms for context, not as legal advice.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Cover = "whatsapp" | "records" | "reminders" | "ai" | "security";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  dateLabel: string;
  author: string;
  category: string;
  readingTime: string;
  cover: Cover;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "agendar-citas-por-whatsapp",
    title: "Agendar citas por WhatsApp: por qué tus pacientes lo prefieren",
    excerpt:
      "El teléfono dejó de ser el canal favorito de tus pacientes. Analizamos por qué agendar por WhatsApp reduce llamadas perdidas, baja el ausentismo y mejora la experiencia, y cómo implementarlo bien.",
    date: "2026-05-28",
    dateLabel: "28 de mayo de 2026",
    author: "Equipo ETER",
    category: "Agenda",
    readingTime: "8 min de lectura",
    cover: "whatsapp",
    body: [
      { type: "p", text: "En la mayoría de los consultorios mexicanos, agendar una cita todavía depende de una llamada telefónica en horario de oficina. El problema es que tus pacientes ya no se comunican así: revisan mensajes a cualquier hora, evitan las llamadas y esperan respuestas inmediatas. Cuando la única vía es el teléfono, cada llamada que entra mientras atiendes —o que nadie contesta— es, en la práctica, una cita que no ocurre y un ingreso que se pierde." },
      { type: "h2", text: "El paciente quiere resolver, no esperar" },
      { type: "p", text: "WhatsApp es, por amplio margen, la aplicación de mensajería más usada en México: la abre prácticamente toda persona con un teléfono inteligente y forma parte de su rutina diaria. Pedirle a un paciente que llame en un horario específico es introducir fricción; permitirle escribir por el canal que ya usa es eliminarla." },
      { type: "p", text: "La diferencia es de comportamiento. Una llamada exige disponibilidad simultánea de ambas partes: si el consultorio está ocupado, el paciente cuelga y, muchas veces, no vuelve a intentarlo. Un mensaje, en cambio, es asíncrono: el paciente lo manda cuando puede y la respuesta llega cuando el sistema —o tu equipo— está libre. Nadie se queda esperando en la línea." },
      { type: "h2", text: "Por qué un asistente, y no solo un número de WhatsApp" },
      { type: "p", text: "Tener un WhatsApp del consultorio ayuda, pero traslada el trabajo a una persona que debe leer cada mensaje, revisar la agenda, proponer horarios y confirmar. En horas pico se satura y fuera de horario simplemente no responde. Un asistente con IA conectado a tu agenda resuelve la conversación completa: entiende lo que pide el paciente, consulta la disponibilidad real, ofrece opciones y confirma, las 24 horas." },
      { type: "p", text: "El punto clave es la integración: el asistente no vive aparte, escribe directamente sobre tu agenda. Así no hay doble captura ni el riesgo de agendar dos pacientes en el mismo espacio." },
      { type: "h2", text: "Qué gana tu consultorio" },
      { type: "ul", items: [
        "Menos llamadas perdidas y menos huecos sin cubrir en la agenda.",
        "Atención fuera de horario y en fines de semana, sin contratar más personal.",
        "Confirmaciones y recordatorios automáticos que reducen el ausentismo.",
        "Un registro ordenado: cada cita queda en el sistema, no en una libreta ni en notas sueltas.",
        "Recepción liberada de lo repetitivo, enfocada en los pacientes que sí están en el consultorio.",
      ] },
      { type: "h2", text: "Cómo funciona, paso a paso" },
      { type: "p", text: "Un buen flujo de agendado automatizado se siente como una conversación natural, pero por dentro sigue una secuencia clara: el paciente expresa su intención (\"quiero una cita con la doctora\"), el asistente identifica al médico y el motivo, consulta los espacios libres, propone dos o tres opciones concretas, recibe la elección, confirma la cita y programa el recordatorio. Si el paciente es nuevo, de paso captura sus datos básicos para abrir su expediente." },
      { type: "quote", text: "La automatización no reemplaza a tu equipo: le quita la parte mecánica del trabajo para que dedique su atención al trato humano." },
      { type: "h2", text: "Buenas prácticas al automatizar" },
      { type: "ul", items: [
        "Ofrece pocas opciones de horario a la vez: decidir entre tres es fácil; entre veinte, agotador.",
        "Confirma siempre con los datos completos (fecha, hora, médico y ubicación) para evitar malentendidos.",
        "Deja una salida humana clara: el paciente debe poder pedir hablar con una persona cuando lo necesite.",
        "Mantén un tono cálido y profesional; el asistente representa a tu consultorio.",
        "Pide consentimiento para enviar mensajes y respeta la baja cuando alguien la solicite.",
      ] },
      { type: "h2", text: "Errores comunes a evitar" },
      { type: "ul", items: [
        "Usar un bot que no consulta la agenda real y termina sobre-agendando.",
        "Saturar al paciente con mensajes promocionales: el canal sirve para gestionar su atención, no para spam.",
        "No tener un protocolo para casos urgentes que requieren atención inmediata.",
      ] },
      { type: "h2", text: "Automatizar sin perder el trato humano" },
      { type: "p", text: "Automatizar el agendado no significa despersonalizar. El asistente se encarga de lo repetitivo —proponer horarios, confirmar, recordar— y tu equipo interviene cuando hace falta criterio o sensibilidad. El resultado es una recepción que responde siempre y un equipo enfocado en atender, no en contestar el teléfono." },
      { type: "p", text: "En ETER, cada cita agendada por WhatsApp aparece de inmediato en la agenda, con el paciente registrado y su recordatorio programado. Lo que antes tomaba varias llamadas, ahora ocurre solo, y tú lo ves todo desde un único sistema." },
    ],
  },
  {
    slug: "digitalizar-expediente-clinico",
    title: "Cómo digitalizar el expediente clínico sin morir en el intento",
    excerpt:
      "Pasar del papel al expediente digital es más sencillo de lo que parece si lo haces por etapas. Guía práctica que incluye qué exige la NOM-004, qué debe contener el expediente y cómo migrar tu histórico.",
    date: "2026-05-14",
    dateLabel: "14 de mayo de 2026",
    author: "Equipo ETER",
    category: "Expediente",
    readingTime: "9 min de lectura",
    cover: "records",
    body: [
      { type: "p", text: "Muchos médicos posponen la digitalización del expediente porque imaginan un proyecto enorme: escanear años de historias, capturar todo de golpe y aprender un sistema complejo. La buena noticia es que no funciona así. La digitalización se hace por etapas y empieza a dar frutos desde el primer paciente que atiendes en digital." },
      { type: "h2", text: "El marco normativo: NOM-004-SSA3-2012" },
      { type: "p", text: "En México, el expediente clínico se rige por la Norma Oficial Mexicana NOM-004-SSA3-2012. Esta norma establece los criterios para la integración del expediente —en papel o electrónico— y define qué documentos y datos debe contener, cómo deben elaborarse las notas médicas y cuánto tiempo deben conservarse los registros. Adoptar un expediente digital no te exime de cumplirla: lo que hace un buen sistema es ayudarte a cumplirla mejor, con notas estructuradas, fechadas y atribuibles a su autor." },
      { type: "p", text: "Para la interoperabilidad —el intercambio de información clínica entre sistemas— existe además la NOM-024. No necesitas ser experto en normas para empezar, pero sí conviene elegir una plataforma diseñada con ellas en mente." },
      { type: "h2", text: "Empieza por lo que usas a diario" },
      { type: "p", text: "No necesitas migrar el archivo histórico completo para arrancar. Lo más rentable es digitalizar a partir de las consultas nuevas: cada paciente que atiendes deja su nota, su receta y sus indicaciones en el sistema. En pocas semanas tendrás un expediente vivo de tu práctica actual, que es justo el que más consultas." },
      { type: "h2", text: "Qué debe contener un buen expediente digital" },
      { type: "ul", items: [
        "Ficha de identificación y antecedentes (heredo-familiares, personales patológicos y no patológicos).",
        "Notas de evolución de cada consulta, con fecha, hora y nombre de quien la elabora.",
        "Diagnósticos, plan de manejo, recetas e indicaciones para el paciente.",
        "Resultados de estudios y documentos adjuntos (laboratorio, imagen) en un solo lugar.",
        "Consentimientos informados cuando apliquen.",
        "Historial de citas y de seguimiento del paciente.",
      ] },
      { type: "h2", text: "Cómo migrar el histórico, por etapas" },
      { type: "p", text: "El archivo en papel se digitaliza por prioridad, no de un jalón. Una secuencia que funciona: primero los pacientes activos (los que tienen cita próxima o seguimiento); después los que regresan; y solo al final, si hace falta, el archivo inactivo. Para cada expediente basta con capturar lo esencial —antecedentes y última nota relevante— y adjuntar el escaneo del resto. Así inviertes el esfuerzo donde realmente se usa." },
      { type: "quote", text: "No digitalices todo de golpe: digitaliza primero lo que vas a abrir esta semana." },
      { type: "h2", text: "Las ventajas que notarás primero" },
      { type: "p", text: "El primer cambio es la velocidad: encontrar la información de un paciente toma segundos en lugar de buscar una carpeta. El segundo es la continuidad: cualquier médico autorizado atiende con el contexto completo, sin depender de quién archivó qué. El tercero es la seguridad y el respaldo: la información deja de depender de un papel que se puede perder, mojar o traspapelar, y queda cifrada y respaldada." },
      { type: "h2", text: "El papel del asistente con IA" },
      { type: "p", text: "Capturar notas es lo que más tiempo consume y la principal razón por la que algunos médicos rechazan el expediente digital. Por eso ETER incorpora apoyo de IA para redactar notas de evolución y recetas a partir de lo esencial de la consulta. Tú revisas, ajustas y firmas; el sistema hace el trabajo pesado. Así la digitalización suma tiempo a tu día en lugar de quitártelo." },
      { type: "h2", text: "Checklist para empezar esta semana" },
      { type: "ul", items: [
        "Define qué médicos y roles usarán el sistema y con qué permisos.",
        "Configura tus plantillas de nota y de receta más frecuentes.",
        "Digitaliza desde la próxima consulta; no esperes a tener todo el histórico.",
        "Acuerda una rutina mínima: cada consulta cierra con su nota en el sistema.",
        "Revisa que tu plataforma respalde y cifre la información automáticamente.",
      ] },
    ],
  },
  {
    slug: "reducir-ausentismo-recordatorios",
    title: "Menos ausentismo: recordatorios automáticos que sí funcionan",
    excerpt:
      "Las citas a las que el paciente no llega cuestan tiempo y dinero. Te explicamos el costo real del ausentismo, por qué ocurre y cómo diseñar una cadencia de recordatorios que de verdad reduzca las ausencias.",
    date: "2026-04-30",
    dateLabel: "30 de abril de 2026",
    author: "Equipo ETER",
    category: "Operación",
    readingTime: "7 min de lectura",
    cover: "reminders",
    body: [
      { type: "p", text: "El ausentismo —pacientes que reservan y no se presentan, conocido en inglés como no-show— es uno de los costos silenciosos de cualquier consultorio. Un espacio vacío no se recupera: es tiempo del médico que no atiende a nadie y, al mismo tiempo, un paciente en lista que pudo haber ocupado ese lugar." },
      { type: "h2", text: "El costo real de una ausencia" },
      { type: "p", text: "El impacto va más allá del ingreso perdido de esa consulta. Cada ausencia desordena la agenda del día, alarga la lista de espera de otros pacientes y, cuando se vuelve frecuente, empuja a sobre-agendar 'por si acaso', lo que genera salas llenas y tiempos de espera largos cuando todos sí llegan. Reducir el ausentismo mejora tanto las finanzas como la experiencia de atención." },
      { type: "h2", text: "Por qué falta el paciente" },
      { type: "p", text: "La mayoría de las ausencias no son por desinterés, sino por olvido. Una cita agendada con semanas de anticipación se diluye entre las ocupaciones del día a día. Otras causas comunes son la dificultad para avisar que no podrán asistir —si cancelar implica llamar, muchos simplemente no lo hacen— y la falta de una confirmación clara. Un buen sistema de recordatorios ataca las tres." },
      { type: "h2", text: "Anatomía de un buen recordatorio" },
      { type: "ul", items: [
        "Llega por el canal que el paciente sí revisa: en México, WhatsApp.",
        "Incluye lo esencial y nada más: fecha, hora, médico y ubicación.",
        "Permite confirmar o cancelar con un toque, sin tener que llamar.",
        "Se envía con tiempo suficiente para que, si cancela, el espacio se reasigne.",
        "Tiene un tono respetuoso y no se repite hasta volverse molesto.",
      ] },
      { type: "h2", text: "La cadencia que funciona" },
      { type: "p", text: "Un recordatorio único rara vez basta; una avalancha, molesta. Una cadencia equilibrada suele incluir tres momentos: una confirmación al agendar (para validar que los datos son correctos), un recordatorio entre 24 y 48 horas antes (suficiente para reorganizar si surge un imprevisto) y un aviso el mismo día. Lo importante es que cada mensaje permita responder y que el sistema registre esa respuesta." },
      { type: "quote", text: "Un recordatorio que no deja confirmar ni cancelar es solo una notificación; uno que sí, es una herramienta de gestión." },
      { type: "h2", text: "Confirmar también libera tu agenda" },
      { type: "p", text: "Cuando un paciente confirma o cancela con anticipación, ese horario vuelve a estar disponible y puede ofrecerse a alguien de la lista de espera. Así, el recordatorio no solo evita ausencias: mantiene tu agenda llena y en movimiento. Una lista de espera bien gestionada convierte cada cancelación temprana en una oportunidad, no en un hueco." },
      { type: "h2", text: "Qué medir cada mes" },
      { type: "ul", items: [
        "Tasa de ausentismo (citas no asistidas sobre el total agendado).",
        "Tasa de confirmación tras el recordatorio.",
        "Cancelaciones con anticipación vs. de último minuto.",
        "Espacios reasignados desde la lista de espera.",
      ] },
      { type: "p", text: "Con ETER, recordatorios y confirmaciones se envían solos por WhatsApp, las respuestas se reflejan en la agenda al instante y los espacios liberados quedan listos para reasignar. Menos ausencias, menos trabajo manual." },
    ],
  },
  {
    slug: "ia-en-la-consulta",
    title: "IA en la consulta: 5 tareas administrativas que puedes automatizar hoy",
    excerpt:
      "La inteligencia artificial no reemplaza al médico; le quita la carga administrativa. Repasamos cinco tareas que puedes delegar con seguridad, qué debe seguir en manos humanas y cómo cuidar la privacidad de los datos.",
    date: "2026-04-16",
    dateLabel: "16 de abril de 2026",
    author: "Equipo ETER",
    category: "Inteligencia artificial",
    readingTime: "8 min de lectura",
    cover: "ai",
    body: [
      { type: "p", text: "Buena parte del día de un médico se va en tareas que no requieren juicio clínico: agendar, capturar, recordar, organizar. La inteligencia artificial es especialmente buena en eso. Bien aplicada, no sustituye el criterio del profesional; lo libera para que dedique su atención a lo que sí importa: el paciente." },
      { type: "h2", text: "La regla de oro: la IA asiste, el médico decide" },
      { type: "p", text: "Antes de automatizar conviene trazar la línea. La IA es una herramienta de apoyo administrativo y de redacción; el diagnóstico, el plan de tratamiento y cualquier decisión clínica siguen siendo responsabilidad del médico, que revisa y firma. Todo lo que la IA produce debe pasar por esa revisión antes de formar parte del expediente." },
      { type: "h2", text: "1. Agendar y reagendar citas" },
      { type: "p", text: "Un asistente conversacional atiende solicitudes por WhatsApp, consulta la disponibilidad real, propone horarios y confirma, sin intervención manual y a cualquier hora. Es la automatización con retorno más inmediato porque ataca directamente las llamadas perdidas y el ausentismo." },
      { type: "h2", text: "2. Redactar notas de evolución" },
      { type: "p", text: "A partir de los puntos clave de la consulta, la IA propone una nota estructurada y conforme al formato que usas. El médico la revisa, corrige lo necesario y firma en segundos. Es la tarea que más tiempo recupera, porque la captura es justamente lo que vuelve tedioso el expediente digital." },
      { type: "h2", text: "3. Generar recetas e indicaciones" },
      { type: "p", text: "Las indicaciones frecuentes se redactan solas, con un formato claro y consistente para el paciente, lo que reduce errores de interpretación. Siempre bajo revisión y firma del médico responsable." },
      { type: "h2", text: "4. Enviar recordatorios y confirmaciones" },
      { type: "p", text: "El sistema decide cuándo y cómo recordar cada cita, registra la respuesta del paciente y libera los espacios que se cancelan. Es automatización silenciosa que trabaja en segundo plano." },
      { type: "h2", text: "5. Organizar y resumir información" },
      { type: "p", text: "Antes de la consulta, la IA puede resumir los antecedentes y la última visita para que llegues con el contexto completo en un vistazo, sin hojear todo el expediente." },
      { type: "quote", text: "La pregunta correcta no es '¿qué puede hacer la IA por mí?', sino '¿qué tareas repetitivas puedo dejar de hacer para volver a mi paciente?'." },
      { type: "h2", text: "Privacidad y responsabilidad" },
      { type: "p", text: "Usar IA con datos de salud exige cuidado. La información debe tratarse conforme a la normativa de protección de datos, con consentimiento cuando corresponda, y procesarse en entornos seguros que no expongan datos sensibles. Elige herramientas que cifren la información, que aíslen los datos de cada clínica y que sean transparentes sobre cómo los tratan." },
      { type: "h2", text: "Cómo empezar con bajo riesgo" },
      { type: "p", text: "No hace falta automatizarlo todo de golpe. Empieza por una tarea acotada y de alto impacto —normalmente el agendado o los recordatorios—, mide el resultado durante unas semanas y avanza a la siguiente. Ese enfoque incremental es exactamente la filosofía con la que diseñamos ETER: IA para lo repetitivo, decisiones en manos del médico." },
    ],
  },
  {
    slug: "seguridad-datos-clinicos",
    title: "Seguridad y privacidad de datos clínicos: guía para clínicas",
    excerpt:
      "Los datos de salud son de los más sensibles que existen. Repasamos el marco legal mexicano (LFPDPPP y derechos ARCO), los pilares técnicos de protección y un checklist práctico para tu clínica.",
    date: "2026-04-02",
    dateLabel: "2 de abril de 2026",
    author: "Equipo ETER",
    category: "Seguridad",
    readingTime: "9 min de lectura",
    cover: "security",
    body: [
      { type: "p", text: "Un expediente clínico contiene información de salud, datos de identificación y de contacto: justo el tipo de información que más hay que cuidar. En la legislación mexicana, los datos de salud se consideran datos personales sensibles y reciben una protección reforzada. Cuidarlos no es solo una obligación legal: es la base de la confianza del paciente en tu clínica." },
      { type: "h2", text: "El marco legal: LFPDPPP y derechos ARCO" },
      { type: "p", text: "La Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) regula cómo los particulares —incluidos consultorios y clínicas privadas— deben tratar los datos personales. Dos obligaciones son centrales: contar con un aviso de privacidad que informe al paciente qué datos se recaban y para qué, y garantizar los derechos ARCO." },
      { type: "ul", items: [
        "Acceso: el paciente puede saber qué datos suyos tienes.",
        "Rectificación: puede pedir que corrijas datos inexactos.",
        "Cancelación: puede solicitar que elimines sus datos cuando proceda.",
        "Oposición: puede oponerse al tratamiento de sus datos para ciertos fines.",
      ] },
      { type: "p", text: "Por tratarse de datos sensibles, lo habitual es requerir consentimiento expreso del paciente para su tratamiento. Tener un proceso claro para atender solicitudes ARCO no es opcional: es parte de operar en regla." },
      { type: "h2", text: "Tres pilares técnicos de protección" },
      { type: "ul", items: [
        "Cifrado de la información en tránsito y en reposo, para que sea ilegible si alguien la intercepta.",
        "Control de accesos por roles: cada miembro del equipo ve solo lo que necesita para su trabajo.",
        "Respaldos automáticos y probados, para que un fallo nunca signifique perder la historia de un paciente.",
      ] },
      { type: "h2", text: "La seguridad es responsabilidad compartida" },
      { type: "p", text: "La plataforma protege la infraestructura, pero la clínica también juega un papel decisivo. La mejor tecnología se debilita si las credenciales se prestan o si todos usan la misma cuenta. Contraseñas fuertes, cuentas individuales, permisos adecuados y cierre de sesión en equipos compartidos son hábitos que marcan la diferencia." },
      { type: "h2", text: "Qué hacer ante un incidente" },
      { type: "p", text: "Ninguna organización está exenta de incidentes; lo que distingue a una clínica preparada es tener un plan. Eso implica saber quién es responsable, cómo se detecta y contiene una posible brecha, cómo se notifica a los afectados cuando corresponde y cómo se documenta lo ocurrido para evitar que se repita. Un proveedor serio te acompaña en este proceso." },
      { type: "quote", text: "La confianza del paciente se gana cuidando sus datos con el mismo rigor con que cuidas su salud." },
      { type: "h2", text: "Checklist de seguridad para tu clínica" },
      { type: "ul", items: [
        "Aviso de privacidad visible y actualizado, acorde a la LFPDPPP.",
        "Proceso definido para atender solicitudes ARCO.",
        "Cuentas individuales y permisos por rol para todo el personal.",
        "Contraseñas robustas y, de ser posible, segundo factor de autenticación.",
        "Respaldos automáticos verificados periódicamente.",
        "Acuerdos de confidencialidad y capacitación básica del equipo.",
      ] },
      { type: "p", text: "En ETER tratamos la seguridad como un requisito, no como un extra: cifrado, aislamiento de datos por clínica, respaldos y control de accesos por roles vienen de fábrica, para que te concentres en atender y no en vigilar." },
    ],
  },
];

export const postSlugs = posts.map((p) => p.slug);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
