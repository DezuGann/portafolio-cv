"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Ocurrió un error al enviar el mensaje.");
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "Mensaje enviado con éxito.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("No fue posible conectar con el servidor.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#0d111a]/90 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-zinc-300">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre o empresa"
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#07090f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-zinc-300">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@empresa.com"
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#07090f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="subject" className="block text-xs font-medium text-zinc-300">
          Asunto
        </label>
        <input
          id="subject"
          type="text"
          required
          minLength={3}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Ej. Desarrollo de plataforma web / Oportunidad laboral"
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#07090f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="block text-xs font-medium text-zinc-300">
          Mensaje
        </label>
        <textarea
          id="message"
          rows={4}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntame sobre tu proyecto, objetivos y tiempos estimados..."
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#07090f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
        />
      </div>

      {feedback && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
            status === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/30 bg-rose-500/10 text-rose-300"
          }`}
        >
          {status === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Enviar mensaje
          </>
        )}
      </button>
    </form>
  );
}
