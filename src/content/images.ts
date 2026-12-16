import type { Lang, ProjectImage } from "./types";

/**
 * Captures des projets, dans public/projects/ :
 *   <file>.webp     1366 px, affichée dans la galerie
 *   <file>-sm.webp  800 px, vignette de la carte
 * La première image de chaque liste sert de couverture.
 */
const IMAGES: Record<string, { file: string; fr: string; en: string }[]> = {
  irooa: [
    { file: "irooa-accueil", fr: "Irooa : page d'accueil acheteurs", en: "Irooa: buyer landing page" },
    { file: "irooa-marketplace", fr: "Marketplace des lots agricoles", en: "Agricultural lots marketplace" },
    {
      file: "irooa-centre-ia",
      fr: "Centre IA : suivi de l'agent commercial, validation humaine",
      en: "AI Center: sales agent flow with human approval",
    },
    { file: "irooa-carte", fr: "Carte des lots géolocalisés", en: "Map of geolocated lots" },
    { file: "irooa-iot", fr: "Capteurs de sol IoT (ESP32) et alertes", en: "IoT soil sensors (ESP32) and alerts" },
  ],
  arovoly: [
    {
      file: "arovoly-dashboard",
      fr: "Arovoly : inventaire et santé des parcelles (NDVI)",
      en: "Arovoly: field inventory and health (NDVI)",
    },
    {
      file: "arovoly-parcelle",
      fr: "Fiche parcellaire sur imagerie satellite",
      en: "Field record over satellite imagery",
    },
    {
      file: "arovoly-telemetrie",
      fr: "Télémétrie des sondes de sol par profondeur",
      en: "Soil probe telemetry by depth",
    },
  ],
  hack4dev: [
    { file: "hack4dev-low-data-f1", fr: "Certificat Best Low-Data F1", en: "Best Low-Data F1 certificate" },
    { file: "hack4dev-average-f1", fr: "Certificat Best Average F1", en: "Best Average F1 certificate" },
  ],
  scolarai: [
    {
      file: "scolarai-accueil",
      fr: "ScolarAI : extraction du nom, de la classe et de la note",
      en: "ScolarAI: name, class and grade extraction",
    },
    { file: "scolarai-connexion", fr: "Écran de connexion", en: "Sign-in screen" },
  ],
  signmada: [
    {
      file: "signmada-poster",
      fr: "Signmada : communication bidirectionnelle 100 % hors ligne en langue des signes malagasy",
      en: "Signmada: 100% offline bidirectional Malagasy Sign Language communication",
    },
  ],
  interreg: [
    {
      file: "interreg-poster",
      fr: "Poster Interreg 2026 : synergie entre modélisation prédictive, agents autonomes et certification décentralisée",
      en: "Interreg 2026 Poster: synergy between predictive modeling, autonomous agents, and decentralized certification",
    },
  ],
};

export function projectImages(key: keyof typeof IMAGES, lang: Lang): ProjectImage[] {
  return IMAGES[key].map((i) => ({ src: i.file, alt: i[lang] }));
}
