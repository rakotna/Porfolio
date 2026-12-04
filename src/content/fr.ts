import type { Content } from "./types";
import { projectImages } from "./images";

export const fr: Content = {
  title: "Développeur IA & full-stack",
  pitch:
    "Je conçois des agents IA, des outils d'automatisation et des applications web pour l'agriculture et les PME. Du prototype au déploiement.",
  availability: "Disponible · Antananarivo, Madagascar · à distance",
  nav: [
    { href: "#projets", label: "Projets" },
    { href: "#services", label: "Services" },
    { href: "#parcours", label: "Parcours" },
    { href: "#contact", label: "Contact" },
  ],
  ctaProjects: "Voir mes projets",
  ctaContact: "Me contacter",
  facts: [
    { value: "1 240+", label: "tests automatisés sur Irooa" },
    { value: "F1 0,97", label: "reconnaissance manuscrite, ScolarAI" },
    { value: "3 podiums", label: "Hack4Dev et hackathons (2025–2026)" },
  ],
  sections: {
    projects: "Projets",
    services: "Services",
    journey: "Parcours",
    experience: "Expérience",
    education: "Formation",
    languages: "Langues",
    recognition: "Distinctions et certifications",
    contact: "Contact",
  },
  moreProjects: "Autres projets et code source sur",
  services: [
    {
      title: "Agents IA et automatisation",
      text: "Agents connectés à vos outils (Pydantic AI, MCP, n8n, Make), recherche web, traitement de documents, tâches répétitives supprimées.",
    },
    {
      title: "Sites web et applications",
      text: "Sites vitrines, boutiques en ligne, tableaux de bord et applications mobiles avec React, Angular, Django, FastAPI, Spring Boot et Flutter.",
    },
    {
      title: "Données, satellite et IA appliquée",
      text: "Modèles de prédiction, vision par ordinateur et imagerie satellitaire. Collecte de données publiques dans le respect des conditions d'utilisation.",
    },
  ],
  projects: [
    {
      name: "Irooa",
      images: projectImages("irooa", "fr"),
      tag: "Marketplace agricole B2B",
      text: "Plateforme complète avec agents IA autonomes : streaming, outils dynamiques, recherche web via SearXNG privé, serveur MCP. Sécurité (JWT HttpOnly, CSRF, TOTP) et 1 240+ tests. Migration vers AWS en cours.",
      stack: ["Django", "FastAPI", "Pydantic AI", "React", "PostgreSQL", "Docker"],
      links: [{ label: "Voir la démo", href: "https://irooa.com" }],
    },
    {
      name: "Arovoly",
      images: projectImages("arovoly", "fr"),
      tag: "Prototype · Télédétection agricole",
      text: "Modèle d'IA qui estime la production selon la culture, la variété de semence, la saison, la météo et l'engrais, à partir de données satellitaires. Traçabilité des cultures incluse. Déployé en ligne.",
      stack: ["Python", "Remote sensing", "Machine Learning", "Vercel", "Render"],
      links: [
        { label: "Voir la démo", href: "https://arovoly.vercel.app" },
        { label: "Code", href: "https://github.com/rakotna/arovoly" },
      ],
    },
    {
      name: "Hack4Dev 2026",
      images: projectImages("hack4dev", "fr"),
      tag: "1er prix · Orange Digital Center",
      text: "Classification de l'âge des bâtiments à partir de séries temporelles satellitaires Landsat. Prix Low-Data F1 et Best Average F1. Notebook reproductible livré.",
      stack: ["LightGBM", "Landsat", "Python", "Séries temporelles"],
      links: [
        {
          label: "Notebook Kaggle",
          href: "https://www.kaggle.com/code/fanantenanaezra/building-age-classification",
        },
      ],
    },
    {
      name: "ScolarAI",
      images: projectImages("scolarai", "fr"),
      tag: "Projet de Master · Vision par ordinateur",
      text: "Numérisation automatique de feuilles d'examen et de bulletins. TrOCR affiné sur l'écriture et les noms malgaches : F1 de 0,97 en reconnaissance, 0,85 sur le pipeline complet.",
      stack: ["YOLO11", "docTR", "TrOCR", "FastAPI", "Flutter"],
      links: [
        { label: "Code backend", href: "https://github.com/rakotna/ScolarAi_Back" },
        { label: "Code mobile", href: "https://github.com/rakotna/M1-projet" },
      ],
    },
  ],
  skills: {
    IA: ["Pydantic AI", "OpenRouter", "MCP", "n8n", "YOLO", "TrOCR", "LightGBM"],
    "Back-end": ["Python", "Django / DRF", "FastAPI", "Spring Boot", "Node.js"],
    "Front-end": ["React", "Angular", "TypeScript", "Tailwind", "Flutter", "React Native"],
    Cloud: ["AWS (en cours)", "Docker", "GitHub Actions", "Vercel", "Cloudflare"],
    Données: ["PostgreSQL", "Redis", "MongoDB", "MySQL"],
    IoT: ["ESP32", "Arduino", "C/C++"],
  },
  experience: [
    {
      company: "Sendbazar",
      role: "Développeur full-stack, encadrement technique",
      period: "2025 – 2026",
      points: [
        "ERP d'entreprise Softiceo et plateforme e-commerce Lovapi.",
        "Encadrement d'une équipe de développeurs.",
      ],
      stack: ["Angular", "Spring Boot", "PostgreSQL", "React", "Laravel"],
    },
    {
      company: "Hackathon North Doany Discovery",
      role: "1re place, lead technique",
      period: "2025",
      points: ["Solution web et mobile de réservation touristique ; latence des APIs réduite de 40 %."],
      stack: [],
    },
    {
      company: "Val'OR",
      role: "Stage, développeur mobile et API",
      period: "2025",
      points: [
        "Application mobile Flutter : refonte de l'interface (+60 % d'amélioration de l'UX), prototypes Figma.",
        "Création et documentation d'APIs REST ; encadrement d'un développeur.",
      ],
      stack: ["Flutter", "Dart", "Figma", "REST"],
    },
  ],
  education: [
    {
      title: "Master 2, Sécurité informatique et IA",
      place: "Université d'Antsiranana",
      period: "en cours",
    },
    {
      title: "École 42 Antananarivo",
      place: "Cursus par projets",
      period: "depuis 2026",
    },
    {
      title: "Licence Mathématiques-Informatique",
      place: "Université d'Antsiranana, major de promotion, mention Très Bien",
      period: "2021 – 2024",
    },
  ],
  languages: "Français courant · Malagasy langue maternelle · Anglais professionnel",
  recognition: [
    "1er prix Hack4Dev 2026, Data Science (Low-Data F1 et Best Average F1)",
    "1er prix Hackathon North Doany Discovery 2025 (RedShalk)",
    "2e prix Orange Summer Challenge 2026",
    "Formation installation de caméras HIKVISION, certificat 2025",
    "Programme Héros AWS (montée en compétences AWS), en cours",
  ],
  contactText:
    "Un projet d'automatisation, d'agent IA ou d'application ? Décrivez votre besoin, je réponds par email.",
  form: {
    terminal: "nouveau-message",
    name: "Nom",
    email: "Email",
    project: "Votre projet",
    placeholder: "Décrivez votre besoin et votre délai.",
    submit: "Envoyer le message",
    sending: "Envoi en cours…",
    success: "Message envoyé, merci ! Je vous réponds rapidement par email.",
    error: "L'envoi a échoué. Réessayez ou écrivez directement à",
  },
  a11y: {
    skipLink: "Aller au contenu",
    mainNav: "Navigation principale",
    langGroup: "Sélection de la langue",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    portrait: "Portrait de",
    technologies: "Technologies",
    gallery: {
      open: "Agrandir les captures de",
      close: "Fermer la galerie",
      prev: "Image précédente",
      next: "Image suivante",
      screenshots: "captures",
    },
  },
};
