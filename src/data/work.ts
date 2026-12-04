export type WorkLocale = "es" | "en";

type LocalizedText = Readonly<Record<WorkLocale, string>>;

export interface WorkCase {
  readonly slug: string;
  readonly publicId: string;
  readonly client: string;
  readonly publicUrl?: string;
  readonly updatedAt: string;
  readonly status: "active" | "completed";
  readonly publication: "public" | "hold";
  readonly origin?: "studio";
  readonly headline: LocalizedText;
  readonly intro: LocalizedText;
  readonly sector: LocalizedText;
  readonly project: LocalizedText;
  readonly summary: LocalizedText;
  readonly context: LocalizedText;
  readonly direction: LocalizedText;
  readonly services: Readonly<Record<WorkLocale, readonly string[]>>;
  readonly evidence: Readonly<Record<WorkLocale, readonly string[]>>;
  readonly next: LocalizedText;
  readonly socialLinks?: readonly { readonly label: string; readonly url: string }[];
}

const allWorkCases: readonly WorkCase[] = [
  {
    slug: "pequenas-luces",
    publicId: "KYR-003",
    client: "Pequeñas Luces",
    publicUrl: "https://open.spotify.com/show/48FjmoOG82T6G9jsloYyFC",
    updatedAt: "2026-10-04",
    status: "active",
    publication: "hold",
    headline: { es: "Pequeñas Luces", en: "Pequeñas Luces" },
    intro: {
      es: "Un podcast infantil que cuenta la fe con la espontaneidad, la alegría y la mirada de sus jóvenes protagonistas.",
      en: "A children's podcast sharing faith through the spontaneity, joy and perspective of its young hosts.",
    },
    sector: { es: "Podcast y comunidad", en: "Podcast and community" },
    project: { es: "Experiencia web editorial", en: "Editorial web experience" },
    summary: {
      es: "Un proyecto cliente en fase de Discovery para reunir episodios, historias y comunidad alrededor del podcast Pequeñas Luces. La fase actual está a la espera de continuación.",
      en: "A client project in Discovery focused on bringing together episodes, stories and community around the Pequeñas Luces podcast. The current phase is awaiting continuation.",
    },
    context: {
      es: "Pequeñas Luces nace del grupo de postcomunión de la Parroquia Nuestra Señora de la Concepción de Morata de Tajuña. Hoy vive principalmente en el podcast y en redes sociales.",
      en: "Pequeñas Luces grew from the post-communion group at Nuestra Señora de la Concepción parish in Morata de Tajuña. Today it lives primarily through its podcast and social channels.",
    },
    direction: {
      es: "La dirección de trabajo desarrollada por KYRUMA plantea un pequeño magazine vivo —podcast, blog, comunidad y newsletter— respetando su identidad alegre y evitando una expresión institucional. El alcance publicado seguirá condicionado por evidencia y permiso.",
      en: "KYRUMA’s working direction proposes a lively small magazine — podcast, blog, community and newsletter — preserving its joyful identity and avoiding an institutional tone. Any published scope remains subject to evidence and permission.",
    },
    services: {
      es: ["Arquitectura de contenidos", "Experiencia web", "Podcast", "Blog editorial", "Comunidad y newsletter"],
      en: ["Content architecture", "Web experience", "Podcast", "Editorial blog", "Community and newsletter"],
    },
    evidence: {
      es: ["Cliente KYR-003 confirmado", "Discovery recibido", "Podcast oficial activo en Spotify", "Dirección de identidad/web documentada"],
      en: ["KYR-003 client status confirmed", "Discovery received", "Official podcast active on Spotify", "Identity/web direction documented"],
    },
    next: {
      es: "La siguiente fase se reanudará cuando Pequeñas Luces confirme la continuación. El caso permanece en HOLD para portfolio hasta registrar permiso y evidencia suficiente.",
      en: "The next phase will resume when Pequeñas Luces confirms continuation. The case remains on HOLD for portfolio use until permission and sufficient evidence are recorded.",
    },
    socialLinks: [
      { label: "Spotify", url: "https://open.spotify.com/show/48FjmoOG82T6G9jsloYyFC" },
      { label: "Canales oficiales", url: "https://linktr.ee/peque.luces" },
    ],
  },
  {
    slug: "rihat-sax-quartet",
    publicId: "KYR-004",
    client: "Rihat Sax Quartet",
    publicUrl: "https://museosanjuandedios.es/index.php?id=345&seccion=actividades",
    updatedAt: "2026-10-04",
    status: "active",
    publication: "hold",
    headline: { es: "Rihat Sax Quartet", en: "Rihat Sax Quartet" },
    intro: {
      es: "Cuatro saxofones, una formación común y una presencia musical que encuentra su fuerza en el conjunto.",
      en: "Four saxophones, a shared musical background and a stage presence shaped by the strength of the ensemble.",
    },
    sector: { es: "Música y cultura", en: "Music and culture" },
    project: { es: "Proyecto en documentación", en: "Project being documented" },
    summary: {
      es: "Rihat Sax Quartet está incorporado al archivo interno de KYRUMA con una ficha de trabajo basada únicamente en evidencia verificable y todavía no publicada.",
      en: "Rihat Sax Quartet is included in KYRUMA’s internal archive with a working record based only on verifiable evidence and not yet published.",
    },
    context: {
      es: "Rihat Sax Quartet es una agrupación formada en el Real Conservatorio Superior de Música Victoria Eugenia de Granada, con actividad concertística documentada en la ciudad.",
      en: "Rihat Sax Quartet is an ensemble formed at Granada's Real Conservatorio Superior de Música Victoria Eugenia, with documented concert activity in the city.",
    },
    direction: {
      es: "La ficha permanece en preparación y en HOLD. El alcance creativo de KYRUMA, los materiales visuales y los entregables solo se incorporarán cuando exista evidencia y permiso aprobados.",
      en: "The record remains in preparation and on HOLD. KYRUMA's creative scope, visual materials and deliverables will only be added once evidence and permission are approved.",
    },
    services: {
      es: ["Documentación de proyecto", "Dirección pendiente de publicación"],
      en: ["Project documentation", "Direction pending publication"],
    },
    evidence: {
      es: ["Agrupación vinculada al RCSM Victoria Eugenia", "Actividad concertística pública documentada", "Proyecto incorporado al archivo KYRUMA"],
      en: ["Ensemble linked to RCSM Victoria Eugenia", "Documented public concert activity", "Project added to the KYRUMA archive"],
    },
    next: {
      es: "Completaremos este caso con el alcance, la dirección visual y los entregables aprobados del proyecto, sin adelantar información no verificada.",
      en: "We will complete this case with the project's approved scope, visual direction and deliverables, without anticipating unverified information.",
    },
  },
  {
    slug: "magic-by-whyso",
    publicId: "KYR-002",
    client: "Magic By Whyso",
    publicUrl: "https://magicbywhyso.kyruma.com",
    updatedAt: "2026-10-07",
    status: "completed",
    publication: "public",
    headline: { es: "Magic By Whyso", en: "Magic By Whyso" },
    intro: {
      es: "Una marca de experiencias de viaje construyendo una expresión propia y una forma más clara de convertir interés en reserva.",
      en: "A travel experiences brand building a distinctive expression and a clearer path from interest to booking.",
    },
    sector: {
      es: "Experiencias de viaje",
      en: "Travel experiences",
    },
    project: {
      es: "Dirección digital y experiencia web",
      en: "Digital direction and web experience",
    },
    summary: {
      es: "Un proyecto entregado para ordenar materiales de marca existentes y convertirlos en una experiencia digital clara, reconocible y preparada para reservas.",
      en: "A delivered project that organised existing brand materials into a clear, recognizable digital experience built around bookings.",
    },
    context: {
      es: "Magic By Whyso llega con una identidad en desarrollo, materiales de marca, referencias visuales y un flujo de reservas que deben convivir dentro de una misma experiencia.",
      en: "Magic By Whyso brings together an evolving identity, brand materials, visual references and a booking flow that need to work as one experience.",
    },
    direction: {
      es: "KYRUMA conectó Discovery, dirección creativa y diseño web alrededor de una identidad y materiales de marca preexistentes del cliente. El caso se publica únicamente dentro de ese alcance documentado: no atribuimos a KYRUMA el logo ni la identidad original.",
      en: "KYRUMA connected Discovery, creative direction and web design around the client’s pre-existing identity and brand materials. This case is published only within that documented scope: KYRUMA does not claim authorship of the original logo or identity.",
    },
    services: {
      es: ["Discovery", "Dirección creativa", "Experiencia web", "Flujo de reservas"],
      en: ["Discovery", "Creative direction", "Web experience", "Booking flow"],
    },
    evidence: {
      es: ["Discovery recibido", "Materiales de identidad aportados por el cliente revisados", "Dirección creativa definida", "Web y activos digitales entregados"],
      en: ["Discovery received", "Client-provided identity materials reviewed", "Creative direction defined", "Web and digital assets delivered"],
    },
    next: {
      es: "El proyecto está entregado. Este caso permanece deliberadamente limitado a trabajo y entregables verificables; no publicamos métricas de rendimiento que no estén documentadas.",
      en: "The project is delivered. This case is deliberately limited to verifiable work and deliverables; no undocumented performance metrics are published.",
    },
  },
  {
    slug: "raul-marques-de-la-torre",
    publicId: "KYR-001",
    client: "Raúl Marqués de la Torre",
    publicUrl: "https://raulmarquesdelatorre.com",
    updatedAt: "2026-12-04",
    status: "active",
    publication: "public",
    origin: "studio",
    headline: {
      es: "Raúl Marqués de la Torre",
      en: "Raúl Marqués de la Torre",
    },
    intro: {
      es: "Un portfolio profesional para Raúl Marqués de la Torre, saxofonista clásico en formación entre Madrid y Granada.",
      en: "A professional portfolio for Raúl Marqués de la Torre, a classical saxophonist studying in Granada with ties to Madrid.",
    },
    sector: {
      es: "Música y cultura",
      en: "Music and culture",
    },
    project: {
      es: "Portfolio artístico y experiencia web",
      en: "Artist portfolio and web experience",
    },
    summary: {
      es: "De un archivo editorial a un portfolio musical centrado en el saxofón clásico: formación, repertorio, trayectoria y contacto para proyectos artísticos.",
      en: "From an editorial archive to a classical saxophone portfolio covering training, repertoire, performance experience and enquiries about artistic projects.",
    },
    context: {
      es: "La web anterior mezclaba música, estilo y vida personal. La nueva etapa necesitaba poner el saxofón en primer plano y mostrar una trayectoria todavía en formación. Es un proyecto del fundador de KYRUMA, no una referencia de un cliente externo.",
      en: "The previous site combined music, style and personal interests. The next step was to put the saxophone first and reflect a career still in development. This is a project for KYRUMA’s founder, not an external client reference.",
    },
    direction: {
      es: "La web organiza la biografía, el repertorio, la formación y la actividad musical. El material de prensa y el contacto tienen un espacio propio para facilitar que alguien conozca su trabajo y pueda proponerle una colaboración.",
      en: "The site brings biography, repertoire, training and performance activity into a clear structure. Dedicated press and contact sections make it easier to learn about his work and propose a collaboration.",
    },
    services: {
      es: ["Posicionamiento artístico", "Arquitectura de contenidos", "Experiencia web"],
      en: ["Artist positioning", "Content architecture", "Web experience"],
    },
    evidence: {
      es: ["Portfolio musical publicado", "Biografía, formación y repertorio en la web", "Material de prensa descargable", "Contacto para propuestas y colaboraciones"],
      en: ["Published music portfolio", "Biography, training and repertoire on the site", "Downloadable press materials", "Contact for proposals and collaborations"],
    },
    next: {
      es: "La web está preparada para incorporar nuevas interpretaciones y actuaciones a medida que se confirmen. No se publican métricas de impacto sin datos verificados.",
      en: "The site can grow to include new recordings and confirmed performances. No impact metrics are published without verified data.",
    },
    socialLinks: [
      { label: "Instagram", url: "https://www.instagram.com/raulmarquesdlt/" },
      { label: "TikTok", url: "https://www.tiktok.com/@raulmarquesdlt" },
      { label: "YouTube", url: "https://www.youtube.com/@raulmarquesdlt" },
      { label: "Facebook", url: "https://www.facebook.com/rauul.mt28/" },
    ],
  },
  {
    slug: "rmt-visual",
    publicId: "RMT VISUAL",
    client: "RMT Visual",
    publicUrl: "https://rmtvisual.kyruma.com/",
    updatedAt: "2026-12-04",
    status: "active",
    publication: "public",
    origin: "studio",
    headline: { es: "RMT Visual", en: "RMT Visual" },
    intro: {
      es: "Una web para el proyecto fotográfico de Raúl Marqués de la Torre, independiente de su portfolio como saxofonista.",
      en: "A website for Raúl Marqués de la Torre’s photography project, separate from his saxophone portfolio.",
    },
    sector: { es: "Fotografía y cultura", en: "Photography and culture" },
    project: { es: "Dirección visual y portfolio web", en: "Visual direction and web portfolio" },
    summary: {
      es: "Un portfolio fotográfico con tres series y una página de contratación para conciertos y eventos culturales. Las imágenes son del propio proyecto.",
      en: "A photography portfolio with three series and a dedicated enquiries page for concerts and cultural events. The photographs come from the project itself.",
    },
    context: {
      es: "Raúl necesitaba presentar su trabajo detrás de la cámara sin mezclarlo con su trayectoria musical. El reto era pasar de una galería a una web donde una persona interesada pudiera conocer su mirada y pedir presupuesto.",
      en: "Raúl needed to present his work behind the camera without mixing it with his music career. The challenge was to turn a gallery into a site where prospective clients could see his approach and request a quote.",
    },
    direction: {
      es: "La web ordena las fotografías en Escena, Retratos y Oficio. Una página independiente presenta la cobertura de conciertos y eventos culturales, con ejemplos reales y un correo preparado para solicitar presupuesto.",
      en: "The site organises the photographs into Performance, Portraits and Craft. A dedicated page presents concert and cultural event coverage, with examples and a prefilled email for enquiries.",
    },
    services: {
      es: ["Dirección visual", "Arquitectura de contenidos", "Portfolio web", "Recorrido de contratación"],
      en: ["Visual direction", "Content architecture", "Web portfolio", "Enquiry flow"],
    },
    evidence: {
      es: ["Web independiente publicada", "Galería de fotografía propia", "Página de fotografía de conciertos", "Solicitud de presupuesto por correo"],
      en: ["Published standalone website", "Gallery of original photography", "Concert photography service page", "Email enquiry flow"],
    },
    next: {
      es: "El portfolio irá creciendo con nuevos trabajos que se puedan mostrar. No se publican cifras de visitas, encargos o impacto sin datos verificados.",
      en: "The portfolio will grow as new work becomes available to share. Traffic, bookings and impact figures will only be included once verified.",
    },
    socialLinks: [
      { label: "Fotografía de conciertos", url: "https://rmtvisual.kyruma.com/fotografia-de-conciertos/" },
      { label: "Instagram", url: "https://www.instagram.com/rmtvisual/" },
    ],
  },
] as const;

export const workCases: readonly WorkCase[] = allWorkCases.filter((item) => item.publication === "public");

export function getWorkCase(slug: string): WorkCase | undefined {
  return workCases.find((item) => item.slug === slug);
}

export function workCaseStatus(workCase: WorkCase, lang: WorkLocale) {
  if (workCase.origin === "studio") return lang === "es" ? "Proyecto propio" : "Studio project";
  if (workCase.status === "completed") return lang === "es" ? "Proyecto entregado" : "Completed project";
  return lang === "es" ? "Proyecto activo" : "Active project";
}
