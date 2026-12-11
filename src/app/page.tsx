import {
  Briefcase,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { HeroInteractive } from "@/components/HeroInteractive";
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

        {/* Hero / Hoja de Vida + Cuadro móvil integrado */}
        <HeroInteractive profile={profile} source={source} />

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
