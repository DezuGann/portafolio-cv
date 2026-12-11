import type { CVData } from "@/types/cv";

export const initialCVData: CVData = {
  profile: {
    fullName: "Josue Albornoz",
    headline: "IT Analyst & Full Stack Developer | AI Automation",
    summary:
      "Soy un Ingeniero de Sistemas Computacionales apasionado por la tecnología, el desarrollo de software y la optimización de procesos empresariales. Me especializo en programación full stack y análisis de datos con Power BI. He participado en el desarrollo de soluciones tecnológicas para empresas del sector financiero, industrial y gastronómico, aplicando metodologías ágiles y herramientas modernas para mejorar la eficiencia y la seguridad de los sistemas.",
    location: "Área metropolitana de Lima, Perú",
    email: "josuealbornoz634@gmail.com",
    availability: "Disponible para proyectos y consultoría",
    githubUrl: "https://github.com/DezuGann",
    linkedinUrl: "https://www.linkedin.com/in/josue-albornoz",
  },
  experiences: [
    {
      id: "exp-1",
      role: "Analista de TI",
      company: "Optimice Perú · Jornada completa",
      period: "mar. de 2026 — oct. de 2026 · 8 meses",
      location: "Lima, Perú · Presencial",
      description:
        "Liderazgo técnico en automatización RPA, desarrollo Full Stack, integración de IA Generativa, administración cloud AWS e infraestructura TI corporativa.",
      highlights: [
        "Automatización y Backend: RPA y scripts en Python (Pandas, Playwright) para monitoreo del Buzón SOL (SUNAT), Microsoft Graph API, conciliaciones bancarias y procesamiento SIRE.",
        "Desarrollo Full Stack y APIs: Plataformas web corporativas con Django, JavaScript y Bootstrap, además de arquitectura y consumo de APIs RESTful.",
        "IA y Cloud: Soluciones con IA Generativa y agentes (Google Antigravity, Claude, Ollama, Copilot Agents) y administración AWS (EC2, S3, RDS).",
        "Infraestructura y Scripting: Data Center local (TP-Link Omada, VLANs), Microsoft 365, Entra ID, Exchange, PowerShell (.ps1), Batch y Excel VBA.",
      ],
      technologies: [
        "Python",
        "Django",
        "Playwright",
        "AWS (EC2, S3, RDS)",
        "Microsoft Graph API",
        "PowerShell",
        "IA Generativa",
      ],
    },
    {
      id: "exp-2",
      role: "Encargado de Sistemas",
      company: "Synixtor Perú (Synixtor S.A.C.) · Jornada completa",
      period: "ago. de 2024 — oct. de 2025 · 1 año 3 meses",
      location: "Lima, Perú · En remoto",
      description:
        "Empresa especializada en soluciones para protección pasiva contra fuego. Responsable integral de sistemas, nube, ERP y analítica.",
      highlights: [
        "Administración de servicios en la nube (servidores virtuales), servidor físico y servidor de correos (CPanel).",
        "Implementación de sistema ERP (Odoo), configuración de redes y servidores.",
        "Desarrollo de dashboards en Power BI con análisis de datos predictivos en Python.",
        "Gestión de kardex, indicadores de obra, auditoría y automatización de procesos estándar.",
      ],
      technologies: ["Odoo ERP", "Power BI", "Python", "Cloud / VPS", "CPanel", "Redes"],
    },
    {
      id: "exp-3",
      role: "Asistente de Sistemas",
      company: "La Baguette · Jornada completa",
      period: "ene. de 2024 — abr. de 2024 · 4 meses",
      location: "Lima, Perú · Presencial",
      description:
        "Cadena de café-restaurante con 11 locales comerciales. Soporte operativo, bases de datos e infraestructura.",
      highlights: [
        "Mantenimiento de bases de datos SQL.",
        "Soporte correctivo y preventivo a sistemas POS y ERP en los 11 locales.",
        "Configuración de servidores, redes internas y mantenimiento de equipos electrónicos.",
      ],
      technologies: ["SQL", "Sistemas POS", "ERP", "Redes", "Soporte TI"],
    },
    {
      id: "exp-4",
      role: "Analista TI Junior",
      company: "Software Enterprise Services - SES · Jornada parcial",
      period: "may. de 2022 — ene. de 2023 · 9 meses",
      location: "Lima, Perú · Híbrido",
      description:
        "Empresa dedicada a servicios de Fábrica de Software y Testing.",
      highlights: [
        "Desarrollo de software en Genexus y gestión de bases de datos en BanTotal.",
        "Creación de diagramas de flujo para optimizar procesos internos.",
        "Participación en proyectos de desarrollo de software a medida.",
      ],
      technologies: ["Genexus", "BanTotal", "Bases de Datos", "Software a medida"],
    },
  ],
  projects: [
    {
      id: "proj-1",
      slug: "rpa-sunat-sire-graph",
      title: "Suite RPA SUNAT, SIRE & Conciliación",
      tagline: "Automatización en Python (Playwright + Pandas) integrada con Microsoft Graph API",
      description:
        "Sistema automatizado de extracción y monitoreo del Buzón SOL (SUNAT), procesamiento SIRE y conciliaciones bancarias con ejecución programada.",
      category: "Backend",
      status: "Producción",
      technologies: ["Python", "Playwright", "Pandas", "Microsoft Graph API", "RPA"],
      highlights: [
        "Monitoreo desatendido del Buzón SOL y procesamiento estructurado SIRE.",
        "Integración directa con Microsoft 365 / Graph API para alertas y reportes.",
      ],
      featured: true,
    },
    {
      id: "proj-2",
      slug: "plataformas-corporativas-django-aws",
      title: "Plataformas Web Corporativas & Cloud AWS",
      tagline: "Aplicaciones Full Stack con Django, APIs RESTful y despliegue en AWS",
      description:
        "Diseño y despliegue de sistemas web corporativos con arquitectura RESTful, control de accesos y entornos cloud optimizados en costos.",
      category: "Fullstack",
      status: "Producción",
      technologies: ["Django", "JavaScript", "Bootstrap", "REST API", "AWS EC2/S3/RDS"],
      highlights: [
        "APIs RESTful modulares conectadas a bases de datos relacionales en RDS.",
        "Control de costos y presupuestos sobre instancias EC2 y almacenamiento S3.",
      ],
      featured: true,
    },
    {
      id: "proj-3",
      slug: "portafolio-cv-nextjs",
      title: "Portafolio & CV Interactivo Fullstack",
      tagline: "Identidad profesional en Next.js, TypeScript y PostgreSQL/Supabase",
      description:
        "Entorno web comercial para presentar trayectoria, proyectos y captación de clientes con API REST y esquema relacional.",
      category: "Fullstack",
      status: "En desarrollo activo",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
      highlights: [
        "Arquitectura preparada para PostgreSQL/Supabase con respaldo local.",
        "Reconstrucción interactiva de perfil profesional y formulario de contacto.",
      ],
      repoUrl: "https://github.com/DezuGann/portafolio-cv",
      featured: true,
    },
    {
      id: "proj-4",
      slug: "erp-odoo-powerbi-predictivo",
      title: "Implementación ERP Odoo & Power BI Predictivo",
      tagline: "Digitalización operativa, kardex de obra y modelos predictivos en Python",
      description:
        "Despliegue de Odoo ERP junto a tableros gerenciales en Power BI enriquecidos con análisis predictivo en Python.",
      category: "Cloud",
      status: "Producción",
      technologies: ["Odoo ERP", "Power BI", "Python", "CPanel", "SQL"],
      highlights: [
        "Centralización de kardex e indicadores clave de obra.",
        "Automatización de procesos estándar y analítica predictiva.",
      ],
      featured: false,
    },
  ],
  skillGroups: [
    {
      id: "skill-1",
      category: "Desarrollo Full Stack & IA",
      skills: [
        "Python",
        "Django",
        "Next.js / React",
        "TypeScript / JavaScript",
        "APIs RESTful",
        "Playwright / RPA",
        "IA Generativa & Agentes",
        "Genexus",
      ],
    },
    {
      id: "skill-2",
      category: "Datos, ERP & Automatización",
      skills: [
        "Power BI",
        "Pandas",
        "SQL / Bases de datos",
        "BanTotal",
        "Odoo ERP",
        "PowerShell (.ps1) & Batch",
        "Excel VBA",
        "Red Neuronal Recurrente (RNN)",
      ],
    },
    {
      id: "skill-3",
      category: "Cloud, Infraestructura & Gestión",
      skills: [
        "AWS (EC2, S3, RDS)",
        "Microsoft 365 / Entra ID",
        "Redes / VLANs (TP-Link Omada)",
        "CPanel / Servidores",
        "Scrum / Gestión de proyectos",
        "Auditoría TI",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "Ingeniería de Sistemas Computacionales (Computer Science)",
      institution: "Universidad Privada del Norte",
      period: "mar. de 2019 — jul. de 2024",
      details:
        "Especialización en programación full stack, desarrollo de software, optimización de procesos empresariales y análisis de datos.",
    },
  ],
};
