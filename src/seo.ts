import { PROFILE, type Lang } from "./content";

export const SITE = "https://www.rakotna.me";
export const LANG_PATH: Record<Lang, string> = { fr: "/", en: "/en/" };

export function langFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

const META: Record<Lang, { title: string; description: string; ogDescription: string; locale: string }> = {
  fr: {
    title: "Ezra Rakotoarimanga · Développeur IA & full-stack",
    description:
      "Développeur IA & full-stack à Antananarivo (Madagascar), ouvert au freelance et au CDI. Agents IA, automatisation, applications web et télédétection agricole. 1er prix Hack4Dev 2026.",
    ogDescription:
      "Agents IA, automatisation et applications web pour l'agriculture et les PME. Freelance et CDI, à distance.",
    locale: "fr_FR",
  },
  en: {
    title: "Ezra Rakotoarimanga · AI & Full-Stack Developer",
    description:
      "AI & full-stack developer based in Antananarivo, Madagascar, open to freelance and full-time roles. AI agents, automation, web apps and agricultural remote sensing. 1st prize Hack4Dev 2026.",
    ogDescription:
      "AI agents, automation and web applications for agriculture and SMEs. Freelance or full-time, remote.",
    locale: "en_US",
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Données structurées schema.org (ProfilePage + Person) pour les résultats Google. */
function jsonLd(lang: Lang) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE + LANG_PATH[lang],
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      name: PROFILE.name,
      alternateName: "Ezra Rakotoarimanga",
      jobTitle: lang === "fr" ? "Développeur IA & full-stack" : "AI & Full-Stack Developer",
      url: SITE + "/",
      image: SITE + "/profile.webp",
      email: "mailto:" + PROFILE.email,
      address: { "@type": "PostalAddress", addressLocality: "Antananarivo", addressCountry: "MG" },
      sameAs: [PROFILE.github, PROFILE.linkedin, "https://www.kaggle.com/fanantenanaezra"],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Université d'Antsiranana" },
        { "@type": "EducationalOrganization", name: "42 Antananarivo" },
      ],
      award: [
        "1er prix Hack4Dev 2026 (Data Science) – Orange Digital Center",
        "1er prix Hackathon North Doany Discovery 2025",
        "2e prix Orange Summer Challenge 2026",
        "3e place Hackathon Redshalk Inclusion 2026 – Signmada",
      ],
      knowsAbout: [
        "Agents IA",
        "LLMOps",
        "Pydantic AI",
        "Model Context Protocol",
        "n8n",
        "Computer Vision",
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
      ],
      knowsLanguage: ["fr", "mg", "en"],
    },
  };
  // « < » échappé pour ne jamais fermer la balise <script> par accident
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Balises <head> propres à une langue : titre, description, canonical, hreflang, Open Graph, JSON-LD. */
export function renderHead(lang: Lang): string {
  const m = META[lang];
  const url = SITE + LANG_PATH[lang];
  const other: Lang = lang === "fr" ? "en" : "fr";
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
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
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${m.locale}" />`,
    `<meta property="og:locale:alternate" content="${META[other].locale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.ogDescription)}" />`,
    `<meta name="twitter:image" content="${SITE}/og-image.jpg" />`,
    `<script type="application/ld+json">${jsonLd(lang)}</script>`,
  ].join("\n    ");
}
