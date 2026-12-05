// Contenido del portafolio (fuente: Plantilla_datos_portafolio.xlsx).
// Los textos entre corchetes son marcadores para editar después.
import huella from "@/assets/proyectos/huella.jpg";
import portafolio from "@/assets/proyectos/portafolio.jpg";
import tienda from "@/assets/proyectos/tienda.jpg";
import biblioteca from "@/assets/proyectos/biblioteca.jpg";
import axolote from "@/assets/proyectos/axolote.jpg";
import google from "@/assets/proyectos/google.jpg";
import perfil from "@/assets/perfil-sin-fondo.webp";
import cv from "@/assets/CV-Esmeralda-Arrieta.pdf";

export const profile = {
  name: "Esmeralda Imelda Arrieta Gonzalez",
  initials: "ES",
  title: "Ingeniera en Sistemas Computacionales",
  intro:
    "Soy ingeniera en Sistemas Computacionales apasionada por crear soluciones digitales que combinan diseño y funcionalidad. Me gusta desarrollar páginas web y aplicaciones móviles, así como diseñar y gestionar bases de datos.",
  // Retrato profesional subido por ti.
  photo: perfil,
  primaryCta: "Ver mis proyectos",
  secondaryCta: "Contactarme",
  cvUrl: cv,
};

export const education = [
  {
    type: "Carrera",
    name: "Ingeniería en Sistemas Computacionales",
    institution: "Tecnológico de Estudios Superiores de Chimalhuacán",
    period: "2020 - 2026",
    description:
      "Cursos destacados: Análisis de Datos, Bases de Datos, Desarrollo Web. Tesina: desarrollé, en equipo de dos personas, AMEKU, una aplicación móvil educativa para la materia de Arquitectura de Computadoras, con Android Studio y diseño de interfaz en Figma.",
  },
  { type: "Curso", name: "Master in Frontend Assisted with AI", institution: "DEV.F", period: "2025", description: "Programa intensivo sobre desarrollo web (frontend y backend) y cómo usar la IA." },
  { type: "Curso", name: "Introducción a la Ciencia de Datos", institution: "Tecnolochicas", period: "2026", description: "Curso introductorio a la ciencia de datos." },
  { type: "Curso", name: "Frontend By Tecnolochicas Pro", institution: "Tecnolochicas", period: "2023", description: "Curso de frontend de desarrollo web." },
  { type: "Curso", name: "Database Design, Oracle Academy", institution: "Oracle Academy", period: "2023", description: "Curso introductorio a las bases de datos." },
];

export const experience = [
  {
    role: "Instructora",
    org: "Tecnolochicas / Tecnolochicas Pro",
    period: "Octubre 2025 - Actualidad",
    items: [
      "Impartí cursos virtuales de tecnología a más de 300 estudiantes: 227 de secundaria y preparatoria (videojuegos, chatbots, programación y electrónica) y cerca de 100 universitarias en Introducción a la Ciencia de Datos.",
      "Enseñé a analizar y organizar datos con Excel y a crear aplicaciones con MIT App Inventor en el curso de Ciencia de Datos.",
      "Diseñé y adapté contenido didáctico para modalidad virtual y resolví las dudas técnicas de las estudiantes durante las sesiones.",
    ],
  },
  {
    role: "Residencias Profesionales",
    org: "Tecnológico de Estudios Superiores de Chicoloapan (TESCH)",
    period: "Septiembre 2024 - Febrero 2025",
    items: [
      "Desarrollé, en equipo de dos personas, SAVVY, una herramienta de apoyo para la enseñanza de refrigeración y aire acondicionado en Ingeniería en Energías Renovables.",
      "Planifiqué las etapas y di seguimiento al proyecto hasta su entrega; diseñé en Figma y desarrollé en Android Studio una aplicación interactiva con contenido didáctico y visual.",
      "Evalué la plataforma de forma continua mediante pruebas y la entregué al asesor y a la docente de la materia para su revisión.",
    ],
  },
  {
    role: "Instructora, Servicio Social Comunitario",
    org: "Coordinación de Atención al Adulto Mayor (CAAM)",
    period: "Mayo 2024 - Octubre 2024",
    items: [
      "Trabajé en equipo para capacitar a 180 adultos mayores en el uso de aplicaciones móviles, la configuración del celular y la banca digital.",
      "Enseñé uso del celular, internet y aplicaciones básicas; diseñé materiales didácticos adaptados a sus necesidades y brindé asistencia personalizada.",
      "Analicé el aprendizaje de los participantes y concluí que requieren explicaciones repetidas para retener la información.",
    ],
  },
  {
    role: "Prestadora de Servicio Social, Ing. en Sistemas Computacionales",
    org: "Tecnológico de Estudios Superiores de Chimalhuacán (TESCHI)",
    period: "Febrero 2024 - Agosto 2024",
    items: [
      "Elaboré actas de examen profesional, constancias y protestas para más de 100 estudiantes titulados, asegurando la exactitud de los datos en cada documento oficial.",
      "Gestioné la disponibilidad de los profesores para apoyar la programación de exámenes profesionales; organicé y archivé expedientes académicos.",
      "Atendí consultas y trámites administrativos de estudiantes y coordiné citas y eventos de la vida estudiantil.",
    ],
  },
];

