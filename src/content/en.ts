import type { Content } from "./types";
import { projectImages } from "./images";

export const en: Content = {
  title: "AI & Full-Stack Developer",
  pitch:
    "I build AI agents, automation tools, and web applications for agriculture and SMEs. From prototype to production.",
  availability: "Freelance & full-time · Antananarivo · Remote",
  nav: [
    { href: "#projets", label: "Projects" },
    { href: "#services", label: "Services" },
    { href: "#parcours", label: "Journey" },
    { href: "#contact", label: "Contact" },
  ],
  ctaProjects: "View my projects",
  ctaContact: "Get in touch",
  facts: [
    { value: "1,240+", label: "automated tests on Irooa" },
    { value: "F1 0.97", label: "handwriting recognition, ScolarAI" },
    { value: "3 podiums", label: "Hack4Dev & hackathons (2025–2026)" },
  ],
  sections: {
    projects: "Projects",
    services: "Services",
    journey: "Journey",
    experience: "Experience",
    education: "Education",
    languages: "Languages",
    recognition: "Awards & Certifications",
    contact: "Contact",
  },
  moreProjects: "More projects and source code on",
  caseLabels: { problem: "Problem", solution: "Solution", result: "Result" },
  services: [
    {
      title: "AI Agents & Automation",
      text: "Agents connected to your tools (Pydantic AI, MCP, n8n, Make), live web search, document parsing, eliminating repetitive tasks.",
    },
    {
      title: "Web & Mobile Applications",
      text: "Showcase sites, online stores, interactive dashboards, and mobile apps built with React, Angular, Django, FastAPI, Spring Boot, and Flutter.",
    },
    {
      title: "Data, Satellite & Applied AI",
      text: "Predictive models, computer vision, and satellite imagery analysis. Compliant public data extraction and ML pipelines.",
    },
  ],
  projects: [
    {
      name: "Irooa",
      images: projectImages("irooa", "en"),
      tag: "B2B Agri Marketplace",
      problem: "Farm producers and buyers trade with no reference price, no secure payment and no delivery tracking.",
      solution: "B2B marketplace with AI-estimated pricing, escrow payment and delivery tracking. Autonomous AI agents (Pydantic AI, MCP, web search via private SearXNG), always subject to human approval.",
      result: "Production platform built end to end, with 1,240+ automated tests and JWT HttpOnly, CSRF and TOTP security. AWS migration underway.",
      stack: ["Django", "FastAPI", "Pydantic AI", "React", "PostgreSQL", "Docker"],
      links: [{ label: "Live Demo", href: "https://irooa.com" }],
    },
    {
      name: "Arovoly",
      images: projectImages("arovoly", "en"),
      tag: "Prototype · Agri Remote Sensing",
      problem: "Forecasting a harvest ahead of time, without costly field surveys.",
      solution: "AI model combining satellite imagery, crop type, seed variety, season, weather and fertilizer. Built-in crop traceability.",
      result: "Prototype deployed online (Vercel, Render), with a public demo.",
      stack: ["Python", "Remote sensing", "Machine Learning", "Vercel", "Render"],
      links: [
        { label: "Live Demo", href: "https://arovoly.vercel.app" },
        { label: "Source Code", href: "https://github.com/rakotna/arovoly" },
      ],
    },
    {
      name: "Hack4Dev 2026",
      images: projectImages("hack4dev", "en"),
      tag: "1st Prize · Orange Digital Center",
      problem: "Dating buildings from satellite imagery, with very little labelled data and cities that look nothing alike.",
      solution: "STAR model: Landsat spatio-temporal cubes, cross-city spectral harmonisation (Madrid → Amsterdam), LightGBM with transductive adaptation.",
      result: "1st prize, Best Low-Data F1 and Best Average F1. Reproducible notebook published on Kaggle.",
      stack: ["LightGBM", "Landsat", "Python", "Time Series"],
      links: [
        {
          label: "Kaggle Notebook",
          href: "https://www.kaggle.com/code/fanantenanaezra/building-age-classification",
        },
      ],
    },
    {
      name: "ScolarAI",
      images: projectImages("scolarai", "en"),
      tag: "Master's Project · Computer Vision",
      problem: "Copying grades from paper exam sheets by hand is slow and error-prone.",
      solution: "Region detection (YOLO11-OBB, docTR) then handwriting recognition with TrOCR, fine-tuned on Malagasy handwriting and names. Flutter app and FastAPI backend.",
      result: "0.97 F1 on handwriting recognition, 0.85 on the full pipeline.",
      stack: ["YOLO11", "docTR", "TrOCR", "FastAPI", "Flutter"],
      links: [
        { label: "Backend Code", href: "https://github.com/rakotna/ScolarAi_Back" },
        { label: "Mobile Code", href: "https://github.com/rakotna/M1-projet" },
      ],
    },
  ],
  skills: {
    AI: ["Pydantic AI", "OpenRouter", "MCP", "n8n", "YOLO", "TrOCR", "LightGBM"],
    "Back-end": ["Python", "Django / DRF", "FastAPI", "Spring Boot", "Node.js"],
    "Front-end": ["React", "Angular", "TypeScript", "Tailwind", "Flutter", "React Native"],
    Cloud: ["AWS (ongoing)", "Docker", "GitHub Actions", "Vercel", "Cloudflare"],
    Data: ["PostgreSQL", "Redis", "MongoDB", "MySQL"],
    IoT: ["ESP32", "Arduino", "C/C++"],
  },
  experience: [
    {
      company: "Sendbazar",
      role: "Full-Stack Developer",
      period: "2025 – 2026",
      points: [
        "Softiceo: built business-management modules covering HR, project management, quotes, invoicing and customer/supplier CRM (Angular, Spring Boot, PostgreSQL).",
        "Lovapi: contributed to migrating a multi-vendor marketplace from WordPress to a React/TypeScript and Laravel stack, working across front end and back end.",
      ],
      stack: ["Angular", "Spring Boot", "PostgreSQL", "React", "Laravel"],
    },
    {
      company: "North Doany Discovery Hackathon",
      role: "1st place, Technical Lead",
      period: "2025",
      points: ["Tourism booking web and mobile solution; cut API latency by 40%."],
      stack: [],
    },
    {
      company: "Val'OR",
      role: "Mobile & API Developer Intern",
      period: "2025",
      points: [
        "Flutter mobile app: UI redesign (+60% UX improvement), Figma prototypes.",
        "Built and documented REST APIs; mentored a developer.",
      ],
      stack: ["Flutter", "Dart", "Figma", "REST"],
    },
  ],
  education: [
    {
      title: "Master 2 in Cybersecurity & AI",
      place: "University of Antsiranana",
      period: "in progress",
    },
    {
      title: "42 Antananarivo",
      place: "Project-based curriculum",
      period: "since 2026",
    },
    {
      title: "Bachelor's in Mathematics & Computer Science",
      place: "University of Antsiranana, ranked first in class, highest honours",
      period: "2021 – 2024",
    },
  ],
  languages: "French (fluent) · Malagasy (native) · English (professional)",
  recognition: [
    "1st Prize Hack4Dev 2026, Data Science (Low-Data F1 & Best Average F1)",
    "1st Prize Hackathon North Doany Discovery 2025 (RedShalk)",
    "2nd Prize Orange Summer Challenge 2026",
    "AWS Heroes program (AWS upskilling), ongoing",
  ],
  contactText:
    "I'm open to freelance projects and full-time roles, on-site or remote. Have an AI agent, automation or application project, or an open position? Tell me about it and I'll reply by email.",
  form: {
    terminal: "new-message",
    name: "Name",
    email: "Email",
    project: "Your project",
    placeholder: "Describe your project requirements, scope, and timeline.",
    submit: "Send message",
    sending: "Sending…",
    success: "Message sent, thank you! I'll get back to you by email shortly.",
    error: "Sending failed. Please try again or write directly to",
  },
  a11y: {
    skipLink: "Skip to content",
    mainNav: "Main navigation",
    langGroup: "Language selection",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    portrait: "Portrait of",
    technologies: "Technologies",
    gallery: {
      open: "Enlarge screenshots of",
      close: "Close gallery",
      prev: "Previous image",
      next: "Next image",
      screenshots: "screenshots",
    },
  },
};
