"use client";

import { useState } from "react";
import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import type { Project, ProjectCategory } from "@/types/cv";

interface ProjectsSectionProps {
  projects: Project[];
}

const CATEGORIES: Array<"Todos" | ProjectCategory> = [
  "Todos",
  "Fullstack",
  "Frontend",
  "Backend",
  "Cloud",
];

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"Todos" | ProjectCategory>("Todos");

  const filtered =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Portafolio de Desarrollo
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Proyectos Destacados
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Soluciones diseñadas con foco en arquitectura limpia, experiencia de usuario y
            escalabilidad en producción.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-cyan-500 text-slate-950 shadow-sm shadow-cyan-500/25"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
          <Layers className="mx-auto h-8 w-8 text-zinc-500" />
          <p className="mt-3 text-sm text-zinc-400">
            Aún no hay proyectos publicados en la categoría{" "}
            <span className="font-medium text-white">{selectedCategory}</span>.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d111a]/90 p-6 transition hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-950/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                    {project.category}
                  </span>
                  <span className="text-[11px] text-zinc-400">{project.status}</span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white transition group-hover:text-cyan-300">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-400">{project.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {project.description}
                </p>

                {project.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-white/5 pt-4 text-xs text-zinc-400">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.repoUrl || project.liveUrl) && (
                  <div className="mt-4 flex items-center gap-4 text-xs font-medium">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        Repositorio
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 transition hover:text-cyan-300"
                      >
                        Demo en vivo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
