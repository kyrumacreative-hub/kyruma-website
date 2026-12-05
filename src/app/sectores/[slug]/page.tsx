import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSegment, segments } from "@/data/segments";

export function generateStaticParams() {
  return segments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const segment = getSegment((await params).slug);
  if (!segment) return {};
  return {
    title: `${segment.title} | KYRUMA`,
    description: segment.description,
    alternates: { canonical: `/sectores/${segment.slug}` },
  };
}

export default async function SegmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const segment = getSegment((await params).slug);
  if (!segment) notFound();
  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      <section className="border-b border-[var(--border)] pt-36">
        <div className="site-container pb-20 md:pb-28">
          <p className="section-label">{segment.eyebrow}<span className="accent-dot" /></p>
          <h1 className="mt-8 max-w-5xl text-[clamp(3.2rem,8vw,7rem)] font-light leading-[.96] tracking-[-.055em]">{segment.title}</h1>
          <p className="mt-10 max-w-3xl text-lg font-light leading-[1.8] text-[var(--muted)]">{segment.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="site-container grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5"><p className="section-label">LA BRECHA<span className="accent-dot" /></p><h2 className="mt-8 text-[clamp(2.4rem,5vw,4.7rem)] font-light leading-none tracking-[-.045em]">Lo que eres y lo que se percibe.</h2></div>
          <div className="md:col-span-7"><p className="max-w-3xl text-xl font-light leading-[1.75]">{segment.problem}</p><div className="mt-10 grid gap-px bg-[var(--border)] sm:grid-cols-2">{segment.outcomes.map((item, index) => <div key={item} className="bg-[var(--surface)] p-7"><span className="text-xs text-[var(--primary)]">0{index + 1}</span><p className="mt-8 text-lg">{item}</p></div>)}</div></div>
        </div>
      </section>
      <section className="section surface-section">
        <div className="site-container"><p className="section-label">CÓMO EMPEZAR<span className="accent-dot" /></p><div className="mt-12 grid gap-px bg-[var(--border)] lg:grid-cols-3">{segment.services.map((service, index) => <article key={service.title} className="flex flex-col bg-[var(--surface)] p-8 md:p-10"><span className="text-xs text-[var(--primary)]">0{index + 1}</span><h2 className="mt-12 text-3xl font-light tracking-[-.04em]">{service.title}</h2><p className="mt-5 flex-1 leading-7 text-[var(--muted)]">{service.body}</p><Link href={service.href} className="text-link mt-9">{service.label} <span>→</span></Link></article>)}</div></div>
      </section>
      {segment.slug === "cultura-musica" && (
        <aside aria-labelledby="cultura-local" className="section border-b border-[var(--border)]">
          <div className="site-container grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="section-label">CULTURA DE CERCA<span className="accent-dot" /></p>
              <h2 id="cultura-local" className="mt-7 text-4xl font-light tracking-[-.045em]">Pequeñas Luces</h2>
              <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">El podcast de las niñas de catequesis de Morata de Tajuña reúne historias, entrevistas y episodios para escuchar en familia. Su web publica el archivo y propuestas para seguir cada historia en casa.</p>
            </div>
            <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end md:text-right">
              <a href="https://pequenasluces.kyruma.com/" className="text-link">Visitar la web de Pequeñas Luces</a>
              <Link href="/trabajos/pequenas-luces" className="text-link">Ver el caso Pequeñas Luces <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </aside>
      )}
      <section className="section"><div className="site-container grid gap-10 md:grid-cols-12 md:items-end"><div className="md:col-span-8"><p className="section-label">EVIDENCIA, NO PROMESAS<span className="accent-dot" /></p><p className="mt-8 max-w-3xl text-2xl font-light leading-[1.55]">{segment.proof}</p></div><div className="md:col-span-4 md:text-right"><Link href="/trabajos" className="button-primary inline-flex">Ver trabajo publicado <span>→</span></Link></div></div></section>
      {segment.slug === "cultura-musica" && (
        <section className="section border-t border-[var(--border)]" aria-labelledby="webs-en-practica">
          <div className="site-container">
            <h2 id="webs-en-practica" className="text-4xl font-light tracking-[-.045em]">Webs en práctica</h2>
            <div className="mt-8 grid gap-px bg-[var(--border)] md:grid-cols-2">
              <article className="bg-[var(--surface)] p-7 md:p-9">
                <h3 className="text-2xl font-light tracking-[-.035em]">Para artistas</h3>
                <p className="mt-4 max-w-xl leading-7 text-[var(--muted)]">El portfolio de Raúl Marqués de la Torre reúne su trayectoria como saxofonista clásico, repertorio y materiales de prensa. Es un proyecto propio.</p>
                <Link href="/trabajos/raul-marques-de-la-torre" className="text-link mt-6 inline-flex">Ver el portfolio de Raúl Marqués de la Torre <span aria-hidden="true">→</span></Link>
              </article>
              <article className="bg-[var(--surface)] p-7 md:p-9">
                <h3 className="text-2xl font-light tracking-[-.035em]">Para grupos y programadores</h3>
                <p className="mt-4 max-w-xl leading-7 text-[var(--muted)]">La web de Rihat Sax Quartet organiza la información del cuarteto y presenta su programa <em>Ciudades</em>. La colaboración se centró en la web, no en la identidad artística del grupo.</p>
                <Link href="/trabajos/rihat-sax-quartet" className="text-link mt-6 inline-flex">Ver el caso Rihat Sax Quartet <span aria-hidden="true">→</span></Link>
              </article>
            </div>
          </div>
        </section>
      )}
      {segment.slug === "cultura-musica" && (
        <section className="section surface-section" aria-labelledby="presupuesto-cultura">
          <div className="site-container grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="section-label">HABLEMOS DE TU PROYECTO<span className="accent-dot" /></p>
              <h2 id="presupuesto-cultura" className="mt-7 text-4xl font-light tracking-[-.045em]">¿Qué necesitas comunicar?</h2>
              <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">Cuéntanos qué proyecto cultural o musical tienes entre manos, qué necesitas de nosotros (identidad, web o materiales de comunicación) y si hay una fecha que debamos tener en cuenta.</p>
            </div>
            <div className="md:col-span-4 md:text-right"><Link href="/#contact" className="button-primary inline-flex">Solicitar presupuesto <span aria-hidden="true">→</span></Link></div>
          </div>
        </section>
      )}
    </main>
  );
}