import { useState } from "react";
import type { Content, Project } from "../content";
import { TerminalBar } from "./TerminalBar";
import { Gallery } from "./Gallery";

type Props = { p: Project; a11y: Content["a11y"]; labels: Content["caseLabels"] };

export function ProjectCard({ p, a11y, labels }: Props) {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const cover = p.images[0];

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line bg-canvas transition-colors hover:border-accent/60">
      <TerminalBar title={p.name.toLowerCase().replace(/\s+/g, "-")} />

      {cover && (
        <button
          type="button"
          onClick={() => setGalleryIndex(0)}
          aria-label={`${a11y.gallery.open} ${p.name} (${p.images.length} ${a11y.gallery.screenshots})`}
          className="group relative block overflow-hidden border-b border-line focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <img
            src={`/projects/${cover.src}-sm.webp`}
            alt=""
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            className="aspect-video w-full bg-surface object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
          {p.images.length > 1 && (
            <span className="absolute bottom-2 right-2 rounded bg-canvas/85 px-2 py-1 font-mono text-xs text-heading">
              +{p.images.length - 1} {a11y.gallery.screenshots}
            </span>
          )}
        </button>
      )}

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 font-mono text-xs text-accent">{p.tag}</p>
        <h3 className="mb-3 font-mono text-lg font-bold text-heading">{p.name}</h3>
        <dl className="mb-5 space-y-3 text-[15px] leading-relaxed">
          {(["problem", "solution", "result"] as const).map((k) => (
            <div key={k}>
              <dt className={`font-mono text-xs ${k === "result" ? "text-success" : "text-muted"}`}>
                {labels[k]}
              </dt>
              <dd className={k === "result" ? "text-heading" : undefined}>{p[k]}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-auto flex flex-wrap gap-2" aria-label={a11y.technologies}>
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

      <Gallery images={p.images} index={galleryIndex} onIndex={setGalleryIndex} labels={a11y.gallery} />
    </article>
  );
}
