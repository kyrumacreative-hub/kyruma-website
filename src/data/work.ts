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
    "updatedAt": "2026-12-04",
    "status": "active",
    "publication": "public",
    "slug": "pequenas-luces",
    "publicId": "KYR-003",
    "client": "Pequeñas Luces",
    "publicUrl": "https://pequenasluces.kyruma.com/",
    "headline": {
      "es": "Pequeñas Luces",
      "en": "Pequeñas Luces"
    },
    "intro": {
      "es": "El podcast de las niñas de catequesis de Morata de Tajuña, con una web para encontrar episodios, historias y actividades en familia.",
      "en": "A podcast from the catechesis group in Morata de Tajuña, with a website where families can find episodes, stories and activities."
    },
    "sector": {
      "es": "Podcast y cultura local",
      "en": "Podcast and local culture"
    },
    "project": {
      "es": "Experiencia web editorial",
      "en": "Editorial web experience"
    },
    "summary": {
      "es": "Una colaboración web para conectar el archivo del podcast con una guía de Adviento y un boletín pensado para las familias.",
      "en": "A website collaboration connecting the podcast archive with an Advent guide and a newsletter for families."
    },
    "context": {
      "es": "El podcast nació en la parroquia de Morata de Tajuña. La web reúne en un solo lugar las historias y episodios para que las familias puedan descubrirlos, escucharlos y compartirlos.",
      "en": "The podcast began at the parish in Morata de Tajuña. The site gives families one place to discover, listen to and share episodes and stories."
    },
    "direction": {
      "es": "La guía de Adviento reúne tres episodios del archivo y cuatro actividades para casa. Está enlazada desde la portada y lleva al podcast y al boletín, sin sustituir sus canales de escucha.",
      "en": "The Advent guide links from the homepage to three episodes, four activities for home and the newsletter, without replacing the show’s listening channels."
    },
    "services": {
      "es": [
        "Arquitectura de contenidos",
        "Guía editorial",
        "Experiencia web"
      ],
      "en": [
        "Content architecture",
        "Editorial guide",
        "Web experience"
      ]
    },
    "evidence": {
      "es": [
        "Web y archivo de episodios",
        "Guía de Adviento en familia publicada",
        "Página de boletín actualizada"
      ],
      "en": [
        "Website and episode archive",
        "Published Advent guide for families",
        "Updated newsletter page"
      ]
    },
    "next": {
      "es": "La web puede crecer con nuevas guías a partir del archivo. Mediremos el descubrimiento y la escucha cuando haya datos disponibles.",
      "en": "The site can grow with new guides drawn from the archive. We will measure discovery and listening when data is available."
    },
    "socialLinks": [
      {
        "label": "Guía de Adviento",
        "url": "https://pequenasluces.kyruma.com/adviento"
      },
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/show/48FjmoOG82T6G9jsloYyFC"
      }
    ]
  },
  {
    "updatedAt": "2026-12-04",
    "status": "active",
    "publication": "public",
    "slug": "rihat-sax-quartet",
    "publicId": "KYR-004",
    "client": "Rihat Sax Quartet",
    "publicUrl": "https://rihatsaxquartet.kyruma.com/",
    "headline": {
      "es": "Rihat Sax Quartet",
      "en": "Rihat Sax Quartet"
    },
    "intro": {
      "es": "Una web en castellano para presentar la música y la actividad de un cuarteto de saxofones con sede en Granada.",
      "en": "A Spanish-language website presenting the music and performances of a saxophone quartet based in Granada."
    },
    "sector": {
      "es": "Música y cultura",
      "en": "Music and culture"
    },
    "project": {
      "es": "Portfolio musical y programación",
      "en": "Music portfolio and concert programming"
    },
    "summary": {
      "es": "Una colaboración web que reúne información del cuarteto y da a Ciudades 2027 una página para quienes programan conciertos.",
      "en": "A website collaboration presenting the quartet and giving concert programmers a dedicated page for its Ciudades 2027 programme."
    },
    "context": {
      "es": "Un programador necesita entender el proyecto artístico, consultar el repertorio y encontrar un canal de contacto. Esa información se organizó para que también pueda consultarse en la web.",
      "en": "Concert programmers need to understand the artistic project, review the repertoire and find a contact channel. The site makes that information easy to consult."
    },
    "direction": {
      "es": "La ficha de Ciudades mantiene las obras y los 56 minutos del programa. Desde Música y Contacto se puede consultar el repertorio o solicitar el dossier. La obra artística y la identidad del cuarteto no se atribuyen a KYRUMA.",
      "en": "The Ciudades page preserves the works and 56-minute duration. Visitors can reach the programme from Music and Contact, then request the dossier. KYRUMA does not claim authorship of the quartet’s artistic work or identity."
    },
    "services": {
      "es": [
        "Arquitectura de contenidos",
        "Experiencia web",
        "Ficha para programación cultural"
      ],
      "en": [
        "Content architecture",
        "Web experience",
        "Concert programme page"
      ]
    },
    "evidence": {
      "es": [
        "Web independiente publicada",
        "Programa Ciudades 2027 en la web",
        "Repertorio, duración y contacto público"
      ],
      "en": [
        "Published standalone website",
        "Ciudades 2027 programme page",
        "Repertoire, duration and public contact"
      ]
    },
    "next": {
      "es": "Actualizar el repertorio y las actuaciones cuando el cuarteto confirme nuevos materiales.",
      "en": "Update the repertoire and performances when the quartet confirms new materials."
    },
    "socialLinks": [
      {
        "label": "Programa Ciudades 2027",
        "url": "https://rihatsaxquartet.kyruma.com/ciudades/"
      },
      {
        "label": "Conoce a los músicos del cuarteto",
        "url": "https://rihatsaxquartet.kyruma.com/miembros/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/rihatquartet/"
      }
    ]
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
    socialLinks: [
      { label: "Guía de hoteles de Disneyland Paris", url: "https://magicbywhyso.kyruma.com/guia-hoteles-disneyland-paris" },
    ],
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
      { label: "Retratos para músicos y agrupaciones", url: "https://rmtvisual.kyruma.com/retratos-para-musicos/" },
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
