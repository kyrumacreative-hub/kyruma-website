import type { Metadata } from "next";
import Link from "next/link";
import { segments } from "@/data/segments";

export const metadata: Metadata = {
  title: "Marca y web para negocios, pymes y cultura | KYRUMA",
  description: "Estrategia, identidad y experiencia digital para negocios locales, pymes y proyectos culturales.",
  alternates: { canonical: "/sectores" },
};

export default function SectorsPage() {
  return <main className="bg-[var(--background)] text-[var(--foreground)]"><section className="border-b border-[var(--border)] pt-36"><div className="site-container pb-20 md:pb-28"><p className="section-label">SECTORES<span className="accent-dot" /></p><h1 className="mt-8 max-w-5xl text-[clamp(3.2rem,8vw,7rem)] font-light leading-[.96] tracking-[-.055em]">Una dirección. <span className="text-[var(--muted)]">Tres contextos.</span></h1><p className="mt-10 max-w-2xl text-lg font-light leading-[1.8] text-[var(--muted)]">El método es el mismo; las decisiones cambian según el negocio, la audiencia y el momento.</p></div></section><section className="section"><div className="site-container grid gap-px bg-[var(--border)] lg:grid-cols-3">{segments.map((segment, index) => <article key={segment.slug} className="flex min-h-[420px] flex-col bg-[var(--surface)] p-8 md:p-10"><span className="text-xs text-[var(--primary)]">0{index + 1}</span><h2 className="mt-12 text-3xl font-light tracking-[-.04em]">{segment.eyebrow.split(" /")[0]}</h2><p className="mt-5 flex-1 leading-7 text-[var(--muted)]">{segment.description}</p><Link href={`/sectores/${segment.slug}`} className="text-link mt-9">Ver enfoque <span>→</span></Link></article>)}</div></section></main>;
}
