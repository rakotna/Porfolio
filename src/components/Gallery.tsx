import { useEffect, useRef } from "react";
import type { Content, ProjectImage } from "../content";

type Props = {
  images: ProjectImage[];
  index: number | null; // null = fermée
  onIndex: (i: number | null) => void;
  labels: Content["a11y"]["gallery"];
};

/** Galerie plein écran basée sur <dialog> : focus piégé et Échap gérés par le navigateur. */
export function Gallery({ images, index, onIndex, labels }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const n = images.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      d.querySelector<HTMLButtonElement>("[data-close]")?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);

  if (n === 0) return null;
  const i = index ?? 0;
  const go = (delta: number) => onIndex((i + delta + n) % n);
  const img = images[i];

  return (
    <dialog
      ref={ref}
      onClose={() => onIndex(null)}
      onClick={(e) => e.target === e.currentTarget && onIndex(null)} // clic sur le fond
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      aria-label={img.alt}
      className="m-auto w-[min(1100px,94vw)] max-w-none bg-transparent p-0 text-body backdrop:bg-canvas/90 backdrop:backdrop-blur-sm"
    >
      {open && (
        <figure className="overflow-hidden rounded-lg border border-line bg-canvas">
          <img
            src={`/projects/${img.src}.webp`}
            alt={img.alt}
            width={1366}
            height={768}
            className="aspect-video w-full bg-surface object-contain"
          />
          <figcaption className="flex items-center gap-3 border-t border-line px-4 py-3">
            <span className="flex-1 text-sm">{img.alt}</span>
            {n > 1 && (
              <>
                <span className="font-mono text-xs text-muted">
                  {i + 1}/{n}
                </span>
                <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="btn-secondary px-3 py-1.5">
                  ←
                </button>
                <button type="button" onClick={() => go(1)} aria-label={labels.next} className="btn-secondary px-3 py-1.5">
                  →
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => onIndex(null)}
              aria-label={labels.close}
              className="btn-secondary px-3 py-1.5"
              data-close
            >
              ✕
            </button>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}
