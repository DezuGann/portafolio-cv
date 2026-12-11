import type { CVData } from "@/types/cv";

export const initialCVData: CVData = {
  profile: {
    fullName: "Luis Albornoz",
    headline: "Desarrollador Fullstack & Arquitecto de Soluciones Web",
    summary:
      "Especializado en diseñar y construir aplicaciones web escalables, rápidas y orientadas a negocio. Combino experiencia en frontend moderno, APIs robustas y bases de datos relacionales para transformar ideas en productos digitales listos para producción.",
    location: "Remoto · LATAM",
    email: "contacto@tudominio.com",
    availability: "Disponible para proyectos y consultoría",
    githubUrl: "https://github.com/DezuGann",
    linkedinUrl: "https://www.linkedin.com/in/josue-albornoz",
    websiteUrl: "https://tudominio.com",
  },
  experiences: [
    {
      id: "exp-1",
      role: "Desarrollador Fullstack Senior",
      company: "Empresa / Cliente Destacado",
      period: "2024 — Actualidad",
      location: "Remoto",
      description:
        "Diseño e implementación de plataformas web end-to-end, liderando la arquitectura frontend, servicios backend y modelado de datos.",
      highlights: [
        "Arquitectura modular con Next.js, TypeScript y APIs REST tipadas.",
        "Optimización de rendimiento y tiempos de carga en aplicaciones críticas.",
        "Integración de bases de datos PostgreSQL y flujos de despliegue continuo.",
      ],
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Node.js"],
    },
    {
      id: "exp-2",
      role: "Desarrollador Web Frontend & Backend",
      company: "Proyectos Independientes / Consultoría",
      period: "2022 — 2024",
      location: "Híbrido",
      description:
        "Desarrollo de aplicaciones a medida para gestión operativa, paneles administrativos y portales comerciales.",
      highlights: [
        "Creación de interfaces responsivas enfocadas en usabilidad y conversión.",
        "Implementación de autenticación, control de roles y APIs seguras.",
        "Automatización de procesos internos y generación de reportes.",
      ],
      technologies: ["React", "Node.js", "Express", "SQL", "Docker"],
    },
  ],
  projects: [
    {
      id: "proj-1",
      slug: "portafolio-cv-fullstack",
      title: "Plataforma CV & Portafolio Comercial",
      tagline: "Identidad digital interactiva con backend PostgreSQL y API REST",
      description:
        "Sistema web diseñado para presentar experiencia profesional, catálogo de proyectos y captación de clientes mediante formulario integrado.",
      category: "Fullstack",
      status: "En desarrollo activo",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
      highlights: [
        "Arquitectura híbrida preparada para PostgreSQL/Supabase con respaldo local.",
        "Filtrado dinámico de proyectos por especialidad técnica.",
        "Endpoint de contacto validado para recibir oportunidades comerciales.",
      ],
      repoUrl: "https://github.com/tu-usuario/portafolio-cv",
      featured: true,
    },
    {
      id: "proj-2",
      slug: "planificador-operativo",
      title: "Planificador Operativo & Gestión",
      tagline: "Panel de control para seguimiento de tareas, recursos y métricas",
      description:
        "Aplicación web orientada a la organización de flujos de trabajo y visualización de indicadores clave en tiempo real.",
      category: "Frontend",
      status: "Producción",
      technologies: ["React", "TypeScript", "Tailwind CSS", "REST API"],
      highlights: [
        "Interfaz de alta densidad informativa con modo oscuro nativo.",
        "Gestión de estados y filtros avanzados sin recargas.",
      ],
      featured: true,
    },
    {
      id: "proj-3",
      slug: "api-servicios-escalable",
      title: "Motor de APIs & Integraciones",
      tagline: "Backend modular con validación estricta y persistencia relacional",
      description:
        "Servicio backend estructurado para centralizar reglas de negocio, autenticación y sincronización con servicios externos.",
      category: "Backend",
      status: "Producción",
      technologies: ["Node.js", "PostgreSQL", "TypeScript", "Docker"],
      highlights: [
        "Consultas parametrizadas seguras y manejo centralizado de errores.",
        "Esquema relacional normalizado con índices de rendimiento.",
      ],
      featured: false,
    },
  ],
  skillGroups: [
    {
      id: "skill-1",
      category: "Frontend & UI",
      skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Diseño Responsivo"],
    },
    {
      id: "skill-2",
      category: "Backend & APIs",
      skills: ["Node.js", "API Routes / REST", "Express", "Validación & Seguridad", "Arquitectura Modular"],
    },
    {
      id: "skill-3",
      category: "Datos & Cloud",
      skills: ["PostgreSQL", "Supabase", "SQL", "Git / GitHub", "Vercel", "Docker"],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "Ingeniería / Formación en Desarrollo de Software",
      institution: "Institución Académica",
      period: "2018 — 2022",
      details: "Enfoque en arquitectura de software, bases de datos y desarrollo web.",
    },
  ],
};
