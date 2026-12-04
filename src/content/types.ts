export type Lang = "fr" | "en";

export type ProjectImage = { src: string; alt: string };

export type Project = {
  name: string;
  tag: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  links: { label: string; href: string }[];
  images: ProjectImage[];
};

export type FormText = {
  terminal: string;
  name: string;
  email: string;
  project: string;
  placeholder: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
};

export type Content = {
  title: string;
  pitch: string;
  availability: string;
  nav: { href: string; label: string }[];
  ctaProjects: string;
  ctaContact: string;
  facts: { value: string; label: string }[];
  sections: {
    projects: string;
    services: string;
    journey: string;
    experience: string;
    education: string;
    languages: string;
    recognition: string;
    contact: string;
  };
  moreProjects: string;
  caseLabels: { problem: string; solution: string; result: string };
  services: { title: string; text: string }[];
  projects: Project[];
  skills: Record<string, string[]>;
  experience: { company: string; role: string; period: string; points: string[]; stack: string[] }[];
  education: { title: string; place: string; period: string }[];
  languages: string;
  recognition: string[];
  contactText: string;
  form: FormText;
  a11y: {
    skipLink: string;
    mainNav: string;
    langGroup: string;
    openMenu: string;
    closeMenu: string;
    portrait: string;
    technologies: string;
    gallery: { open: string; close: string; prev: string; next: string; screenshots: string };
  };
};
