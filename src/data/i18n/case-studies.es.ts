// Spanish content for src/data/case-studies.ts. Keyed by project slug; each
// entry is a complete CaseStudyContent. Missing slugs fall back to English.
import type { CaseStudyContent } from "../case-studies";

export const caseStudiesEs: Record<string, CaseStudyContent> = {
  "romania-ukrainian-interop": {
    title: "Servicios interoperables para personas refugiadas",
    eyebrow: "Servicios digitales inclusivos e interoperables",
    practices: ["Integración de servicios", "e-Servicios ciudadanos"],
    lede:
      "Cómo Rumanía reunió la protección social, la educación y el empleo para las personas refugiadas de Ucrania en una única plataforma multilingüe: un programa financiado por el Banco Mundial y un modelo que la UE ha citado desde entonces.",
    summary:
      "Protección social, educación y empleo para las personas refugiadas de Ucrania, reunidos en una sola plataforma multilingüe. Una cuenta, reutilizada entre instituciones.",
    metaDescription:
      "Cómo Rumanía reunió protección social, educación y empleo para los refugiados de Ucrania en una plataforma multilingüe e interoperable, financiada por el Banco Mundial.",
    metrics: [
      { value: "3", label: "Ámbitos de servicio, un solo recorrido" },
      { value: "1", label: "Cuenta, reutilizada entre instituciones" },
      { value: "3", label: "Idiomas · UA RO EN, traducción con IA" },
      { value: "UE", label: "Citado como referencia de respuesta a crisis" },
    ],
    problem: {
      heading: "El problema",
      paragraphs: [
        "Cientos de miles de personas llegadas desde Ucrania se encontraron con un panorama de servicios pensado para otros. Las prestaciones económicas, la escolarización y la inserción laboral dependían de instituciones distintas, cada una con su propio proceso, formularios y sistema informático, y ninguno diseñado para el uso multilingüe ni para una gestión de casos conjunta.",
        "Los formularios solo estaban en rumano y las instituciones improvisaban con traductores voluntarios. Existían políticas generosas, pero las personas para las que se escribieron no podían acceder a ellas.",
      ],
    },
    solution: {
      heading: "Cómo lo resolvimos",
      intro:
        "Empezamos por los procesos, no por el software. Los recorridos de los tres ámbitos se mapearon con el personal de primera línea y se reconstruyeron en torno a una regla: la identidad y los datos básicos se recogen una sola vez y después se reutilizan de forma segura en todas las instituciones.",
      figCaption: "El flujo del servicio",
      figFrom: "Acceso fragmentado",
      figTo: "Una puerta de entrada inclusiva",
      steps: [
        { title: "Mapear", text: "Los tres ámbitos recorridos de principio a fin con las instituciones que los gestionan." },
        { title: "Rediseñar", text: "El recorrido reconstruido desde el lado de la persona refugiada, sin duplicidades ni pasos inútiles." },
        { title: "Registro único", text: "Identidad y datos básicos recogidos una sola vez y reutilizados de forma segura." },
        { title: "Una puerta de entrada", text: "Prestaciones, plazas escolares y empleo desde una sola cuenta y cualquier dispositivo." },
        { title: "Caso resuelto", text: "Derivado a la institución adecuada y seguido hasta la entrega." },
      ],
      beneathLabel: "Presente en cada paso",
      layers: [
        {
          title: "Capa de traducción con IA",
          text: "Formularios, notificaciones y mensajes en UA, RO o EN, sin intérprete de por medio.",
          icon: "translation",
        },
        {
          title: "Expediente compartido entre instituciones",
          text: "Un solo expediente entre instituciones. Las ONG y el personal de primera línea pueden actuar en nombre de la persona.",
          icon: "case-rails",
        },
      ],
    },
    results: {
      heading: "El resultado",
      outcomes: [
        { title: "Un punto de entrada, en servicio", text: "Tres áreas de servicio accesibles desde una sola cuenta multilingüe." },
        { title: "La traducción como infraestructura", text: "El idioma lo resuelve la plataforma, no intérpretes improvisados." },
        { title: "Reconocido a nivel europeo", text: "Una respuesta inclusiva que reforzó los sistemas nacionales en lugar de sortearlos." },
      ],
    },
    impact: {
      heading: "El impacto: una solución sostenible para una crisis que continúa",
      items: [
        { title: "Menos carga administrativa", figure: "burden" },
        { title: "Acceso más rápido a los derechos", figure: "speed" },
        { title: "Instituciones que trabajan como una sola", figure: "institutions" },
      ],
    },
    apply: {
      heading: "Dónde más se aplica el modelo",
      body:
        "La crisis puso de manifiesto la fragmentación. No la creó. Cualquier hecho vital que atraviese varias instituciones choca con el mismo muro. El modelo de puerta de entrada se mantiene y solo cambian los servicios que hay detrás.",
      figCaption: "El modelo de puerta de entrada",
      pattern: {
        users: "Ciudadanía · Personas refugiadas · Gestores de ONG",
        core: "Una cuenta + capa de traducción con IA",
        services: ["Prestaciones", "Escuelas", "Empleo"],
      },
      uses: [
        { title: "Desplazamiento y migración", text: "Capacidad permanente, lista antes de la próxima ola de llegadas.", icon: "migration" },
        { title: "Protección social en general", text: "Un expediente por hogar, no por institución.", icon: "social-protection" },
        { title: "Servicios públicos multilingües", text: "Lenguas minoritarias y de la diáspora atendidas por defecto.", icon: "multilingual" },
      ],
    },
    cta: {
      heading: "Hablemos.",
      body:
        "Para cualquier servicio que cruce fronteras entre organismos e idiomas, Arxia lo ha construido de principio a fin: rediseño de procesos, plataforma y despliegue en condiciones de crisis.",
    },
    videoTitle: "Servicios interoperables para personas refugiadas: el caso en 80 segundos",
    videoDescription:
      "Un vídeo breve sobre cómo Rumanía reconstruyó los recorridos de las personas refugiadas en protección social, educación y empleo en torno a una sola cuenta y una capa de traducción con IA.",
  },
  "icglr-regional-data-sharing": {
    title: "Un estándar de datos para la región de los Grandes Lagos",
    eyebrow: "Interoperabilidad regional de datos",
    practices: ["Estándares de datos", "Interoperabilidad"],
    lede:
      "Cómo los doce Estados miembros de la CIRGL llegaron a compartir una arquitectura de datos auditable para los minerales, desde la mina hasta la exportación: un programa financiado por la Unión Europea y contratado a través de IMPACT, en el que Arxia lideró el trabajo técnico.",
    summary:
      "Doce países, un mismo lenguaje de datos para los minerales. Un estándar común que permite rastrear un envío desde la mina hasta el certificado, adoptado por todos los Estados miembros de la CIRGL.",
    metaDescription:
      "Cómo los 12 Estados miembros de la CIRGL adoptaron un estándar de datos auditable para minerales, de la mina a la exportación, con Arxia como líder técnico.",
    metrics: [
      { value: "12", label: "Estados miembros, un estándar" },
      { value: "1", label: "Modelo de datos, de la mina a la exportación" },
      { value: "2", label: "Años como líder técnico" },
      { value: "EN · FR", label: "Estándar y formación bilingües" },
    ],
    problem: {
      heading: "El problema",
      paragraphs: [
        "Cada uno de los doce Estados miembros de la CIRGL registraba los datos de minerales a su manera, con definiciones distintas de una mina, una licencia y un envío. La cadena de custodia no podía reconstruirse al cruzar una frontera, y los certificados de exportación se basaban en cifras que ningún tercero podía verificar.",
        "Los informes regionales obligaban a conciliar hojas de cálculo que nunca se diseñaron para encajar. Sin un modelo común, ningún esfuerzo nacional producía una trazabilidad que la región pudiera respaldar.",
      ],
    },
    solution: {
      heading: "Cómo lo resolvimos",
      intro:
        "Empezamos por el estándar de datos, no por el software. Cada entidad del ciclo de vida minero se especificó formalmente, con sus atributos, tipos, reglas de validación y comportamiento a lo largo del ciclo, y después se incorporó a una plataforma que sigue el estándar en lugar de codificarlo a mano.",
      figCaption: "Del estándar al despliegue",
      figFrom: "Doce definiciones",
      figTo: "Un estándar",
      steps: [
        { title: "Gobernar", text: "Una política de intercambio de datos para la base de datos regional, con las funciones de la Secretaría y de cada autoridad nacional." },
        { title: "Modelar", text: "Un modelo semántico para toda la cadena de custodia: minas, licencias, lotes, actores y exportación." },
        { title: "Publicar", text: "Esquemas legibles por máquina, una especificación OpenAPI y un contexto JSON-LD, en inglés y francés." },
        { title: "Conectar", text: "Una capa de interoperabilidad que une las bases de datos nacionales con una plataforma regional de informes mediante API." },
        { title: "Adoptar", text: "Validado con los Estados miembros, adoptado en Brazzaville en abril de 2026, con un manual de localización para cada país." },
      ],
      beneathLabel: "Presente en cada paso",
      layers: [
        {
          title: "Diseño guiado por el estándar",
          text: "La aplicación lee su modelo de datos de los esquemas publicados y cambia con el estándar, sin reprogramación manual.",
          icon: "standard",
        },
        {
          title: "Registros auditables",
          text: "Registros inmutables y versionados, registros de auditoría de solo anexado y un historial de cambios a prueba de manipulaciones.",
          icon: "audit",
        },
      ],
    },
    results: {
      heading: "El resultado",
      outcomes: [
        { title: "Un estándar, adoptado", text: "La referencia común de la región para los datos de minerales, adoptada por los doce Estados miembros." },
        { title: "Una solución lista para desplegar", text: "Una base de datos nacional de referencia con captura móvil que funciona sin conexión, desplegable país por país." },
        { title: "Rutas de migración documentadas", text: "Burundi y Zambia evaluados, con rutas secuenciadas para dejar sus sistemas heredados." },
      ],
    },
    impact: {
      heading: "El impacto: minerales trazables en toda una región",
      items: [
        { title: "Transformación digital acelerada", figure: "speed" },
        { title: "Trazabilidad de minerales, de la mina a la exportación", figure: "traceability" },
        { title: "Más herramientas contra la minería ilegal", figure: "verification" },
      ],
    },
    apply: {
      heading: "Dónde más se aplica la arquitectura",
      body:
        "Los datos nacionales fragmentados no son solo un problema minero. Los informes climáticos, la trazabilidad agrícola, el comercio y la salud pública chocan con el mismo muro, y la misma capa neutral lo resuelve. El estándar cambia. La arquitectura no.",
      figCaption: "La capa neutral",
      pattern: {
        users: "Organismo regional · Reguladores · Financiadores",
        core: "Estándar común + validación de conformidad",
        services: ["País", "País", "Actor privado"],
      },
      uses: [
        { title: "Clima y medio ambiente", text: "Datos MRV que superan la verificación.", icon: "climate" },
        { title: "Agricultura y sistemas alimentarios", text: "Origen trazable entre fronteras.", icon: "agriculture" },
        { title: "Comercio y aduanas", text: "Un registro, aceptado en cada frontera.", icon: "trade" },
        { title: "Salud pública y estadística", text: "Indicadores comparables, reportados una sola vez.", icon: "health" },
      ],
    },
    cta: {
      heading: "Hablemos.",
      body:
        "Para cualquier región que construya infraestructura de datos compartida, Arxia la ha llevado a cabo de principio a fin: el estándar, la plataforma y el despliegue en cada país.",
    },
    videoTitle: "One Chain: el caso de la CIRGL en 90 segundos",
    videoDescription:
      "Un vídeo breve sobre cómo doce países de los Grandes Lagos sustituyeron doce formas de registrar los minerales por un único estándar de datos compartido y verificable.",
  },
};
