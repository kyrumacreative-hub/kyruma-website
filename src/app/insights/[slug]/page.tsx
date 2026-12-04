import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackedShopLink from "@/components/express/TrackedShopLink";
import { expressProduct } from "@/data/express";
import { getInsight, insights } from "@/data/insights";

type Props = { params: Promise<{ slug: string }> };

type RelatedInsightAction = {
  href: string;
  label: string;
  detail: string;
};

const relatedActions: Readonly<Record<string, RelatedInsightAction>> = {
  "revisar-bio-instagram-negocio": {
    href: "/express/instagram-reset",
    label: "Ver qué incluye Instagram Reset",
    detail: "Puedes aplicar esta revisión por tu cuenta. Si además quieres ayuda para ordenar el perfil, aquí tienes el servicio de KYRUMA.",
  },
  "como-saber-si-tu-web-esta-perdiendo-clientes": {
    href: "/diagnostico",
    label: "Hacer el diagnóstico gratuito",
    detail: "Responde diez preguntas para localizar dónde pierde claridad tu web antes de invertir en cambios.",
  },
  "auditoria-web-que-revisar": {
    href: "/diagnostico",
    label: "Empezar el diagnóstico gratuito",
    detail: "Contrasta tu mensaje, la confianza que transmite tu web y el siguiente paso que ofreces antes de plantear un rediseño.",
  },
  "branding-para-empresas-cuando-necesitas": {
    href: "/trabajos/magic-by-whyso",
    label: "Ver el caso Magic By Whyso",
    detail: "Un ejemplo de cómo ordenar una identidad existente y llevarla a la web sin empezar de cero.",
  },
  "diseno-web-granada-que-debe-incluir": {
    href: "/trabajos/raul-marques-de-la-torre",
    label: "Ver el caso Raúl Marqués de la Torre",
    detail: "Un ejemplo de estructura web: el repertorio, la trayectoria y el contacto tienen cada uno su lugar.",
  },
};


