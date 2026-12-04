import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "La distancia entre lo que eres y lo que parece | KYRUMA / SIGNAL",
  description: "Qué es la brecha de percepción, cómo detectarla en cinco segundos y qué revisar antes de rediseñar.",
  alternates: { canonical: "/signal/01-brecha-percepcion" },
};

export default function SignalIssueOne() {
  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]"><article>
      <header className="border-b border-[var(--border)] pt-36"><div className="site-container pb-20 md:pb-28"><p className="section-label">KYRUMA / SIGNAL · N.º 1<span className="accent-dot" /></p><h1 className="mt-8 max-w-5xl text-[clamp(3.2rem,8vw,7rem)] font-light leading-[.96] tracking-[-.055em]">La distancia entre lo que eres y lo que parece.</h1><p className="mt-8 text-sm uppercase tracking-[.14em] text-[var(--muted)]">Brecha de percepción · lectura de 2 minutos</p></div></header>
      <div className="site-container py-20 md:py-28"><div className="mx-auto max-w-3xl space-y-14">
        <section><p className="section-label">UNA IDEA<span className="accent-dot" /></p><div className="mt-7 space-y-5 text-lg font-light leading-[1.9]"><p>Hay negocios que mejoran cada año y siguen pareciendo el de hace tres. Cambian el producto, el equipo y la ambición, pero la web, el mensaje y la imagen se quedan atrás.</p><p>A esa distancia la llamamos brecha de percepción. No es solo un problema de diseño. Es un problema de dirección: nadie ha decidido qué debe decir hoy la marca.</p></div></section>
        <section><p className="section-label">UN EJEMPLO<span className="accent-dot" /></p><div className="mt-7 space-y-5 text-lg font-light leading-[1.9]"><p>Imagina una clínica que ha ampliado servicios y ha incorporado a dos profesionales. Su web sigue presentando únicamente el servicio original, con fotografías antiguas.</p><p>Quien la visita no descubre que hoy ofrece más y la compara con otra clínica que se explica mejor, aunque ofrezca menos. La solución no empieza cambiando colores: empieza decidiendo qué clínica es hoy y cómo quiere que la entiendan.</p></div></section>
        <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 md:p-12"><p className="section-label">UNA HERRAMIENTA<span className="accent-dot" /></p><h2 className="mt-7 text-4xl font-light tracking-[-.04em]">La prueba de los cinco segundos.</h2><p className="mt-6 text-lg leading-8 text-[var(--muted)]">Abre tu web como si fueras un cliente nuevo y responde:</p><ol className="mt-7 grid gap-3 text-xl font-light"><li>01 · ¿Qué hacen?</li><li>02 · ¿Para quién?</li><li>03 · ¿Qué tengo que hacer ahora?</li></ol><p className="mt-7 leading-7 text-[var(--muted)]">Si tardas más de cinco segundos en alguna, existe una señal que merece revisión.</p></section>
        <section><p className="section-label">UNA INVITACIÓN<span className="accent-dot" /></p><h2 className="mt-7 text-4xl font-light tracking-[-.04em]">Mide la brecha con diez preguntas.</h2><p className="mt-5 text-lg leading-8 text-[var(--muted)]">El diagnóstico de percepción de KYRUMA revisa mensaje, identidad, web, redes y coherencia. Es gratuito y muestra el resultado al terminar.</p><div className="mt-8 flex flex-wrap gap-6"><Link href="/diagnostico?utm_source=signal&utm_medium=archive&utm_campaign=signal_01" className="button-primary">Hacer el diagnóstico <span>→</span></Link><Link href="/express/servicios?utm_source=signal&utm_medium=archive&utm_campaign=signal_01" className="text-link">Ver KYRUMA Express <span>→</span></Link></div></section>
      </div></div>
    </article></main>
  );
}
