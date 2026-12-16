import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import Portfolio from "./Portfolio";
import type { Lang } from "./content";

export { getSitemapImages, renderHead, LANG_PATH, SITE } from "./seo";

/** Rendu HTML d'une langue, utilisé par scripts/prerender.mjs au moment du build. */
export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <Portfolio lang={lang} />
    </StrictMode>
  );
}
