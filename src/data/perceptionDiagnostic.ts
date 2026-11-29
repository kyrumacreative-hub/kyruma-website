export type DiagnosticLocale = "es" | "en";

type Localized = Readonly<Record<DiagnosticLocale, string>>;

export type DiagnosticQuestion = {
  readonly id: string;
  readonly title: Localized;
  readonly hint: Localized;
};

export const diagnosticQuestions: readonly DiagnosticQuestion[] = [
  { id: "message", title: { es: "Mensaje", en: "Message" }, hint: { es: "Una persona nueva entiende qué haces y para quién en menos de diez segundos.", en: "A new visitor understands what you do and for whom in under ten seconds." } },
  { id: "positioning", title: { es: "Posicionamiento", en: "Positioning" }, hint: { es: "Tu propuesta explica por qué deberían elegirte frente a alternativas parecidas.", en: "Your proposition explains why someone should choose you over similar alternatives." } },
  { id: "identity", title: { es: "Identidad", en: "Identity" }, hint: { es: "La identidad visual representa el nivel y la personalidad actuales del negocio.", en: "Your visual identity reflects the business's current level and personality." } },
  { id: "consistency", title: { es: "Coherencia", en: "Consistency" }, hint: { es: "Web, redes, presentaciones y materiales parecen parte de la misma marca.", en: "Your website, social channels, presentations and materials feel like one brand." } },
  { id: "website", title: { es: "Web", en: "Website" }, hint: { es: "La web refleja lo que el negocio es hoy, no una etapa anterior.", en: "Your website reflects the business today, not an earlier stage." } },
  { id: "clarity", title: { es: "Oferta", en: "Offer" }, hint: { es: "Servicios, productos y siguiente paso están explicados con claridad.", en: "Services, products and the next step are explained clearly." } },
  { id: "trust", title: { es: "Confianza", en: "Trust" }, hint: { es: "Existen pruebas, casos o señales verificables que reducen la incertidumbre.", en: "There is verifiable evidence, work or proof that reduces uncertainty." } },
  { id: "audience", title: { es: "Audiencia", en: "Audience" }, hint: { es: "El lenguaje y las prioridades conectan con las personas que quieres atraer.", en: "Your language and priorities connect with the people you want to attract." } },
  { id: "conversion", title: { es: "Conversión", en: "Conversion" }, hint: { es: "Cada canal ofrece una acción siguiente visible y razonable.", en: "Every channel offers a visible, reasonable next action." } },
  { id: "evolution", title: { es: "Evolución", en: "Evolution" }, hint: { es: "La marca puede crecer sin improvisar de nuevo cada pieza o decisión.", en: "The brand can grow without reinventing every asset or decision." } },
] as const;

export const diagnosticOptions = [
  { value: 0, label: { es: "No todavía", en: "Not yet" } },
  { value: 1, label: { es: "A veces", en: "Sometimes" } },
  { value: 2, label: { es: "Sí, con claridad", en: "Yes, clearly" } },
] as const;

export function diagnosticResult(score: number, locale: DiagnosticLocale) {
  const normalized = Math.max(0, Math.min(20, Math.round(score)));
  if (normalized <= 7) return {
    score: normalized,
    title: locale === "es" ? "La percepción está frenando al negocio." : "Perception is holding the business back.",
    body: locale === "es" ? "Hay una distancia importante entre lo que haces y cómo se entiende. Empieza por mensaje, oferta y siguiente paso antes de rediseñar piezas aisladas." : "There is a significant distance between what you do and how it is understood. Start with message, offer and next action before redesigning isolated assets.",
  };
  if (normalized <= 14) return {
    score: normalized,
    title: locale === "es" ? "La base existe, pero no trabaja como un sistema." : "The foundation exists, but it is not working as a system.",
    body: locale === "es" ? "Algunas partes transmiten bien el valor y otras lo debilitan. La oportunidad está en alinear mensaje, identidad, web y canales bajo una sola dirección." : "Some parts communicate your value well while others weaken it. The opportunity is to align message, identity, website and channels under one direction.",
  };
  return {
    score: normalized,
    title: locale === "es" ? "La percepción está bastante alineada." : "Perception is largely aligned.",
    body: locale === "es" ? "La marca ya representa bien al negocio. El siguiente paso es localizar fricciones concretas, reforzar evidencia y mantener la coherencia mientras evoluciona." : "The brand already represents the business well. The next step is to find specific friction, strengthen evidence and maintain consistency as it evolves.",
  };
}
