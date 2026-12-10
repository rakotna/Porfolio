import type { Content } from "./types";
import { projectImages } from "./images";

export const fr: Content = {
  title: "Développeur IA & full-stack",
  pitch:
    "Je conçois des agents IA, des outils d'automatisation et des applications web pour l'agriculture et les PME. Du prototype au déploiement.",
  availability: "Freelance et CDI · Antananarivo · à distance",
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
  caseLabels: { problem: "Problème", solution: "Solution", result: "Résultat" },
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
      problem: "Producteurs et acheteurs agricoles échangent sans prix de référence, sans paiement sécurisé ni suivi des livraisons.",
      solution: "Marketplace B2B avec prix estimé par IA, paiement séquestre et suivi de livraison. Agents IA autonomes (Pydantic AI, MCP, recherche web via SearXNG privé), toujours soumis à validation humaine.",
      result: "Plateforme en production conçue de A à Z, avec plus de 1 240 tests automatisés et une sécurité JWT HttpOnly, CSRF et TOTP. Migration AWS en cours.",
      stack: ["Django", "FastAPI", "Pydantic AI", "React", "PostgreSQL", "Docker"],
      links: [{ label: "Voir la démo", href: "https://irooa.com" }],
    },
    {
      name: "Arovoly",
      images: projectImages("arovoly", "fr"),
      tag: "Prototype · Télédétection agricole",
      problem: "Estimer une récolte à l'avance, sans campagnes de mesures terrain coûteuses.",
      solution: "Modèle d'IA qui croise imagerie satellite, culture, variété de semence, saison, météo et engrais. Traçabilité des cultures intégrée.",
      result: "Prototype déployé en ligne (Vercel, Render), avec une démo accessible.",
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
      problem: "Dater des bâtiments à partir d'images satellites, avec très peu de données étiquetées et des villes qui ne se ressemblent pas.",
      solution: "Modèle STAR : cubes spatio-temporels Landsat, harmonisation spectrale entre villes (Madrid → Amsterdam), LightGBM avec adaptation transductive.",
      result: "1er prix, Best Low-Data F1 et Best Average F1. Notebook reproductible public sur Kaggle.",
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
      problem: "Recopier à la main les notes des copies papier est lent et source d'erreurs.",
      solution: "Détection des zones (YOLO11-OBB, docTR) puis lecture manuscrite avec TrOCR, affiné sur l'écriture et les noms malgaches. Application Flutter et API FastAPI.",
      result: "F1 de 0,97 en reconnaissance manuscrite, et 0,85 sur l'ensemble du pipeline.",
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
      role: "Développeur full-stack",
      period: "2025 – 2026",
      points: [
        "Softiceo : développement d'une plateforme de gestion d'entreprise couvrant les RH, la gestion de projets, les devis, la facturation et le CRM clients/fournisseurs (Angular, Spring Boot, PostgreSQL).",
        "Lovapi : participation à la migration de la marketplace multi-vendeurs de WordPress vers une architecture React/TypeScript et Laravel, sur des tâches front-end et back-end.",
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
    "Programme Héros AWS (montée en compétences AWS), en cours",
  ],
  contactText:
    "Je suis ouvert aux missions freelance comme aux postes en CDI, sur place ou à distance. Un projet d'agent IA, d'automatisation ou d'application, ou un poste à pourvoir ? Décrivez-le, je réponds par email.",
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
