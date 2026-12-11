"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Gem,
  Plus,
  Search,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";

interface LinkedInPhoneMockupProps {
  linkedinUrl: string;
  onClose: () => void;
}

type SectionTab = "todo" | "experiencia" | "educacion" | "aptitudes";
type SkillFilter = "Todo" | "Conocimiento del sector" | "Herramientas";

interface LinkedInExp {
  id: string;
  logo: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary?: string;
  bullets: string[];
  skillsLine: string;
}

const LINKEDIN_EXPERIENCES: LinkedInExp[] = [
  {
    id: "optimice",
    logo: "/static/linkedin/assets/optimice.jpg",
    role: "Analista de TI",
    company: "Optimice Perú · Jornada completa",
    period: "mar. de 2026 - oct. de 2026 · 8 meses",
    location: "Lima, Perú · Presencial",
    bullets: [
      "Automatización y Desarrollo Backend: RPA y scripts en Python (Pandas, Playwright) para Buzón SOL (SUNAT), Microsoft Graph API, conciliaciones bancarias y SIRE.",
      "Desarrollo Full Stack y APIs: Plataformas web corporativas con Django, JavaScript y Bootstrap; arquitectura y consumo de APIs RESTful.",
      "IA y Cloud: Soluciones con IA Generativa y agentes (Google Antigravity, Claude, Ollama, Copilot Agents) y entornos AWS (EC2, S3, RDS).",
      "Infraestructura TI: Incidencias N2/N3, Data Center local (switches TP-Link Omada, VLANs), Microsoft 365, Entra ID y Exchange.",
      "Scripting y Procesos: Batch, PowerShell (.ps1) y macros en Excel VBA.",
      "Gestión y Negocio: Propuestas técnicas/comerciales y coordinación bajo Scrum.",
    ],
    skillsLine: "Python, Django, AWS, IA Generativa y Scrum",
  },
  {
    id: "synixtor",
    logo: "/static/linkedin/assets/synixtor.jpg",
    role: "Encargado de Sistemas | Synixtor S.A.C.",
    company: "Synixtor Perú · Jornada completa",
    period: "ago. de 2024 - oct. de 2025 · 1 año 3 meses",
    location: "Lima, Perú · En remoto",
    summary: "Empresa especializada en soluciones para protección pasiva contra fuego.",
    bullets: [
      "Administración e implementación de servicios en la nube (servidores virtuales), servidor físico y correos (CPanel).",
      "Implementación de sistema ERP (Odoo), configuración de redes y servidores.",
      "Desarrollo de dashboards en Power BI con análisis de datos predictivos en Python.",
      "Gestión de kardex, indicadores de obra, mantenimiento preventivo/correctivo y automatización de procesos.",
    ],
    skillsLine: "Desarrollo de personal, Auditoría y 4 aptitudes más",
  },
  {
    id: "baguette",
    logo: "/static/linkedin/assets/baguette.jpg",
    role: "Asistente de Sistemas | La Baguette",
    company: "La Baguette · Jornada completa",
    period: "ene. de 2024 - abr. de 2024 · 4 meses",
    location: "Lima, Perú · Presencial",
    summary: "Cadena de café-restaurante con 11 locales comerciales.",
    bullets: [
      "Mantenimiento de bases de datos SQL.",
      "Soporte correctivo y preventivo a sistemas POS y ERP.",
      "Configuración de servidores, redes internas y mantenimiento de equipos electrónicos.",
    ],
    skillsLine: "Bases de datos, Mantenimiento preventivo y 2 aptitudes más",
  },
  {
    id: "ses",
    logo: "/static/linkedin/assets/ses.jpg",
    role: "Analista TI Junior | Software Enterprise Service",
    company: "Software Enterprise Services - SES · Jornada parcial",
    period: "may. de 2022 - ene. de 2023 · 9 meses",
    location: "Lima, Perú · Híbrido",
    summary: "Empresa dedicada a servicios de Fábrica de Software y Testing.",
    bullets: [
      "Desarrollo de software en Genexus y gestión de bases de datos en BanTotal.",
      "Creación de diagramas de flujo para optimizar procesos internos.",
      "Participación en proyectos de desarrollo de software a medida.",
    ],
    skillsLine: "Gestión de proyectos, Desarrollo de software y 3 aptitudes más",
  },
];