// Logotipos del carrusel: solo las tecnologías y herramientas del Excel.
export const technologies = [
  { key: "html", name: "HTML" },
  { key: "css", name: "CSS" },
  { key: "js", name: "JavaScript" },
  { key: "bootstrap", name: "Bootstrap" },
  { key: "ai", name: "Desarrollo asistido por IA" },
  { key: "android", name: "Android Studio" },
  { key: "mysql", name: "SQL (MySQL Workbench)" },
  { key: "mongodb", name: "MongoDB" },
  { key: "python", name: "Python" },
  { key: "powerbi", name: "Power BI" },
  { key: "excel", name: "Excel" },
  { key: "git", name: "Git y GitHub" },
] as const;

export type TechKey = (typeof technologies)[number]["key"];

export const interests = [
  { title: "Desarrollo web", text: "Interactividad y diseño responsivo con HTML, CSS, JavaScript y Bootstrap." },
  { title: "Apps móviles", text: "Desarrollo de aplicaciones móviles con Android Studio." },
  { title: "Bases de datos", text: "Diseño y gestión de bases de datos relacionales y no relacionales." },
  { title: "Análisis de datos", text: "Preparación y análisis de información para la toma de decisiones con Python, Excel y Power BI." },
];

export const skills = [
  "Análisis y organización de datos",
  "Metodologías ágiles",
  "Trabajo en equipo y liderazgo",
  "Comunicación asertiva",
  "Pensamiento analítico y crítico",
  "Resolución de problemas",
  "Adaptabilidad al cambio",
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "Huella digital",
    description: "Página web educativa que busca concientizar sobre qué es la huella digital, cómo se genera y cómo proteger la información personal en internet.",
    tech: ["HTML", "JavaScript", "CSS"],
    image: huella,
    github: "https://github.com/EsmeGonzalez1758/Digital-Fingerprint.git",
    demo: "https://esmegonzalez1758.github.io/Digital-Fingerprint/",
  },
  {
    name: "Portafolio profesional (2023)",
    description: "Sitio web personal donde presento mis proyectos, habilidades y formación, con un diseño responsivo y una navegación clara.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image: portafolio,
    github: "https://github.com/EsmeGonzalez1758/PortafolioTCPRO-Proyecto_Final.git",
    demo: "http://esmegonzalez1758.github.io/PortafolioTCPRO-Proyecto_Final/",
  },
  {
    name: "MercArt, plataforma de e-commerce",
    description: "Tienda en línea SPA creada con React en un equipo de 10 personas de DEV.F, con autenticación, catálogo de productos y formularios validados.",
    tech: ["React 18", "React Router DOM", "React Hook Form", "Zod", "Lucide React", "React Icons", "CSS3"],
    image: tienda,
    github: "https://github.com/WebDesignC/DevShop_Frontend.git",
    demo: "https://dev-shop-frontend-ten.vercel.app/",
  },
  {
    name: "Seguimiento de Libros",
    description: "Aplicación web interactiva para iniciar sesión y escribir comentarios sobre libros, con fecha y hora, trabajando la manipulación dinámica del DOM.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: biblioteca,
    github: "https://github.com/EsmeGonzalez1758/ProyectoFinalModulo03.git",
    demo: "https://esmegonzalez1758.github.io/ProyectoFinalModulo03/",
  },
  {
    name: "Axolotls",
    description: "Sitio web educativo inspirado en el ajolote que promueve la conciencia sobre la importancia de conservar su hábitat natural.",
    tech: ["HTML", "CSS"],
    image: axolote,
    github: "https://github.com/EsmeGonzalez1758/Axolotes.git",
    demo: "https://axoloteslindos.netlify.app/",
  },
  {
    name: "Google Clone",
    description: "Réplica de la página de inicio de Google con fines educativos para practicar maquetación y diseño de interfaces. Proyecto del programa Tecnolochicas.",
    tech: ["HTML", "CSS"],
    image: google,
    github: "https://github.com/EsmeGonzalez1758/Clon-de-Google.git",
    demo: "https://googlefine.netlify.app/",
  },
];

// Enlaces vacíos o con marcador se ocultan en el pie de página.
export const contact = {
  email: "esmetesch@gmail.com",
  linkedin: "https://www.linkedin.com/in/esmeraldai-arrieta-g",
  github: "https://github.com/EsmeGonzalez1758",
  location: "Chimalhuacán, Estado de México",
  availability:
    "Disponible para incorporarme como analista de datos o desarrolladora web. Abierta a oportunidades de tiempo completo, con disposición para trabajar de forma presencial, remota o híbrida.",
};

// Bundled files referenced from saved content as "asset:<key>".
export const assetMap: Record<string, string> = { perfil, cv, huella, portafolio, tienda, biblioteca, axolote, google };

export const isFilled = (v?: string) => !!v && !/^\[.*\]$/.test(v.trim());

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "Acerca de mí" },
  { id: "portfolio", label: "Portafolio" },
  { id: "contact", label: "Contacto" },
];
