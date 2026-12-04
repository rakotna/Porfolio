import type { Content, Lang } from "./types";
import { fr } from "./fr";
import { en } from "./en";

export * from "./types";
export { PROFILE } from "./profile";
export { projectImages } from "./images";

export const CONTENT: Record<Lang, Content> = { fr, en };