export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  const url = `/insights/${insight.slug}`;

  return {
    title: insight.title,
    description: insight.description,
    keywords: insight.keywords,
    alternates: { canonical: url },
    robots: insight.channel === "segmented" ? { index: false, follow: false } : undefined,
    openGraph: {
      title: `${insight.title} | KYRUMA`,
      description: insight.description,
      url,
      type: "article",
      publishedTime: insight.publishedAt,
      images: ["/og-image.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${insight.title} | KYRUMA`,
      description: insight.description,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();
  const isSegmentedInsight = insight.channel === "segmented";
  const relatedAction = !isSegmentedInsight ? relatedActions[insight.slug] : undefined;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.description,
    datePublished: insight.publishedAt,
    dateModified: insight.publishedAt,
    inLanguage: "es",
    author: { "@type": "Organization", name: "KYRUMA", url: "https://www.kyruma.com" },
    publisher: { "@type": "Organization", name: "KYRUMA", url: "https://www.kyruma.com" },
    mainEntityOfPage: `https://www.kyruma.com/insights/${insight.slug}`,
    keywords: insight.keywords.join(", "),
  };

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

      <article>
        <header className="border-b border-[var(--border)] pt-36">
          <div className="site-container pb-16 md:pb-24">
            <Link href="/insights" className="text-link">← Insights</Link>
            <p className="section-label mt-10">{insight.eyebrow}<span className="accent-dot" /></p>
            <h1 className="mt-8 max-w-[1080px] text-[clamp(3rem,7vw,6.6rem)] font-light leading-[.98] tracking-[-.052em]">{insight.title}</h1>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--border)] pt-6 text-xs uppercase tracking-[.14em] text-[var(--muted)]">
              <span>{new Date(insight.publishedAt).toLocaleDateString("es-ES", { day: "2-digit", month: "long", year: "numeric" })}</span>
              <span>{insight.readingTime}</span>
              <span>KYRUMA</span>
            </div>
          </div>
        </header>

        <div className="site-container grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <aside className="md:col-span-3">
            <p className="section-label">EN UNA FRASE<span className="accent-dot" /></p>
            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">{insight.description}</p>
          </aside>

          <div className="md:col-span-7 md:col-start-5">
            <div className="space-y-6 text-[1.08rem] font-light leading-[1.85] text-[var(--muted)]">
              {insight.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <div className="mt-16 space-y-16">
              {insight.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.08] tracking-[-.04em] text-[var(--foreground)]">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-6 text-[1.05rem] font-light leading-[1.85] text-[var(--muted)]">{paragraph}</p>)}
                  {section.bullets && (
                    <ul className="mt-6 grid gap-3 border-t border-[var(--border)] pt-5">
                      {section.bullets.map((bullet) => <li key={bullet} className="flex gap-4 text-base leading-7 text-[var(--muted)]"><span className="text-[var(--primary)]">→</span><span>{bullet}</span></li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {isSegmentedInsight && (
              <section className="mt-20 bg-[var(--foreground)] p-8 text-[var(--background)] md:p-12">
                <p className="text-xs uppercase tracking-[.2em] text-[var(--primary)]">DE LA GUÍA A TU PERFIL</p>
                <h2 className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-.045em]">Instagram Reset.</h2>
                <p className="mt-5 max-w-xl text-lg leading-8 opacity-70">Revisamos tu perfil, reescribimos la bio, definimos CTA, destacados y dirección visual, y te damos tres ideas de contenido adaptadas a tu negocio.</p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <TrackedShopLink href={expressProduct.shopUrl} placement={`insight_${insight.slug}`} className="inline-flex rounded-full bg-[var(--background)] px-6 py-4 text-sm font-medium text-[var(--foreground)]">
                    Comprar Instagram Reset — 29 € <span className="ml-2">→</span>
                  </TrackedShopLink>
                  <span className="text-xs uppercase tracking-[.14em] opacity-60">Pago único · ≤ 48 h laborables</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm opacity-70">
                  <Link href="/auditoria-instagram" className="underline underline-offset-4">Ver qué incluye</Link>
                  <Link href="/auditoria-instagram/ejemplo" className="underline underline-offset-4">Ver ejemplo de entrega</Link>
                </div>
              </section>
            )}

            {isSegmentedInsight ? (
              <>
                <section className="mt-20 border-y border-[var(--border)] py-12">
                  <p className="section-label">SIGUIENTE PASO<span className="accent-dot" /></p>
                  <h2 className="mt-7 text-4xl font-light tracking-[-.04em]">¿No sabes qué deberías arreglar primero?</h2>
                  <p className="mt-5 max-w-xl leading-7 text-[var(--muted)]">KYRUMA MATCH te hace unas preguntas y te recomienda el siguiente paso según tu situación. Es gratuito y no requiere una llamada.</p>
                  <a href={`https://t.me/kyrumabot?start=${insight.matchStart}`} target="_blank" rel="noreferrer" className="button-primary mt-8 inline-flex">Hacer KYRUMA MATCH <span>↗</span></a>
                </section>
                <div className="mt-12 flex flex-wrap gap-4">
                  <Link href="/express" className="text-link">Explorar KYRUMA EXPRESS <span>→</span></Link>
                  <Link href="/#contact" className="text-link">Trabajar con KYRUMA <span>→</span></Link>
                </div>
              </>
            ) : (
              <>
                <section className="mt-20 border-y border-[var(--border)] py-12">
                  <p className="section-label">SIGUIENTE PASO<span className="accent-dot" /></p>
                  <h2 className="mt-7 text-4xl font-light tracking-[-.04em]">Si el problema es estructural, el siguiente paso no es producir más.</h2>
                  <p className="mt-5 max-w-xl leading-7 text-[var(--muted)]">Podemos revisar qué ha cambiado en tu negocio, qué parte ya no está siendo bien percibida y qué debería resolverse primero antes de decidir un proyecto.</p>
                  {relatedAction && (
                    <div className="mt-7 border-l border-[var(--border)] pl-4">
                      <p className="max-w-xl leading-7 text-[var(--muted)]">{relatedAction.detail}</p>
                      <Link href={relatedAction.href} className="text-link mt-2 inline-flex">
                        {relatedAction.label} <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  )}
                  <Link href="/#contact" className="button-primary mt-8 inline-flex">Iniciar una conversación <span>→</span></Link>
                </section>
                <div className="mt-12 flex flex-wrap gap-4">
                  <Link href="/signal" className="text-link">Conocer KYRUMA / SIGNAL <span>→</span></Link>
                  <Link href="/#contact" className="text-link">Trabajar con KYRUMA <span>→</span></Link>
                </div>
              </>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
