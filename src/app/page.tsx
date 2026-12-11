import {
  Briefcase,
  Code2,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Server,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { LinkedInShowcase } from "@/components/LinkedInShowcase";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { getCVData } from "@/lib/cv-repository";

export default async function HomePage() {
  const { data, source } = await getCVData();
  const { profile, experiences, projects, skillGroups, education } = data;

  return (
    <div className="relative min-h-screen bg-[#07090f] text-zinc-100">
      {/* Fondo técnico con brillo sutil */}
      <div className="pointer-events-none fixed inset-0 bg-tech-grid opacity-60" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.14),_transparent_65%)]" />

      <div className="relative z-10">
        <Navbar fullName={profile.fullName} availability={profile.availability} />

        {/* Hero / Hoja de Vida */}
        <section id="inicio" className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Curriculum Vitae & Portafolio Profesional
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {profile.fullName}
              </h1>
              <p className="mt-3 text-lg font-medium text-cyan-300 sm:text-xl">
                {profile.headline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
                {profile.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-cyan-400" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-cyan-400" />
                  {profile.email}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#proyectos"
                  className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Ver proyectos
                </a>
                <a
                  href="#contacto"
                  className="rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  Contactar
                </a>
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-zinc-300 transition hover:border-white/25 hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-zinc-300 transition hover:border-white/25 hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                      <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08C21.72 8.56 22 11.22 22 14.68V21h-4v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
                    </svg>
                  </a>
                )}
              </div>

              <LinkedInShowcase
                profile={profile}
                experiences={experiences}
                skillGroups={skillGroups}
                education={education}
              />
            </div>

            {/* Tarjeta de arquitectura y métricas del perfil */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#0d111a]/90 p-6 shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs text-zinc-400">
                    arquitectura_portafolio.json
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {source === "postgresql" ? "PostgreSQL Activo" : "Modo Local"}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                    <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                    <div>
                      <p className="text-sm font-semibold text-white">Frontend Moderno</p>
                      <p className="text-xs text-zinc-400">
                        Next.js App Router, React, TypeScript y Tailwind CSS.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                    <Server className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                    <div>
                      <p className="text-sm font-semibold text-white">Backend & API REST</p>
                      <p className="text-xs text-zinc-400">
                        Rutas tipadas en `/api/cv`, `/api/projects`, `/api/contact` y `/api/health`.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                    <Database className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                    <div>
                      <p className="text-sm font-semibold text-white">PostgreSQL / Supabase</p>
                      <p className="text-xs text-zinc-400">
                        Esquema relacional listo en `supabase/schema.sql` con respaldo automático.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experiencia Profesional */}
        <section id="experiencia" className="mx-auto max-w-6xl px-6 py-20">
          <div className="border-b border-white/10 pb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Trayectoria
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Experiencia Profesional
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border border-white/10 bg-[#0d111a]/80 p-6 transition hover:border-white/20 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                      <p className="text-sm text-cyan-300">{exp.company}</p>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-zinc-400 sm:text-right">
                    <p>{exp.period}</p>
                    {exp.location && <p className="mt-0.5 text-zinc-500">{exp.location}</p>}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">{exp.description}</p>

                {exp.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Proyectos */}
        <ProjectsSection projects={projects} />

        {/* Stack Técnico y Formación */}
        <section id="stack" className="mx-auto max-w-6xl px-6 py-20">
          <div className="border-b border-white/10 pb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Capacidades
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Stack Tecnológico & Formación
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-white/10 bg-[#0d111a]/80 p-6"
              >
                <h3 className="text-base font-semibold text-white">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {education.length > 0 && (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0d111a]/80 p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{edu.degree}</h3>
                    <p className="text-sm text-cyan-300">{edu.institution}</p>
                    <p className="mt-1 font-mono text-xs text-zinc-400">{edu.period}</p>
                    {edu.details && (
                      <p className="mt-2 text-sm text-zinc-400">{edu.details}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Contacto Comercial */}
        <section id="contacto" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                Contacto
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                ¿Construimos tu próximo proyecto?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Si buscas apoyo en desarrollo Fullstack, diseño de arquitectura web o quieres
                conversar sobre una oportunidad profesional, escríbeme directamente.
              </p>

              <div className="mt-6 space-y-3 text-sm text-zinc-300">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span>{profile.email}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-cyan-400" />
                  <span>{profile.location}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 sm:flex-row">
            <p>
              © 2026 {profile.fullName}. Construido con Next.js & PostgreSQL.
            </p>
            <p className="font-mono text-[11px]">
              Fuente de datos: {source === "postgresql" ? "PostgreSQL / Supabase" : "Local (cv-data.ts)"}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
