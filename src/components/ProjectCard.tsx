import type { Project } from "../content";
import { TerminalBar } from "./TerminalBar";

export function ProjectCard({ p, techLabel }: { p: Project; techLabel: string }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line bg-canvas transition-colors hover:border-accent/60">
      <TerminalBar title={p.name.toLowerCase().replace(/\s+/g, "-")} />
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 font-mono text-xs text-accent">{p.tag}</p>
        <h3 className="mb-3 font-mono text-lg font-bold text-heading">{p.name}</h3>
        <p className="mb-5 text-[15px] leading-relaxed">{p.text}</p>
        <ul className="mt-auto flex flex-wrap gap-2" aria-label={techLabel}>
          {p.stack.map((s) => (
            <li key={s} className="rounded bg-surface px-2 py-1 font-mono text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>
        {p.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {p.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring font-mono text-sm text-accent underline-offset-4 hover:underline"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
