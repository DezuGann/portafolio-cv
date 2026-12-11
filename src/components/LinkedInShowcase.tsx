"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Education, Experience, Profile, SkillGroup } from "@/types/cv";

interface LinkedInShowcaseProps {
  profile: Profile;
  experiences: Experience[];
  skillGroups: SkillGroup[];
  education: Education[];
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08C21.72 8.56 22 11.22 22 14.68V21h-4v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
    </svg>
  );
}

export function LinkedInShowcase({ profile }: LinkedInShowcaseProps) {
  const linkedinUrl = profile.linkedinUrl || "https://www.linkedin.com/in/josue-albornoz";
  const displayUrl = linkedinUrl.replace(/^https?:\/\//, "");

  function openMobileLinkedInWindow() {
    const width = 420;
    const height = 760;
    const left = Math.max(0, Math.round((window.screen.width - width) / 2));
    const top = Math.max(0, Math.round((window.screen.height - height) / 2));

    const popup = window.open(
      linkedinUrl,
      "linkedinMobileWindow",
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );

    if (popup) {
      popup.focus();
    } else {
      window.open(linkedinUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <>
      {/* Enlace en la parte principal: abre ventana tipo celular con el LinkedIn real + botón a la derecha al sitio oficial */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0a66c2]/30 bg-[#0a66c2]/10 p-2.5 pl-4">
        <button
          type="button"
          onClick={openMobileLinkedInWindow}
          className="group flex min-w-0 items-center gap-3 text-left transition"
          title="Abrir www.linkedin.com/in/josue-albornoz en ventana móvil"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0a66c2] text-white shadow-sm">
            <LinkedInIcon className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-sky-300">
              LinkedIn (Ventana móvil real)
            </span>
            <span className="flex items-center gap-1.5 truncate font-mono text-xs text-white underline-offset-4 group-hover:underline">
              {displayUrl}
              <ExternalLink className="h-3 w-3 shrink-0 text-sky-300" />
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

      {/* Burbuja flotante de LinkedIn */}
      <button
        type="button"
        onClick={openMobileLinkedInWindow}
        aria-label="Abrir perfil de LinkedIn en ventana móvil"
        title="Abrir LinkedIn (ventana móvil)"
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
