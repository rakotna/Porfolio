import { useEffect, useState } from "react";
import { CONTENT, PROFILE, type Lang } from "./content";
import { Header } from "./components/Header";
import { TerminalBar } from "./components/TerminalBar";
import { SectionTitle } from "./components/SectionTitle";
import { ProjectCard } from "./components/ProjectCard";
import { ContactForm } from "./components/ContactForm";

const LANG_KEY = "portfolio_lang";

// localStorage peut lever une erreur (stockage bloqué, iframe tierce) : on ne doit jamais planter.
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    /* stockage indisponible */
  }
  return navigator.language?.startsWith("en") ? "en" : "fr";
}

const link = "focus-ring text-heading underline-offset-4 hover:text-accent hover:underline";

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* stockage indisponible */
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const c = CONTENT[lang];

  return (
    <div className="min-h-screen selection:bg-accent selection:text-canvas">
      <a
        href="#top"
        className="btn-primary sr-only focus:not-sr-only focus:px-4 focus:py-2 focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        {c.a11y.skipLink}
      </a>

      <Header c={c} lang={lang} setLang={setLang} />

      <main id="top" tabIndex={-1} className="mx-auto max-w-6xl px-5 focus:outline-none">
        {/* Hero */}
        <section className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-4 font-mono text-sm text-accent">
              &gt; whoami
              <span
                className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent motion-reduce:animate-none"
                aria-hidden
              />
            </p>
            <h1 className="mb-3 font-mono text-3xl font-bold leading-tight text-heading md:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mb-5 font-mono text-lg text-accent">{c.title}</p>
            <p className="mb-8 max-w-xl text-base leading-relaxed md:text-lg">{c.pitch}</p>
            <div className="mb-10 flex flex-wrap gap-3">
              <a href="#projets" className="btn-primary px-5 py-2.5">
                {c.ctaProjects}
              </a>
              <a href="#contact" className="btn-secondary px-5 py-2.5">
                {c.ctaContact}
              </a>
            </div>
            <dl className="grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
              {c.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-lg font-bold text-heading sm:text-xl md:text-2xl">{f.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-accent/50 bg-canvas">
            <TerminalBar title="profile.webp" />
            <img
              src={PROFILE.photo}
              alt={`${c.a11y.portrait} ${PROFILE.name}`}
              width={640}
              height={640}
              className="aspect-square w-full object-cover"
            />
            <div className="flex items-center gap-2 border-t border-line px-4 py-2.5 font-mono text-xs text-muted">
              <span className="h-2 w-2 shrink-0 rounded-full bg-success" aria-hidden />
              {c.availability}
            </div>
          </div>
        </section>

        {/* Projets */}
        <section aria-labelledby="projets" className="scroll-mt-20 py-12">
          <SectionTitle id="projets">{c.sections.projects}</SectionTitle>
          <div className="grid gap-6 md:grid-cols-2">
            {c.projects.map((p) => (
              <ProjectCard key={p.name} p={p} techLabel={c.a11y.technologies} />
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            {c.moreProjects}{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-accent underline-offset-4 hover:underline"
            >
              GitHub
            </a>
            .
          </p>
        </section>

        {/* Services */}
        <section aria-labelledby="services" className="scroll-mt-20 py-12">
          <SectionTitle id="services">{c.sections.services}</SectionTitle>
          <div className="grid gap-6 md:grid-cols-3">
            {c.services.map((s) => (
              <div key={s.title} className="rounded-lg border border-line bg-surface/50 p-5">
                <h3 className="mb-3 font-mono text-base font-bold text-heading">{s.title}</h3>
                <p className="text-[15px] leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Parcours */}
        <section aria-labelledby="parcours" className="scroll-mt-20 py-12">
          <SectionTitle id="parcours">{c.sections.journey}</SectionTitle>

          {/* Expérience */}
          <h3 className="mb-6 font-mono text-sm text-accent">{c.sections.experience}</h3>
          <ol className="mb-14 space-y-8 border-l-2 border-line">
            {c.experience.map((x) => (
              <li key={x.company} className="relative pl-6">
                <span
                  className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-canvas"
                  aria-hidden
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="font-mono text-base font-bold text-heading">
                    {x.company} <span className="font-sans font-normal text-accent">· {x.role}</span>
                  </h4>
                  <p className="font-mono text-xs text-muted">{x.period}</p>
                </div>
                <ul className="mt-2 space-y-1 text-[15px] leading-relaxed">
                  {x.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {x.stack.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label={c.a11y.technologies}>
                    {x.stack.map((t) => (
                      <li key={t} className="rounded bg-surface px-2 py-1 font-mono text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-8">
              <div>
                <h3 className="mb-4 font-mono text-sm text-accent">{c.sections.education}</h3>
                <ul className="space-y-4">
                  {c.education.map((e) => (
                    <li key={e.title} className="border-l-2 border-line pl-4">
                      <p className="font-semibold text-heading">{e.title}</p>
                      <p className="text-sm text-muted">
                        {e.place} · {e.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-mono text-sm text-accent">{c.sections.recognition}</h3>
                <ul className="space-y-2 text-[15px]">
                  {c.recognition.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="text-success" aria-hidden>
                        ✓
                      </span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 font-mono text-sm text-accent">{c.sections.languages}</h3>
                <p className="text-[15px]">{c.languages}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-line bg-canvas">
              <TerminalBar title="stack.txt" />
              <div className="space-y-4 p-5">
                {Object.entries(c.skills).map(([group, items]) => (
                  <div key={group}>
                    <p className="mb-2 font-mono text-xs text-muted">{group}</p>
                    <ul className="flex flex-wrap gap-2">
                      {items.map((i) => (
                        <li key={i} className="rounded bg-surface px-2.5 py-1 font-mono text-xs text-heading">
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact" className="scroll-mt-20 py-12 pb-20">
          <SectionTitle id="contact">{c.sections.contact}</SectionTitle>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="mb-6 max-w-md text-base leading-relaxed">{c.contactText}</p>
              <ul className="space-y-3 font-mono text-sm">
                <li>
                  <a href={`mailto:${PROFILE.email}`} className={link}>
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={link}>
                    github.com/{PROFILE.handle}
                  </a>
                </li>
                <li>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
            <ContactForm form={c.form} />
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6 text-center">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </footer>
    </div>
  );
}
