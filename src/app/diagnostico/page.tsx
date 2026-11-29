import type { Metadata } from "next";
import PerceptionDiagnostic from "@/components/diagnostic/PerceptionDiagnostic";

export const metadata: Metadata = {
  title: "Diagnóstico de percepción de marca",
  description: "Revisa en diez puntos si la percepción de tu marca está a la altura del negocio que has construido.",
  alternates: { canonical: "/diagnostico" },
  openGraph: { title: "Diagnóstico de percepción | KYRUMA", description: "Diez puntos. Cinco minutos. Una lectura clara de tu marca, mensaje y experiencia digital.", url: "/diagnostico", images: ["/og-image.jpg"] },
};

export default function DiagnosticPage() {
  return <main className="min-h-screen bg-[var(--background)] pb-28 pt-36 text-[var(--foreground)]"><div className="site-container"><p className="section-label">DIAGNÓSTICO DE PERCEPCIÓN<span className="accent-dot" /></p><div className="mt-10 grid gap-10 border-b border-[var(--border)] pb-16 lg:grid-cols-12"><h1 className="section-title lg:col-span-8">¿Tu marca representa el negocio que eres hoy?</h1><div className="lg:col-span-3 lg:col-start-10"><p className="body-copy">Diez puntos. Cinco minutos. Una lectura clara de la distancia entre lo que haces y cómo se percibe.</p><p className="micro mt-7">Gratuito · Resultado inmediato</p></div></div><div className="mt-14"><PerceptionDiagnostic /></div></div></main>;
}
