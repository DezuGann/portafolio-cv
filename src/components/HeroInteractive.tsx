"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Database,
  Mail,
  MapPin,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { LinkedInPhoneMockup } from "@/components/LinkedInPhoneMockup";
import type { Profile } from "@/types/cv";

interface HeroInteractiveProps {
  profile: Profile;
  source: "postgresql" | "local-fallback";
}

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08C21.72 8.56 22 11.22 22 14.68V21h-4v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
    </svg>
  );
}

export function HeroInteractive({ profile, source }: HeroInteractiveProps) {
  const [showPhoneFrame, setShowPhoneFrame] = useState(false);

  const linkedinUrl = profile.linkedinUrl || "https://www.linkedin.com/in/josue-albornoz";
  const displayUrl = linkedinUrl.replace(/^https?:\/\//, "");

  return (
    <>
      <section id="inicio" className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Columna izquierda */}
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
                  <GitHubIcon className="h-4 w-4" />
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
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              )}
            </div>

            {/* Enlace en la parte principal + botón oficial a la derecha */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0a66c2]/30 bg-[#0a66c2]/10 p-2.5 pl-4">
              <button
                type="button"
                onClick={() => setShowPhoneFrame((prev) => !prev)}
                className="group flex min-w-0 items-center gap-3 text-left transition"
                title="Mostrar u ocultar perfil de LinkedIn reconstruido en cuadro móvil"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0a66c2] text-white shadow-sm">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-sky-300">
                    {showPhoneFrame
                      ? "Mostrando perfil LinkedIn en cuadro móvil"
                      : "Ver perfil LinkedIn en cuadro móvil"}
                  </span>
                  <span className="flex items-center gap-1.5 truncate font-mono text-xs text-white underline-offset-4 group-hover:underline">
                    {displayUrl}
                    <Smartphone className="h-3 w-3 shrink-0 text-sky-300" />
                  </span>
                </span>
              </button>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0a66c2] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#004182]"
              >
                Sitio oficial
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Columna derecha: alterna exactamente en el mismo espacio */}
          <div className="lg:col-span-5">
            {!showPhoneFrame ? (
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
            ) : (
              <LinkedInPhoneMockup
                linkedinUrl={linkedinUrl}
                onClose={() => setShowPhoneFrame(false)}
              />
            )}
          </div>
        </div>
      </section>

      {/* Burbuja flotante de LinkedIn: abre el cuadro reconstruido dentro de la misma web */}
      <button
        type="button"
        onClick={() => {
          setShowPhoneFrame(true);
          document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" });
        }}
        aria-label="Mostrar perfil móvil de LinkedIn en la web"
        title="Ver LinkedIn en la web"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/30 bg-[#0a66c2] text-white shadow-lg shadow-[#0a66c2]/40 transition hover:scale-105 hover:bg-[#004182] focus:outline-none focus:ring-2 focus:ring-sky-400"
      >
        <LinkedInIcon className="h-6 w-6" />
        <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-75" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#07090f] bg-emerald-400" />
        </span>
      </button>
    </>
  );
}
