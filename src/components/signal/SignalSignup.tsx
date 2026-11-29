"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const copy = {
  es: { name: "Nombre", email: "Email", consent: "Quiero recibir KYRUMA / SIGNAL por email. Puedo darme de baja en cualquier momento.", button: "Suscribirme a SIGNAL", sending: "Guardando…", success: "Ya formas parte de SIGNAL.", error: "No hemos podido completar el alta. Revisa los datos o inténtalo de nuevo." },
  en: { name: "Name", email: "Email", consent: "I want to receive KYRUMA / SIGNAL by email. I can unsubscribe at any time.", button: "Subscribe to SIGNAL", sending: "Saving…", success: "You are now part of SIGNAL.", error: "We could not complete the subscription. Check your details or try again." },
} as const;

export default function SignalSignup() {
  const { language } = useLanguage();
  const t = copy[language];
  const startedAt = useRef(0);
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  useEffect(() => { startedAt.current = Date.now(); }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState("sending");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/signal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ firstName: form.get("firstName"), email: form.get("email"), website: form.get("website"), consent: form.get("consent") === "on", locale: language, source: "signal_page", startedAt: startedAt.current }) });
    setState(response.ok ? "success" : "error");
  }
  if (state === "success") return <p className="body-copy" role="status">{t.success}</p>;
  return <form onSubmit={submit} className="grid gap-6"><div className="grid gap-6 sm:grid-cols-2"><label className="field"><span>{t.name}</span><input name="firstName" autoComplete="given-name" /></label><label className="field"><span>{t.email}</span><input name="email" type="email" autoComplete="email" required /></label></div><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label><label className="consent"><input name="consent" type="checkbox" required /><span>{t.consent}</span></label><button className="button-primary w-fit" type="submit" disabled={state === "sending"}>{state === "sending" ? t.sending : t.button}<span>→</span></button>{state === "error" ? <p className="form-message error" role="alert">{t.error}</p> : null}</form>;
}
