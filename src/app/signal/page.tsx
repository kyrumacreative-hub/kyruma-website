import type { Metadata } from "next";
import SignalSignup from "@/components/signal/SignalSignup";

export const metadata: Metadata = { title: "SIGNAL", description: "El correo de KYRUMA sobre estrategia, identidad y experiencia digital.", alternates: { canonical: "/signal" } };

export default function SignalPage() {
  return <main className="min-h-screen bg-[var(--background)] pb-28 pt-36 text-[var(--foreground)]"><div className="site-container"><p className="section-label">KYRUMA / SIGNAL<span className="accent-dot" /></p><div className="mt-10 grid gap-12 border-b border-[var(--border)] pb-16 lg:grid-cols-12"><h1 className="section-title lg:col-span-8">Una idea útil. Sin ruido.</h1><div className="lg:col-span-3 lg:col-start-10"><p className="body-copy">Estrategia, identidad y experiencia digital. Un correo breve, aproximadamente cada dos semanas.</p></div></div><section className="mt-14 grid gap-12 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-12 lg:grid-cols-12"><div className="lg:col-span-4"><p className="micro">SIGNAL N.º 1</p><h2 className="mt-5 text-4xl font-light tracking-[-.04em]">La distancia entre lo que eres y lo que parece.</h2></div><div className="lg:col-span-7 lg:col-start-6"><p className="body-copy mb-10">Recibe la primera edición y las siguientes lecturas de KYRUMA. La suscripción es independiente de cualquier diagnóstico o servicio.</p><SignalSignup /></div></section></div></main>;
}
