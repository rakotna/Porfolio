import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Portfolio from "./Portfolio";
import { langFromPath } from "./seo";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Portfolio lang={langFromPath(window.location.pathname)} />
  </StrictMode>
);

// En production, le HTML est pré-rendu (scripts/prerender.mjs) : on l'hydrate.
// En développement (npm run dev), la page est vide : on la rend côté client.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