const LINKEDIN_SKILLS: Array<{
  name: string;
  context: string;
  logo: string;
  group: Exclude<SkillFilter, "Todo">;
}> = [
  { name: "Desarrollo de personal", context: "Encargado de Sistemas | Synixtor S.A.C.", logo: "/static/linkedin/assets/synixtor.jpg", group: "Conocimiento del sector" },
  { name: "Auditoría", context: "Encargado de Sistemas | Synixtor S.A.C.", logo: "/static/linkedin/assets/synixtor.jpg", group: "Conocimiento del sector" },
  { name: "Análisis de datos", context: "Encargado de Sistemas | Synixtor S.A.C.", logo: "/static/linkedin/assets/synixtor.jpg", group: "Herramientas" },
  { name: "Implementación de software", context: "Encargado de Sistemas | Synixtor S.A.C.", logo: "/static/linkedin/assets/synixtor.jpg", group: "Herramientas" },
  { name: "Red Neuronal Recurrente (RNN)", context: "Encargado de Sistemas | Synixtor S.A.C.", logo: "/static/linkedin/assets/synixtor.jpg", group: "Herramientas" },
  { name: "Bases de datos", context: "Asistente de Sistemas | La Baguette", logo: "/static/linkedin/assets/baguette.jpg", group: "Herramientas" },
  { name: "Mantenimiento preventivo", context: "Asistente de Sistemas | La Baguette", logo: "/static/linkedin/assets/baguette.jpg", group: "Conocimiento del sector" },
  { name: "Atención al cliente", context: "Asistente de Sistemas | La Baguette", logo: "/static/linkedin/assets/baguette.jpg", group: "Conocimiento del sector" },
  { name: "Desarrollo organizacional", context: "Asistente de Sistemas | La Baguette", logo: "/static/linkedin/assets/baguette.jpg", group: "Conocimiento del sector" },
  { name: "Genexus", context: "Analista TI Junior | Software Enterprise Services", logo: "/static/linkedin/assets/ses.jpg", group: "Herramientas" },
  { name: "BanTotal", context: "Analista TI Junior | Software Enterprise Services", logo: "/static/linkedin/assets/ses.jpg", group: "Herramientas" },
  { name: "Desarrollo de software", context: "Analista TI Junior | Software Enterprise Services", logo: "/static/linkedin/assets/ses.jpg", group: "Herramientas" },
  { name: "Capacidad de análisis", context: "Analista TI Junior | Software Enterprise Services", logo: "/static/linkedin/assets/ses.jpg", group: "Conocimiento del sector" },
  { name: "Gestión de proyectos", context: "Synixtor Perú y una empresa más", logo: "/static/linkedin/assets/synixtor.jpg", group: "Conocimiento del sector" },
];

function LinkedInIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08C21.72 8.56 22 11.22 22 14.68V21h-4v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
    </svg>
  );
}

const PIXEL_TILES = Array.from({ length: 120 }, (_, i) => ((i * 37 + 13) % 10) * 14);

