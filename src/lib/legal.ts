/**
 * Legal documents. Text provided by ETER (the site owner); the only edit
 * applied is the contact email, now team@eter-mx.com.
 */

export type LegalDoc = {
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const EMAIL = "team@eter-mx.com";

export const legalDocs: Record<string, LegalDoc> = {
  terminos: {
    slug: "terminos",
    kicker: "Contrato de Licenciamiento de Software como Servicio (SaaS)",
    title: "Términos de Uso y Políticas Operativas de la Plataforma ETER",
    subtitle: "",
    updated: "Abril 2026",
    sections: [
      {
        heading: "PRIMERA. Objeto, Naturaleza del Acuerdo y Glosario Integrado",
        paragraphs: [
          'El presente instrumento jurídico tiene por objeto regular las condiciones de acceso, uso, licenciamiento y operatividad del entorno digital provisto por ETER, constituyendo un acuerdo vinculante entre la titular de los derechos patrimoniales del sistema, en lo sucesivo denominada como "ETER", y la persona física o moral que mediante la aceptación electrónica o uso continuo de la plataforma adquiere la calidad de usuario o cliente, en lo sucesivo denominado como el "Suscriptor" o "Tenant".',
          'Para los efectos de la correcta interpretación de este instrumento, las partes reconocen y aceptan que la plataforma opera bajo un esquema de Software as a Service (SaaS) estructurado sobre una arquitectura lógica multi-tenant, en la cual el Suscriptor recibe acceso temporal, revocable, oneroso y no exclusivo a una instancia aislada, entendiéndose por instancia al entorno virtual de procesamiento de datos que se ejecuta sobre un motor central o "Core" de infraestructura compartida que administra la autenticación, seguridad, auditoría y carga dinámica de componentes.',
          "Asimismo, las partes convienen que la comercialización y habilitación de funcionalidades se realiza de manera indivisible mediante agrupaciones lógicas predefinidas por ETER, denominadas paquetes funcionales, quedando estrictamente excluidas las solicitudes de desarticulación técnica o la contratación de módulos atómicos individuales que, a juicio exclusivo de ETER, pudieran comprometer la estabilidad, el control de calidad, el contrato de navegación versionado o las dependencias operativas del sistema central.",
        ],
      },
      {
        heading:
          "SEGUNDA. Titularidad Exclusiva y Reserva de Derechos de Propiedad Intelectual",
        paragraphs: [
          "El Suscriptor reconoce de manera expresa e irrevocable que la totalidad del ecosistema digital provisto, abarcando de manera enunciativa mas no limitativa, el código fuente, código objeto, algoritmos de carga, estructuras de bases de datos, diagramas lógicos, interfaces gráficas de usuario, APIs, interconexiones, metodologías de procesamiento y cualquier otro elemento inherente a la plataforma, constituyen propiedad intelectual e industrial exclusiva de ETER, protegida por la legislación nacional e internacional aplicable.",
          "Bajo ninguna circunstancia el presente acuerdo confiere al Suscriptor derechos de propiedad, transformación, ingeniería inversa, descompilación o explotación comercial sobre el software subyacente.",
          'Adicionalmente, queda pactado que cualquier solicitud de personalización, desarrollo a la medida, plan específico o creación de funcionalidades accesorias ("add-ons") requeridas y financiadas por el Suscriptor, se considerarán obras derivadas integradas al ecosistema general de ETER, reteniendo esta última la titularidad absoluta y perpetua de los derechos patrimoniales sobre dichos desarrollos, limitándose el derecho del Suscriptor a su utilización temporal mientras mantenga su suscripción activa y al corriente en sus obligaciones de pago.',
        ],
      },
      {
        heading:
          "TERCERA. Autonomía de Parametrización, Limitación de Responsabilidad y Alcance Técnico",
        paragraphs: [
          "La plataforma ETER se proporciona estrictamente como una infraestructura tecnológica de propósito general para la gestión y automatización de procesos de negocio, operando bajo un modelo de neutralidad de datos donde el Suscriptor asume el control absoluto sobre la parametrización de su instancia.",
          "En consecuencia, toda configuración lógica, introducción de variables, establecimiento de fórmulas operativas, determinación de factores de riesgo, cálculo de tasas, asignación de penalizaciones, estructuración de calendarios de pago y ejecución de reportes comerciales o financieros son de la entera, única y exclusiva responsabilidad del Suscriptor.",
          "ETER se deslinda de manera categórica de cualquier responsabilidad civil, mercantil, penal o administrativa derivada de la exactitud, legalidad o viabilidad financiera de las operaciones procesadas a través del sistema, reconociendo el Suscriptor que el software es una herramienta de soporte que no sustituye el juicio humano ni exime al Suscriptor de su obligación de cumplir con los marcos regulatorios aplicables a su sector, asumiendo este último la obligación de mantener a ETER en paz y a salvo de cualquier controversia, auditoría o reclamación de terceros derivada del uso de las funcionalidades del sistema.",
          "El sistema incorpora mecanismos de validación de permisos dinámicos que restringen operaciones de backend si no se acreditan los paquetes necesarios, siendo esta una medida de seguridad técnica que no implica supervisión comercial por parte de ETER.",
        ],
      },
      {
        heading:
          "CUARTA. Disponibilidad de Infraestructura y Límites de Indemnización",
        paragraphs: [
          'ETER desplegará los esfuerzos comercialmente razonables para mantener un nivel óptimo de disponibilidad en los servidores y el acceso a la instancia del Suscriptor; no obstante, el servicio se provee en el estado en que se encuentra ("as is") y según disponibilidad ("as available"), sin garantías expresas o implícitas de infalibilidad.',
          "ETER no asumirá responsabilidad alguna por interrupciones, latencia o pérdida temporal de acceso atribuible a mantenimientos programados, fallas en la red de telecomunicaciones del Suscriptor, actos de caso fortuito, fuerza mayor o caídas en los servicios de los proveedores de infraestructura en la nube de terceros.",
          "En el supuesto de que se determine judicial o extrajudicialmente una responsabilidad directa y comprobable imputable a ETER por fallas críticas en el sistema que impidan la operatividad total de la instancia, la responsabilidad económica máxima, acumulada y total de ETER frente al Suscriptor quedará limitada, de forma incondicional, al reembolso o bonificación del importe equivalente a una mensualidad del plan vigente contratado por el Suscriptor en el momento de la incidencia, renunciando el Suscriptor desde este momento a ejercitar cualquier acción en demanda de daños indirectos, lucro cesante, pérdida de oportunidades de negocio o daños punitivos.",
        ],
      },
      {
        heading: "QUINTA. Suspensión de Servicios y Seguridad Multi-Tenant",
        paragraphs: [
          "El Suscriptor es el depositario único de las credenciales de acceso administrativo de su instancia, asumiendo la responsabilidad integral por las actividades ejecutadas bajo sus cuentas y la correcta asignación de roles y permisos a sus colaboradores.",
          "ETER se reserva el derecho potestativo y unilateral de suspender el acceso a la plataforma, de manera temporal o definitiva, sin necesidad de declaración judicial previa ni responsabilidad alguna, en caso de detectar alteraciones a la seguridad del sistema, uso de bots no autorizados, impago de las cuotas de suscripción, o cualquier uso que a criterio de ETER contravenga la integridad del Core central, ponga en riesgo el aislamiento de datos de otros Tenants o viole las leyes aplicables.",
        ],
      },
      {
        heading: "SEXTA. Jurisdicción, Competencia y Ley Aplicable",
        paragraphs: [
          "Para la interpretación, ejecución, cumplimiento y resolución de cualquier controversia que emane del presente acuerdo, de la arquitectura del sistema, o del uso de los paquetes funcionales provistos, las partes convienen en someterse de manera expresa y categórica a la jurisdicción de las leyes sustantivas y adjetivas aplicables en el Estado de Durango, México, así como a la competencia exclusiva de los tribunales estatales y federales con sede en la ciudad de Victoria de Durango, Durango, renunciando expresamente el Suscriptor a cualquier otro fuero, jurisdicción o competencia que pudiera corresponderle en razón de su domicilio presente o futuro, o por cualquier otra causa legal.",
          `Contacto legal: Para consultas sobre este contrato, escriba a ${EMAIL}`,
        ],
      },
    ],
  },

  "aviso-de-privacidad": {
    slug: "aviso-de-privacidad",
    kicker: "Aviso de Privacidad Integral",
    title: "Aviso de Privacidad de la Plataforma y Ecosistema Digital ETER",
    subtitle: "",
    updated: "Abril 2026",
    sections: [
      {
        heading: "PRIMERA. Identidad del Responsable y Alcance de la Figura Jurídica",
        paragraphs: [
          'La entidad titular de la plataforma tecnológica denominada ETER, en lo sucesivo "EL TITULAR", con domicilio para efectos de notificaciones en la ciudad de Victoria de Durango, Durango, México, manifiesta su estricto cumplimiento con el marco regulatorio en materia de protección de datos personales.',
          'Para los efectos de la operatividad del sistema SaaS modular y multi-tenant, se establece una distinción jurídica fundamental entre las figuras de tratamiento de datos: EL TITULAR actúa única y exclusivamente como Responsable respecto de los datos de contacto, identificación y facturación del cliente directo (el "Tenant"); asimismo, EL TITULAR actúa bajo la figura legal de Encargado del tratamiento en los términos de la legislación aplicable respecto de toda aquella información y datos personales de terceros que el Tenant, de manera autónoma y discrecional, ingrese, procese, almacene o gestione a través de su instancia lógica aislada.',
          "En virtud de lo anterior, el Tenant reconoce ser el único Responsable del tratamiento frente a sus propios usuarios finales, obligándose a contar con sus propios instrumentos de privacidad y mecanismos de obtención de consentimiento, deslindando a ETER de cualquier reclamación derivada de la captación de información dentro del entorno virtual provisto.",
        ],
      },
      {
        heading:
          "SEGUNDA. Categorías de Datos Sujetos a Tratamiento y Finalidades Técnicas",
        paragraphs: [
          "Para la correcta ejecución de los paquetes funcionales y el mantenimiento del Core del sistema, EL TITULAR podrá recabar datos de identificación, contacto, datos fiscales, así como información técnica relativa a direcciones IP, protocolos de navegación.",
          "Las finalidades primarias del tratamiento incluyen la provisión de la infraestructura tecnológica, la validación dinámica de permisos, la ejecución de la lógica de negocio configurada por el Tenant, la gestión de actualizaciones de seguridad, el soporte técnico especializado y la prevención de vulnerabilidades en el entorno multi-tenant.",
          "De manera secundaria, la información podrá ser utilizada bajo procesos de disociación para fines estadísticos de optimización de algoritmos y mejora del contrato de navegación, garantizando siempre que los datos de negocio de un Tenant permanezcan en un estado de aislamiento lógico absoluto respecto de otras instancias presentes en el sistema.",
        ],
      },
      {
        heading: "TERCERA. Transferencias de Información y Proveedores de Infraestructura",
        paragraphs: [
          "El Suscriptor y los usuarios finales aceptan que, por la naturaleza técnica del modelo de Software as a Service, EL TITULAR podrá realizar transferencias de datos a terceros proveedores de servicios de infraestructura en la nube, procesamiento de servidores, almacenamiento masivo y servicios de ciberseguridad, nacionales o extranjeros, cuya intervención es estrictamente necesaria para la prestación del servicio.",
          "Estas transferencias no requieren del consentimiento expreso del titular de los datos en virtud de encontrarse en los supuestos de excepción previstos por la normativa vigente, al ser indispensables para dar cumplimiento a la relación jurídica derivada del licenciamiento.",
          "ETER se compromete a que dichos terceros mantengan estándares de seguridad equivalentes a los implementados en el Core del sistema, limitando el acceso a la información estrictamente a lo necesario para la operatividad técnica de la plataforma.",
        ],
      },
      {
        heading: "CUARTA. Mecanismos para el Ejercicio de Derechos ARCO y Revocación",
        paragraphs: [
          "Los titulares de los datos personales podrán ejercer sus derechos de Acceso, Rectificación, Cancelación u Oposición (Derechos ARCO), así como la revocación de su consentimiento, mediante el envío de una solicitud formal al departamento de seguridad de la información de ETER a través de los canales de soporte establecidos.",
          "No obstante, en aquellos casos donde ETER actúe como Encargado del tratamiento, cualquier solicitud de derechos ARCO recibida de un usuario final será canalizada directamente al Tenant correspondiente para su atención, en su calidad de Responsable de dicha información.",
          "El ejercicio de estos derechos estará sujeto a las limitaciones técnicas propias de la arquitectura del software y a las obligaciones legales de conservación de registros para fines de auditoría y cumplimiento normativo que imperen sobre ETER o el Tenant.",
        ],
      },
      {
        heading: "QUINTA. Seguridad de la Instancia y Medidas de Control",
        paragraphs: [
          "EL TITULAR ha implementado medidas de seguridad administrativas, técnicas y físicas, tales como encriptación de datos en tránsito y en reposo, protocolos de aislamiento de bases de datos y sistemas de detección de intrusiones, para proteger la integridad de la información.",
          "Sin embargo, se reitera que la seguridad del acceso inicial a la instancia es responsabilidad compartida, siendo el Tenant el único responsable de la gestión de roles, la fortaleza de las credenciales de sus usuarios y la configuración de los niveles de permisos dinámicos dentro de su panel administrativo.",
          "ETER no será responsable por brechas de seguridad derivadas de la negligencia, uso compartido de cuentas o falta de protocolos de seguridad interna por parte del personal del Tenant.",
        ],
      },
      {
        heading: "SEXTA. Modificaciones y Jurisdicción Competente",
        paragraphs: [
          "El presente Aviso de Privacidad podrá ser modificado unilateralmente por EL TITULAR en cualquier momento para adaptarse a nuevas disposiciones legales, mejoras tecnológicas o cambios en la arquitectura modular de ETER. Dichas actualizaciones serán notificadas a través de la interfaz de la plataforma o mediante los medios de contacto registrados por el Tenant.",
          "Para cualquier controversia relacionada con el tratamiento de datos o la interpretación de este documento, las partes se someten a la competencia de las leyes federales de los Estados Unidos Mexicanos y a los tribunales de la ciudad de Victoria de Durango, Durango, renunciando expresamente a cualquier otro fuero que por razón de su domicilio presente o futuro pudiere corresponderles.",
          `Contacto de privacidad: Para solicitudes ARCO o consultas sobre este aviso, escriba a ${EMAIL}`,
        ],
      },
    ],
  },

  "aviso-legal": {
    slug: "aviso-legal",
    kicker: "Aviso Legal",
    title: "Declaración de Titularidad y Descargo de Responsabilidad del Portal ETER",
    subtitle: "",
    updated: "Abril 2026",
    sections: [
      {
        heading: "PRIMERA. Datos Identificativos y Naturaleza del Portal Digital",
        paragraphs: [
          'En estricto apego a las normativas de comercio electrónico y transparencia digital, se hace de conocimiento público que el entorno web, subdominios, interfaces públicas y la arquitectura de la plataforma de Software as a Service (SaaS) comercialmente conocida como "ETER", son de la titularidad exclusiva de su creador y desarrollador legítimo, en adelante "EL TITULAR".',
          "El acceso, navegación y uso del portal web público atribuye la condición de usuario visitante, implicando la aceptación plena, incondicional y sin reservas de todas y cada una de las disposiciones incluidas en este Aviso Legal desde el momento mismo en que se accede al sitio.",
          "La información contenida en las páginas públicas de ETER tiene una finalidad estrictamente informativa, corporativa y de exhibición comercial de los paquetes funcionales modulares, reservándose EL TITULAR el derecho inalienable de efectuar, en cualquier momento y sin necesidad de previo aviso, modificaciones, supresiones o actualizaciones en la presentación, configuración, especificaciones técnicas y contenidos del portal.",
        ],
      },
      {
        heading: "SEGUNDA. Protección Absoluta de Propiedad Intelectual e Industrial",
        paragraphs: [
          "Todos los elementos constitutivos del portal ETER y su ecosistema digital, incluyendo de manera enunciativa mas no limitativa, el diseño gráfico, interfaces de usuario (UI), experiencia de usuario (UX), logotipos, isotipos, nombres comerciales, marcas, tipografías, textos, esquemas comerciales, diagramas de flujo, así como la estructura, selección, ordenación y presentación de sus contenidos, constituyen bienes intangibles protegidos por las leyes de propiedad intelectual e industrial nacionales e internacionales, cuya titularidad y derechos de explotación patrimonial corresponden exclusivamente a EL TITULAR.",
          "Queda terminantemente prohibida la reproducción, distribución, comunicación pública, transformación, extracción, o cualquier otra modalidad de explotación, total o parcial, de los contenidos del portal, en cualquier soporte y por cualquier medio técnico, sin la autorización previa, expresa y por escrito de EL TITULAR.",
          "El acceso al portal web no otorga al visitante ni al Suscriptor derecho, licencia o expectativa de derecho alguna sobre las marcas o el contenido albergado.",
        ],
      },
      {
        heading: "TERCERA. Descargo de Responsabilidad y Exclusión de Garantías (Disclaimer)",
        paragraphs: [
          'La información pública, descripciones de módulos, proyecciones comerciales y ejemplos de uso (tales como simulaciones de carteras de crédito, puntos de venta o administración operativa) publicados en el portal de ETER se proporcionan bajo la premisa "tal cual" (as is), sin garantías de ningún tipo, expresas o implícitas.',
          "EL TITULAR declara de manera categórica que ETER es una empresa de desarrollo tecnológico e infraestructura de software, y bajo ninguna circunstancia se ostenta como institución financiera, despacho contable, entidad de crédito o consultoría jurídica. Por consiguiente, ninguna información contenida en el sitio web deberá interpretarse como asesoramiento legal, fiscal, contable o financiero.",
          "EL TITULAR no se hace responsable por las decisiones estratégicas, comerciales o de negocio que el visitante o Suscriptor tome basándose en la información pública del sitio, eximiéndose a ETER de cualquier tipo de responsabilidad por daños directos, indirectos, incidentales, consecuenciales, lucro cesante o pérdida de datos derivados de la interpretación, uso o imposibilidad de uso del portal web o de los servicios en él ofertados.",
        ],
      },
      {
        heading: "CUARTA. Política de Enlaces Externos y Servicios de Terceros",
        paragraphs: [
          "El portal web de ETER podrá contener enlaces (links), hipervínculos o integraciones (APIs) que dirijan a sitios web, plataformas de pago o infraestructuras gestionadas por terceros ajenos a EL TITULAR. Dichos enlaces se proporcionan de manera exclusiva para la conveniencia del usuario visitante o Suscriptor.",
          "EL TITULAR no ejerce ningún tipo de control preventivo ni correctivo sobre dichos sitios, sus contenidos, políticas de privacidad o medidas de seguridad, por lo que no asume responsabilidad subsidiaria, solidaria ni directa por los daños o perjuicios que pudieran derivarse del acceso, uso o confiabilidad de la información, servicios o productos ofertados en dichos portales de terceros, asumiendo el usuario el riesgo íntegro al abandonar el entorno controlado de ETER.",
        ],
      },
      {
        heading: "QUINTA. Competencia Territorial y Legislación Aplicable",
        paragraphs: [
          "Para la resolución de todas las controversias, litigios o cuestiones relacionadas con el uso del presente sitio web público, su contenido, o las actividades informativas en él desarrolladas, las partes se someten expresamente a la legislación aplicable en los Estados Unidos Mexicanos, siendo competentes para el conocimiento de dichos conflictos los juzgados y tribunales con sede en la ciudad de Victoria de Durango, Estado de Durango, renunciando expresamente el visitante, usuario o Suscriptor a cualquier otro fuero que por razones de su domicilio geográfico, presente o futuro, o por cualquier otra causa jurídica, pudiera corresponderle.",
          `Contacto legal: Para consultas sobre este aviso legal, escriba a ${EMAIL}`,
        ],
      },
    ],
  },

  cookies: {
    slug: "cookies",
    kicker: "Política Integral de Cookies",
    title:
      "Mecanismos de Rastreo Tecnológico y Almacenamiento Local de la Plataforma ETER",
    subtitle: "",
    updated: "Abril 2026",
    sections: [
      {
        heading: "PRIMERA. Definición, Naturaleza y Despliegue de Mecanismos de Rastreo",
        paragraphs: [
          'En estricto cumplimiento con las disposiciones aplicables en materia de comercio electrónico, protección de datos y telecomunicaciones, se notifica a todo visitante, usuario o Suscriptor (en adelante, de manera conjunta, el "Usuario") que el ecosistema web, las interfaces públicas y la arquitectura SaaS multi-tenant de la plataforma ETER, de titularidad exclusiva de su creador legítimo ("EL TITULAR"), emplean cookies, web beacons, píxeles de seguimiento, tokens de sesión, almacenamiento local (Local Storage/Session Storage) y tecnologías homólogas de rastreo automatizado.',
          'Para la correcta interpretación de este instrumento, se entenderá por "cookie" a los archivos de datos cifrados o texto plano que se descargan, instalan y almacenan en el directorio del navegador web del dispositivo (computadora, terminal móvil o tableta) empleado por el Usuario al acceder, navegar o interactuar con los dominios y subdominios de ETER, los cuales permiten el intercambio de información de estado entre el sitio web y el cliente del Usuario para viabilizar la operatividad del sistema.',
        ],
      },
      {
        heading: "SEGUNDA. Tipología, Finalidades de Implementación y Clasificación Técnica",
        paragraphs: [
          "La plataforma ETER despliega de manera simultánea e indivisible diversas categorías de mecanismos de rastreo que resultan técnica y operativamente imprescindibles.",
          'En primer término, se instalan "Cookies Estrictamente Necesarias o Técnicas", las cuales son ineludibles para la navegación fluida, la validación del contrato de navegación versionado, la distribución del tráfico en los servidores de infraestructura, la prevención de fraudes y la gestión del Core de autenticación (identificación de inicio de sesión y validación de permisos dinámicos del Tenant).',
          'En segundo término, se despliegan "Cookies Analíticas y de Rendimiento", sean estas propias o de terceros (proveedores de métricas o infraestructura en la nube), cuya finalidad es la cuantificación del impacto de los paquetes funcionales, la medición de latencia, el análisis del comportamiento de navegación mediante datos disociados y la optimización continua de la interfaz gráfica (UI/UX).',
          "El Usuario reconoce que la habilitación de los paquetes modulares del SaaS depende directamente de la persistencia de estos archivos técnicos durante la sesión.",
        ],
      },
      {
        heading:
          "TERCERA. Aceptación Tácita, Restricciones de Operatividad y Exención de Responsabilidad",
        paragraphs: [
          "El acceso voluntario, la navegación continuada, el desplazamiento por las páginas (scrolling), o el inicio de sesión dentro de la instancia asignada al Tenant en los portales de ETER, constituye una manifestación de voluntad inequívoca y representa el consentimiento expreso y la aceptación plena del Usuario para la descarga, instalación y ejecución de todas las tecnologías de rastreo descritas en la presente política.",
          "EL TITULAR declara de manera categórica que el Usuario posee en todo momento la libertad técnica y el control absoluto para restringir, bloquear o eliminar dichos mecanismos a través de los ajustes de configuración, seguridad y privacidad de su propio navegador web.",
          "No obstante, el Usuario acepta y asume incondicionalmente que la deshabilitación, bloqueo o eliminación de las cookies técnicas o de sesión degradará drásticamente la funcionalidad del sistema, inhabilitará el acceso a la instancia multi-tenant, impedirá la ejecución de operaciones comerciales o financieras dentro del SaaS y producirá errores de validación, eximiendo el Usuario a ETER y a EL TITULAR de cualquier responsabilidad civil, mercantil o administrativa, directa o indirecta, derivada de la pérdida de servicio, lucro cesante o imposibilidad operativa originada por la alteración voluntaria de dichos archivos temporales en el dispositivo del cliente.",
        ],
      },
      {
        heading: "CUARTA. Vigencia Tecnológica y Jurisdicción Aplicable",
        paragraphs: [
          'La persistencia de las cookies en el dispositivo del Usuario dependerá de su naturaleza técnica, existiendo "Cookies de Sesión" que se destruyen automáticamente al cerrar el navegador, y "Cookies Persistentes" que permanecen en el terminal por periodos de tiempo predefinidos en su código de origen para facilitar futuros inicios de sesión.',
          "La presente política podrá ser modificada de manera unilateral por EL TITULAR sin previo aviso, entrando en vigor las actualizaciones de manera inmediata tras su publicación en el portal.",
          "Para la resolución de cualquier controversia emanada de la implementación de estos mecanismos de rastreo, las partes se someten irrevocablemente a la jurisdicción de las leyes federales de los Estados Unidos Mexicanos y a los tribunales competentes en la ciudad de Victoria de Durango, Durango, renunciando expresamente a cualquier otro fuero concurrente.",
          `Contacto: Para consultas sobre esta política de cookies, escriba a ${EMAIL}`,
        ],
      },
    ],
  },
};
