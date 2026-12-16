import { CONTENT, PROFILE, type Lang } from "./content";

export const SITE = "https://www.rakotna.me";
export const LANG_PATH: Record<Lang, string> = { fr: "/", en: "/en/" };

export function langFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

const META: Record<
  Lang,
  { title: string; description: string; ogDescription: string; imageAlt: string; locale: string }
> = {
  fr: {
    title: "Ezra Rakotoarimanga · Développeur IA & full-stack",
    description:
      "Développeur IA & full-stack (3 ans d'expérience) à Antananarivo, ouvert au freelance et au CDI. Agents IA, automatisation n8n, React/TypeScript, Python, Java et Vision par ordinateur. Lauréat Hack4Dev & Redshalk Inclusion 2026.",
    ogDescription:
      "3 ans d'expérience · Agents IA, automatisation n8n et applications web/mobiles (React, TypeScript, Python, Java). Freelance et CDI.",
    imageAlt: "Ezra Fanantenana Rakotoarimanga — Développeur IA & full-stack",
    locale: "fr_FR",
  },
  en: {
    title: "Ezra Rakotoarimanga · AI & Full-Stack Developer",
    description:
      "AI & full-stack developer (3 years experience) in Antananarivo, open to freelance and full-time roles. AI agents, n8n automation, React/TypeScript, Python, Java, and Computer Vision. Hack4Dev & Redshalk Inclusion 2026 winner.",
    ogDescription:
      "3 years experience · AI agents, n8n automation, and web/mobile apps (React, TypeScript, Python, Java). Freelance or full-time.",
    imageAlt: "Ezra Fanantenana Rakotoarimanga — AI & Full-Stack Developer",
    locale: "en_US",
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Données structurées schema.org (ProfilePage + Person + Projets) pour les résultats Google. */
function jsonLd(lang: Lang) {
  const m = META[lang];
  const content = CONTENT[lang];
  const projectList = content.projects.map((p, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "CreativeWork",
      name: p.name,
      headline: p.tag,
      description: `${p.problem} ${p.solution} ${p.result}`,
      keywords: p.stack.join(", "),
      url: p.links[0]?.href ?? `${SITE}${LANG_PATH[lang]}#projets`,
      ...(p.images[0] ? { image: `${SITE}/projects/${p.images[0].src}.webp` } : {}),
    },
  }));

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE + LANG_PATH[lang],
    inLanguage: lang,
    description: m.description,
    mainEntity: {
      "@type": "Person",
      name: PROFILE.name,
      alternateName: ["Ezra Rakotoarimanga", "rakotna", "Ezra Fanantenana RAKOTOARIMANGA"],
      jobTitle: lang === "fr" ? "Développeur IA & full-stack" : "AI & Full-Stack Developer",
      description: content.pitch,
      url: SITE + "/",
      image: SITE + "/profile.webp",
      email: "mailto:" + PROFILE.email,
      address: { "@type": "PostalAddress", addressLocality: "Antananarivo", addressCountry: "MG" },
      sameAs: [PROFILE.github, PROFILE.linkedin, "https://www.kaggle.com/fanantenanaezra"],
      hasOccupation: {
        "@type": "Occupation",
        name: lang === "fr" ? "Ingénieur IA & Développeur Full-Stack" : "AI Engineer & Full-Stack Developer",
        skills: "Pydantic AI, MCP, OpenRouter, n8n, React, TypeScript, Node.js, Python, Django, FastAPI, Java, Spring Boot, Docker, AWS, Computer Vision",
      },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "ENSET, Université d'Antsiranana" },
        { "@type": "EducationalOrganization", name: "42 Antananarivo" },
      ],
      award: [
        "1er prix Hack4Dev 2026 (Data Science) – Orange Digital Center",
        "2e prix Orange Summer Challenge 2026",
        "3e place Hackathon Redshalk Inclusion 2026 – Signmada",
        "1er prix Hackathon North Doany Discovery 2025",
      ],
      knowsAbout: [
        "Agents IA",
        "LLMOps",
        "Pydantic AI",
        "Model Context Protocol",
        "OpenRouter",
        "SearXNG",
        "n8n",
        "Webhooks & Cron",
        "Computer Vision",
        "YOLO11s-OBB",
        "TrOCR",
        "LightGBM",
        "Remote Sensing",
        "Django",
        "FastAPI",
        "React",
        "TypeScript",
        "Node.js",
        "Angular",
        "Spring Boot",
        "Kotlin",
        "Flutter",
        "Docker",
        "PostgreSQL",
        "AWS",
      ],
      knowsLanguage: ["fr", "mg", "en"],
    },
    hasPart: {
      "@type": "ItemList",
      name: content.sections.projects,
      itemListElement: projectList,
    },
  };
  // « < » échappé pour ne jamais fermer la balise <script> par accident
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Retourne les images indexables d'une langue pour le sitemap XML. */
export function getSitemapImages(lang: Lang): Array<{ loc: string; title: string }> {
  const images: Array<{ loc: string; title: string }> = [
    { loc: `${SITE}/profile.webp`, title: META[lang].imageAlt },
  ];
  for (const project of CONTENT[lang].projects) {
    for (const img of project.images) {
      images.push({
        loc: `${SITE}/projects/${img.src}.webp`,
        title: `${project.name} — ${img.alt}`,
      });
    }
  }
  return images;
}

/** Balises <head> propres à une langue : titre, description, canonical, hreflang, Open Graph, JSON-LD. */
export function renderHead(lang: Lang): string {
  const m = META[lang];
  const url = SITE + LANG_PATH[lang];
  const other: Lang = lang === "fr" ? "en" : "fr";
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta name="author" content="${esc(PROFILE.name)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="fr" href="${SITE}${LANG_PATH.fr}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}${LANG_PATH.en}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}${LANG_PATH.fr}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="rakotna.me" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.ogDescription)}" />`,
    `<meta property="og:image" content="${SITE}/og-image.jpg" />`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${m.locale}" />`,
    `<meta property="og:locale:alternate" content="${META[other].locale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.ogDescription)}" />`,
    `<meta name="twitter:image" content="${SITE}/og-image.jpg" />`,
    `<meta name="twitter:image:alt" content="${esc(m.imageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd(lang)}</script>`,
  ].join("\n    ");
}
