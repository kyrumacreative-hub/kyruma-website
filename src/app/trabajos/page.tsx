import type { Metadata } from "next";
import Link from "next/link";
import WorkCaseCard from "@/components/work/WorkCaseCard";
import { workCases } from "@/data/work";

export const metadata: Metadata = {
  title: "Trabajos y proyectos",
  description: "Trabajo de KYRUMA publicado únicamente cuando autoría, permiso y evidencia están suficientemente documentados.",
  alternates: { canonical: "/trabajos" },
  openGraph: { title: "Trabajos y proyectos | KYRUMA", description: "Trabajo publicado con autoría, permiso y evidencia documentados.", url: "/trabajos", images: ["/og-image.jpg"] },
};

export default function WorkPage() {
  const collaborations = workCases.filter((workCase) => workCase.origin !== "studio");
  const studio = workCases.filter((workCase) => workCase.origin === "studio");
  return <main className="min-h-screen bg-[var(--background)] pb-28 pt-36 text-[var(--foreground)]"><div className="site-container"><p className="section-label">TRABAJOS<span className="accent-dot" /></p><div className="mt-10 max-w-4xl"><h1 className="section-title">La evidencia también forma parte del trabajo.</h1><p className="body-copy mt-8 max-w-2xl">Solo publicamos casos cuando podemos documentar con claridad la relación, nuestra autoría, el permiso de publicación y la evidencia disponible. Los resultados se incorporan únicamente cuando pueden verificarse.</p></div>{[
    { id: "colaboraciones", title: "Colaboraciones", cases: collaborations },
    { id: "proyectos-propios", title: "Proyectos propios", cases: studio },
  ].filter((group) => group.cases.length).map((group) => <section key={group.id} aria-labelledby={group.id} className="mt-24 border-t border-[var(--border)] pt-12">
    <h2 id={group.id} className="text-4xl font-light tracking-[-.045em] md:text-5xl">{group.title}</h2>
    {group.cases.map((workCase) => <WorkCaseCard key={workCase.slug} workCase={workCase} language="es" />)}
  </section>)}
    <section aria-labelledby="trabajos-contacto" className="mt-24 border-t border-[var(--border)] pt-12">
      <h2 id="trabajos-contacto" className="text-4xl font-light tracking-[-.045em] md:text-5xl">¿Tienes un proyecto en mente?</h2>
      <p className="body-copy mt-5 max-w-xl">Cuéntanos qué quieres conseguir y en qué punto estás.</p>
      <p className="body-copy mt-5 max-w-xl">Si trabajas en música, artes escénicas o cultura, puedes empezar por la página del sector.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link href="/sectores/cultura-musica" className="text-link">Explorar servicios para cultura y música <span aria-hidden="true">→</span></Link>
        <Link href="/#contact" className="button-primary">Solicitar presupuesto</Link>
      </div>
    </section>
  </div></main>;
}
