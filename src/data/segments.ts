export type Segment = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  problem: string;
  outcomes: string[];
  services: { title: string; body: string; href: string; label: string }[];
  proof: string;
};

export const segments: Segment[] = [
  {
    slug: "negocios-locales",
    eyebrow: "NEGOCIOS LOCALES / GRANADA Y MADRID",
    title: "Tu negocio ha crecido. Que también se note.",
    description: "Marca, mensaje y web para clínicas, despachos, academias, estudios, comercios y proyectos de hostelería que ya ofrecen más de lo que su presencia comunica.",
    problem: "Cuando la experiencia real es mejor que la primera impresión, la marca pierde oportunidades antes de que exista una conversación. Ordenamos lo esencial para que una persona entienda qué haces, por qué confiar y cómo dar el siguiente paso.",
    outcomes: ["Una propuesta que se entiende rápido", "Una identidad coherente en web, redes y espacio", "Un camino claro hacia consulta, reserva o compra", "Prioridades realistas para invertir sin rehacerlo todo"],
    services: [
      { title: "Diagnóstico", body: "Mide en diez puntos dónde existe una brecha de percepción.", href: "/diagnostico", label: "Hacer el diagnóstico" },
      { title: "KYRUMA Express", body: "Resuelve una pieza concreta con alcance y precio claros.", href: "/express/servicios", label: "Ver servicios Express" },
      { title: "Proyecto", body: "Alineamos estrategia, identidad y experiencia digital dentro de una sola dirección.", href: "/#contact", label: "Contar el proyecto" },
    ],
    proof: "Trabajamos desde Granada y podemos colaborar de forma presencial o remota. No prometemos métricas que todavía no existen: mostramos decisiones, entregables y evidencia verificable.",
  },
  {
    slug: "pymes",
    eyebrow: "PYMES / SERVICIOS B2B",
    title: "La empresa de hoy no debería parecer la de ayer.",
    description: "Dirección de marca y experiencia digital para empresas de servicios, consultoras y proyectos ambiciosos cuyo producto ha evolucionado más rápido que su mensaje.",
    problem: "Una oferta más madura necesita una forma más clara de explicarse. Si ventas, web y marca cuentan versiones distintas, el mercado percibe fricción. KYRUMA conecta las decisiones estratégicas con el sistema visual y digital que las hace visibles.",
    outcomes: ["Posicionamiento y mensaje compartidos por el equipo", "Arquitectura de oferta más comprensible", "Identidad preparada para crecer", "Web orientada a conversaciones de mayor valor"],
    services: [
      { title: "Estrategia de marca", body: "Definimos posición, propuesta, mensaje y criterios de decisión.", href: "/services/brand-strategy", label: "Ver estrategia" },
      { title: "Identidad visual", body: "Construimos un sistema reconocible, no una colección de piezas aisladas.", href: "/services/visual-identity", label: "Ver identidad" },
      { title: "Experiencia web", body: "Convertimos la dirección definida en una experiencia clara, medible y mantenible.", href: "/services/web-experience", label: "Ver experiencia web" },
    ],
    proof: "Cada proyecto se plantea con alcance, fases y revisiones por escrito. La evidencia publicada se limita a lo que puede demostrarse.",
  },
  {
    slug: "cultura-musica",
    eyebrow: "CULTURA / MÚSICA",
    title: "Una presencia a la altura de lo que ocurre en escena.",
    description: "Marca, dosieres, contenidos y webs para músicos, ensembles, academias, festivales y proyectos culturales que necesitan presentarse con claridad sin perder personalidad.",
    problem: "Muchos proyectos culturales acumulan biografías, fotografías, vídeos y enlaces sin convertirlos en una experiencia útil para público, prensa o contratación. Ordenamos ese material y construimos una dirección que sea expresiva y práctica a la vez.",
    outcomes: ["Biografía y propuesta artística claras", "Material de contratación fácil de consultar", "Archivo visual y audiovisual bien organizado", "Web y redes que parecen parte del mismo proyecto"],
    services: [
      { title: "Pieza Express", body: "Cartel, dossier breve, textos o contenidos para resolver una necesidad inmediata.", href: "/express/servicios", label: "Ver opciones asequibles" },
      { title: "Identidad y dossier", body: "Una base visual y verbal coherente para presentar el proyecto.", href: "/#contact", label: "Consultar identidad y dossier" },
      { title: "Web artística", body: "Repertorio, agenda, materiales, prensa y contacto en una experiencia responsive.", href: "#webs-en-practica", label: "Ver ejemplos de webs artísticas" },
    ],
    proof: "KYRUMA conoce el sector desde dentro. Esa cercanía ayuda a diseñar para las necesidades reales de artistas, programadores, centros y audiencias.",
  },
];

export function getSegment(slug: string) {
  return segments.find((segment) => segment.slug === slug);
}
