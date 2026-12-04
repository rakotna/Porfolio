import { useEffect, useState } from "react";
import { PROFILE, type Content, type Lang } from "../content";
import { LANG_PATH } from "../seo";

const LANGS: { code: Lang; label: string; aria: string }[] = [
  { code: "fr", label: "FR", aria: "Passer en français" },
  { code: "en", label: "EN", aria: "Switch to English" },
];

type Props = { c: Content; lang: Lang };

export function Header({ c, lang }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Fermer le menu mobile avec Échap
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5">
        <a href="#top" className="focus-ring shrink-0 font-mono font-bold text-heading">
          <span className="text-accent">&gt; </span>
          {PROFILE.handle}
        </a>

        <nav aria-label={c.a11y.mainNav} className="hidden items-center gap-6 md:flex">
          {c.nav.map((n) => (
            <a key={n.href} href={n.href} className="focus-ring font-mono text-sm text-muted hover:text-heading">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center rounded border border-line bg-surface p-0.5 font-mono text-xs"
            role="group"
            aria-label={c.a11y.langGroup}
          >
            {LANGS.map((l) => (
              <a
                key={l.code}
                href={LANG_PATH[l.code]}
                hrefLang={l.code}
                lang={l.code}
                className={`focus-ring rounded px-2.5 py-1 font-bold transition-colors ${
                  lang === l.code ? "bg-accent text-canvas shadow-sm" : "text-muted hover:text-heading"
                }`}
                aria-current={lang === l.code ? "page" : undefined}
                aria-label={l.aria}
              >
                {l.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="btn-primary hidden px-3.5 py-1.5 sm:inline-block">
            {c.ctaContact}
          </a>

          {/* Bouton menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="focus-ring rounded p-1.5 text-heading md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? c.a11y.closeMenu : c.a11y.openMenu}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label={c.a11y.mainNav} className="border-t border-line bg-canvas md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {c.nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="focus-ring block py-3 font-mono text-sm text-body hover:text-accent"
                >
                  <span className="text-accent">&gt; </span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
