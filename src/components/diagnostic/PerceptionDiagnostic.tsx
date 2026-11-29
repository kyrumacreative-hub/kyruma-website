"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { diagnosticOptions, diagnosticQuestions, diagnosticResult } from "@/data/perceptionDiagnostic";
import { getAttribution, hasMarketingConsent, trackMarketingEvent } from "@/features/marketing/MarketingScripts";

const copy = {
  es: {
    progress: "puntos revisados", choose: "Selecciona una respuesta en cada punto.", name: "Nombre", company: "Empresa o proyecto", email: "Email",
    privacy: "Acepto que KYRUMA utilice estos datos para enviarme el resultado y responder sobre este diagnóstico.",
    newsletter: "Quiero recibir ocasionalmente KYRUMA / SIGNAL. Esta opción es independiente del diagnóstico y puedo darme de baja.",
    submit: "Ver mi resultado", sending: "Calculando…", error: "No hemos podido enviar el diagnóstico. Revisa los campos o inténtalo de nuevo.",
    result: "Tu diagnóstico", outOf: "de 20", next: "Siguiente paso recomendado", express: "Resolver un punto concreto", conversation: "Hablar con KYRUMA", restart: "Repetir diagnóstico",
  },
  en: {
    progress: "points reviewed", choose: "Choose one answer for every point.", name: "Name", company: "Business or project", email: "Email",
    privacy: "I agree that KYRUMA may use this information to send my result and respond about this diagnostic.",
    newsletter: "I would like to occasionally receive KYRUMA / SIGNAL. This is separate from the diagnostic and I can unsubscribe.",
    submit: "See my result", sending: "Calculating…", error: "We could not send the diagnostic. Check the fields or try again.",
    result: "Your diagnostic", outOf: "out of 20", next: "Recommended next step", express: "Solve one specific issue", conversation: "Talk to KYRUMA", restart: "Retake diagnostic",
  },
} as const;

export default function PerceptionDiagnostic() {
  const { language } = useLanguage();
  const t = copy[language];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const startedAt = useRef(0);
  const submissionId = useRef("");
  const score = Object.values(answers).reduce((total, value) => total + value, 0);
  const complete = Object.keys(answers).length === diagnosticQuestions.length;
  const result = diagnosticResult(score, language);

  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = crypto.randomUUID();
    trackMarketingEvent("diagnostic_start", { placement: "diagnostic_page" });
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!complete) return setState("error");
    setState("sending");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId: submissionId.current,
          startedAt: startedAt.current,
          website: form.get("website"),
          name: form.get("name"), company: form.get("company"), email: form.get("email"),
          privacy: form.get("privacy") === "on", newsletter: form.get("newsletter") === "on",
          language, answers, marketingConsent: hasMarketingConsent(), landingPage: getAttribution()?.landing_page,
        }),
      });
      if (!response.ok) throw new Error("DIAGNOSTIC_FAILED");
      setState("success");
      trackMarketingEvent("diagnostic_complete", { score });
      trackMarketingEvent("diagnostic_lead", { newsletter_opt_in: form.get("newsletter") === "on" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setState("error");
    }
  }

  if (state === "success") return (
    <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-12" aria-live="polite">
      <p className="section-label">{t.result}<span className="accent-dot" /></p>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><p className="text-[clamp(5rem,12vw,9rem)] font-light leading-none tracking-[-.08em]">{result.score}</p><p className="micro mt-3">{t.outOf}</p></div>
        <div className="lg:col-span-7 lg:col-start-6"><h2 className="text-4xl font-light tracking-[-.045em] md:text-6xl">{result.title}</h2><p className="body-copy mt-7 max-w-2xl">{result.body}</p><p className="micro mt-10">{t.next}</p><div className="mt-5 flex flex-wrap gap-4"><Link href="/express" className="button-primary">{t.express}<span>→</span></Link><Link href="/#contact" className="text-link rounded-full border border-[var(--border-strong)] px-6 py-4">{t.conversation}<span>→</span></Link></div><button type="button" className="control mt-10" onClick={() => { setAnswers({}); setState("idle"); startedAt.current = Date.now(); submissionId.current = crypto.randomUUID(); }}>{t.restart}</button></div>
      </div>
    </section>
  );

  return (
    <form onSubmit={submit} className="grid gap-6">
      <div className="flex items-center justify-between gap-6 border-b border-[var(--border)] pb-5"><p className="micro">{Object.keys(answers).length} / {diagnosticQuestions.length} {t.progress}</p><div className="h-px w-32 bg-[var(--border)]"><div className="h-px bg-[var(--primary)] transition-[width]" style={{ width: `${Object.keys(answers).length * 10}%` }} /></div></div>
      {diagnosticQuestions.map((question, index) => <fieldset key={question.id} className="grid gap-6 rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)] p-6 md:grid-cols-12 md:p-8"><legend className="sr-only">{question.title[language]}</legend><div className="md:col-span-5"><p className="micro">{String(index + 1).padStart(2, "0")} · {question.title[language]}</p><p className="mt-4 text-lg font-light leading-relaxed">{question.hint[language]}</p></div><div className="grid gap-2 sm:grid-cols-3 md:col-span-7 md:self-center">{diagnosticOptions.map(option => <button key={option.value} type="button" className="choice" aria-pressed={answers[question.id] === option.value} onClick={() => setAnswers(current => ({ ...current, [question.id]: option.value }))}>{option.label[language]}</button>)}</div></fieldset>)}
      <section className="mt-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-10"><p className="body-copy mb-8">{t.choose}</p><div className="grid gap-7 sm:grid-cols-2"><label className="field"><span>{t.name}</span><input name="name" required autoComplete="name" /></label><label className="field"><span>{t.company}</span><input name="company" required autoComplete="organization" /></label></div><label className="field mt-7"><span>{t.email}</span><input name="email" required type="email" autoComplete="email" /></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label><div className="mt-7 grid gap-4"><label className="consent"><input name="privacy" type="checkbox" required /><span>{t.privacy}</span></label><label className="consent"><input name="newsletter" type="checkbox" /><span>{t.newsletter}</span></label></div><div className="mt-8 flex flex-col items-start gap-4"><button className="button-primary" type="submit" disabled={!complete || state === "sending"}>{state === "sending" ? t.sending : t.submit}<span>→</span></button>{state === "error" ? <div className="form-message error" role="alert"><p>{t.error}</p></div> : null}</div></section>
    </form>
  );
}