export function LinkedInPhoneMockup({ linkedinUrl, onClose }: LinkedInPhoneMockupProps) {
  const [activeTab, setActiveTab] = useState<SectionTab>("todo");
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [expandedExp, setExpandedExp] = useState<Record<string, boolean>>({ optimice: true });
  const [skillFilter, setSkillFilter] = useState<SkillFilter>("Todo");
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [pixelDone, setPixelDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPixelDone(true), 400);
    return () => window.clearTimeout(timer);
  }, []);

  const displayUrl = linkedinUrl.replace(/^https?:\/\//, "");
  const filteredSkills =
    skillFilter === "Todo"
      ? LINKEDIN_SKILLS
      : LINKEDIN_SKILLS.filter((s) => s.group === skillFilter);
  const visibleSkills = showAllSkills ? filteredSkills : filteredSkills.slice(0, 5);

  function toggleExp(id: string) {
    setExpandedExp((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="relative mx-auto w-full max-w-[350px] overflow-hidden rounded-[28px] border-[3px] border-zinc-700 bg-[#f4f2ee] p-2 text-zinc-900 shadow-2xl shadow-cyan-950/40">
      {/* Transición rápida por píxeles sin delay */}
      {!pixelDone && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 grid grid-cols-10 grid-rows-12"
        >
          {PIXEL_TILES.map((delayMs, idx) => (
            <span
              key={idx}
              style={{ animationDelay: `${delayMs}ms` }}
              className="animate-pixel-tile bg-[#07090f]"
            />
          ))}
        </div>
      )}
      {/* Barra superior tipo navegador móvil */}
      <div className="flex items-center justify-between gap-2 rounded-t-[20px] border-b border-zinc-200 bg-white px-3 py-2">
        <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1">
          <LinkedInIcon className="h-3.5 w-3.5 shrink-0 text-[#0a66c2]" />
          <span className="truncate font-mono text-[10px] text-zinc-600">{displayUrl}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar cuadro móvil"
          title="Volver a arquitectura"
          className="rounded-full p-1 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Barra de búsqueda estilo LinkedIn app */}
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-white px-3 py-1.5">
        <img
          src="/static/linkedin/assets/avatar.jpg"
          alt="Josue Albornoz"
          className="h-6 w-6 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-1 items-center gap-1.5 rounded bg-[#edf3f8] px-2.5 py-1 text-[11px] text-zinc-600">
          <Search className="h-3 w-3 text-zinc-500" />
          <span className="truncate">Josue Albornoz</span>
        </div>
      </div>

      {/* Pestañas interactivas de navegación rápida */}
      <div className="flex gap-1 overflow-x-auto border-b border-zinc-200 bg-white px-2.5 py-1.5">
        {(
          [
            ["todo", "Perfil"],
            ["experiencia", "Experiencia"],
            ["educacion", "Educación"],
            ["aptitudes", "Aptitudes (14)"],
          ] as Array<[SectionTab, string]>
        ).map(([tab, label]) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              activeTab === tab
                ? "bg-[#01754f] text-white"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Cuerpo desplazable reconstruido en orden exacto */}
      <div className="h-[400px] space-y-2 overflow-y-auto bg-[#f4f2ee] pb-3">
        {/* 1. Cabecera del Perfil */}
        {activeTab === "todo" && (
          <div className="bg-white pb-3.5 shadow-sm">
            <img
              src="/static/linkedin/assets/banner.jpg"
              alt="Portada LinkedIn"
              className="h-16 w-full object-cover"
            />
            <div className="px-3.5">
              <div className="-mt-10 flex items-end justify-between">
                <img
                  src="/static/linkedin/assets/avatar.jpg"
                  alt="Josue Albornoz"
                  className="h-20 w-20 rounded-full border-4 border-white object-cover shadow"
                />
                <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-[#0a66c2]">
                  <ShieldCheck className="h-3 w-3" />
                  Verificado
                </span>
              </div>

              <h3 className="mt-2 text-lg font-bold leading-tight text-zinc-900">
                Josue Albornoz
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-zinc-800">
                IT Analyst &amp; Full Stack Developer | Full Stack Developer &amp; AI Automation
              </p>
              <p className="mt-1.5 text-[11px] text-zinc-600">
                Universidad Privada del Norte
              </p>
              <p className="text-[11px] text-zinc-500">Área metropolitana de Lima</p>
              <p className="mt-1 text-[11px] font-semibold text-[#0a66c2]">
                15 contactos · 15 seguidores
              </p>

              <div className="mt-2.5 flex items-center gap-1.5">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#0a66c2] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#004182]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Conectar
                </a>
                <button
                  type="button"
                  onClick={() => setIsFollowing((prev) => !prev)}
                  className={`inline-flex flex-1 items-center justify-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    isFollowing
                      ? "border-[#01754f] bg-emerald-50 text-[#01754f]"
                      : "border-[#0a66c2] text-[#0a66c2] hover:bg-[#0a66c2]/10"
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Siguiendo
                    </>
                  ) : (
                    "Seguir"
                  )}
                </button>
                <a
                  href="#contacto"
                  onClick={onClose}
                  aria-label="Enviar mensaje"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-400 p-1.5 text-zinc-700 transition hover:bg-zinc-100"
                >
                  <Send className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* 2. Acerca de */}
        {activeTab === "todo" && (
          <div className="bg-white p-3.5 shadow-sm">
            <h4 className="text-sm font-bold text-zinc-900">Acerca de</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
              Soy un Ingeniero de Sistemas Computacionales apasionado por la tecnología, el
              desarrollo de software y la optimización de procesos empresariales. Me especializo en
              programación full stack y análisis de datos con Power BI.
              {aboutExpanded && (
                <>
                  {" "}
                  He participado en el desarrollo de soluciones tecnológicas para empresas del
                  sector financiero, industrial y gastronómico, aplicando metodologías ágiles y
                  herramientas modernas para mejorar la eficiencia y la seguridad de los sistemas. Me
                  considero una persona analítica, resolutiva y orientada a resultados.
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => setAboutExpanded((prev) => !prev)}
              className="mt-1 text-[11px] font-semibold text-zinc-500 hover:text-zinc-800"
            >
              {aboutExpanded ? "ver menos" : "...ver más"}
            </button>
          </div>
        )}

        {/* 3. Experiencia */}
        {(activeTab === "todo" || activeTab === "experiencia") && (
          <div className="bg-white p-3.5 shadow-sm">
            <h4 className="text-sm font-bold text-zinc-900">Experiencia</h4>
            <div className="mt-2.5 space-y-3">
              {LINKEDIN_EXPERIENCES.map((exp) => {
                const isExpOpen = Boolean(expandedExp[exp.id]);
                return (
                  <div
                    key={exp.id}
                    className="border-b border-zinc-100 pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex gap-2.5">
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="h-9 w-9 shrink-0 rounded border border-zinc-200 bg-white object-contain"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold leading-snug text-zinc-900">{exp.role}</p>
                        <p className="text-[11px] text-zinc-700">{exp.company}</p>
                        <p className="text-[10px] text-zinc-500">{exp.period}</p>
                        <p className="text-[10px] text-zinc-500">{exp.location}</p>

                        {exp.summary && (
                          <p className="mt-1 text-[11px] text-zinc-700">{exp.summary}</p>
                        )}

                        {isExpOpen && (
                          <ul className="mt-1.5 space-y-1 text-[11px] leading-snug text-zinc-700">
                            {exp.bullets.map((b, i) => (
                              <li key={i}>• {b}</li>
                            ))}
                          </ul>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleExp(exp.id)}
                          className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#0a66c2] hover:underline"
                        >
                          {isExpOpen ? (
                            <>
                              Ocultar detalle <ChevronUp className="h-3 w-3" />
                            </>
                          ) : (
                            <>
                              Ver responsabilidades ({exp.bullets.length}){" "}
                              <ChevronDown className="h-3 w-3" />
                            </>
                          )}
                        </button>

                        <p className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-zinc-700">
                          <Gem className="h-3 w-3 shrink-0 text-zinc-600" />
                          <span className="truncate">{exp.skillsLine}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. Educación */}
        {(activeTab === "todo" || activeTab === "educacion") && (
          <div className="bg-white p-3.5 shadow-sm">
            <h4 className="text-sm font-bold text-zinc-900">Educación</h4>
            <div className="mt-2.5 flex gap-2.5">
              <img
                src="/static/linkedin/assets/upn.jpg"
                alt="Universidad Privada del Norte"
                className="h-9 w-9 shrink-0 rounded border border-zinc-200 object-cover"
              />
              <div>
                <p className="text-xs font-bold text-zinc-900">Universidad Privada del Norte</p>
                <p className="text-[11px] text-zinc-700">
                  Ingeniería de sistemas computacionales, Computer Science
                </p>
                <p className="text-[10px] text-zinc-500">mar. de 2019 - jul. de 2024</p>
              </div>
            </div>
          </div>
        )}

        {/* 5. Aptitudes (14) */}
        {(activeTab === "todo" || activeTab === "aptitudes") && (
          <div className="bg-white p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-zinc-900">Aptitudes (14)</h4>
              <Briefcase className="h-3.5 w-3.5 text-zinc-400" />
            </div>

            <div className="mt-2 flex flex-wrap gap-1">
              {(["Todo", "Conocimiento del sector", "Herramientas"] as SkillFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setSkillFilter(f);
                    setShowAllSkills(true);
                  }}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition ${
                    skillFilter === f
                      ? "border-[#01754f] bg-[#01754f] text-white"
                      : "border-zinc-300 bg-white text-zinc-600 hover:bg-zinc-100"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <ul className="mt-2.5 divide-y divide-zinc-100">
              {visibleSkills.map((skill) => (
                <li key={skill.name} className="flex items-center gap-2.5 py-2">
                  <img
                    src={skill.logo}
                    alt={skill.context}
                    className="h-6 w-6 shrink-0 rounded border border-zinc-200 bg-white object-contain"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-900">{skill.name}</p>
                    <p className="truncate text-[10px] text-zinc-500">{skill.context}</p>
                  </div>
                </li>
              ))}
            </ul>

            {filteredSkills.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllSkills((prev) => !prev)}
                className="mt-1 w-full rounded-lg border border-zinc-200 py-1.5 text-center text-[11px] font-semibold text-zinc-700 transition hover:bg-zinc-50"
              >
                {showAllSkills
                  ? "Mostrar menos"
                  : `Mostrar las ${filteredSkills.length} aptitudes →`}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Botón inferior al perfil oficial */}
      <div className="rounded-b-[20px] border-t border-zinc-200 bg-white px-3 py-2">
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0a66c2] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#004182]"
        >
          Ir a LinkedIn oficial
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-zinc-300" />
      </div>
    </div>
  );
}
