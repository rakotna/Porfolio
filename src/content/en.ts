import type { Content } from "./types";

export const en: Content = {
  title: "AI & Full-Stack Developer",
  pitch:
    "I build AI agents, automation tools, and web applications for agriculture and SMEs. From prototype to production.",
  availability: "Available · Antananarivo, Madagascar · Remote",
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
    education: "Education",
    recognition: "Awards & Certifications",
    contact: "Contact",
  },
  moreProjects: "More projects and source code on",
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
      tag: "B2B Agri Marketplace",
      text: "Full-scale platform powered by autonomous AI agents: real-time streaming, dynamic tools, web search via private SearXNG, MCP server. Robust security (JWT HttpOnly, CSRF, TOTP) and 1,240+ tests. AWS migration underway.",
      stack: ["Django", "FastAPI", "Pydantic AI", "React", "PostgreSQL", "Docker"],
      links: [{ label: "Live Demo", href: "https://irooa.com" }],
    },
    {
      name: "Arovoly",
      tag: "Prototype · Agri Remote Sensing",
      text: "AI model that estimates crop production based on crop type, seed variety, season, weather, and fertilizer from satellite imagery. Includes crop traceability. Deployed live.",
      stack: ["Python", "Remote sensing", "Machine Learning", "Vercel", "Render"],
      links: [
        { label: "Live Demo", href: "https://arovoly.vercel.app" },
        { label: "Source Code", href: "https://github.com/rakotna/arovoly" },
      ],
    },
    {
      name: "Hack4Dev 2026",
      tag: "1st Prize · Orange Digital Center",
      text: "Building age classification using Landsat satellite time series. Low-Data F1 and Best Average F1 awards. Delivered with a fully reproducible notebook.",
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
      tag: "Master's Project · Computer Vision",
      text: "Automated grading sheet and student report card digitization. TrOCR fine-tuned on Malagasy handwriting and names: 0.97 recognition F1, 0.85 full-pipeline F1.",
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
      place: "University of Antsiranana, Valedictorian, Summa Cum Laude",
      period: "2021 – 2024",
    },
  ],
  recognition: [
    "1st Prize Hack4Dev 2026, Data Science (Low-Data F1 & Best Average F1)",
    "1st Prize Hackathon North Doany Discovery 2025 (RedShalk)",
    "2nd Prize Orange Summer Challenge 2026",
    "HIKVISION Camera Installation Certified, 2025",
    "AWS Community Hero Program, ongoing",
  ],
  contactText:
    "Have an automation project, AI agent, or application in mind? Tell me about your needs, I reply promptly by email.",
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
    opened: "Your email client has opened. If nothing shows up, write directly to",
  },
  a11y: {
    skipLink: "Skip to content",
    mainNav: "Main navigation",
    langGroup: "Language selection",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    portrait: "Portrait of",
    technologies: "Technologies",
  },
};
