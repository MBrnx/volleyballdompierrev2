import { existsSync } from "node:fs";
import { u } from "./url";

// Adresse de la version mobile d'une photo, si elle a été générée (scripts/make-mobile.mjs)
export const mobile = (file: string) => existsSync(`public/images/mobile/${file}`) ? u(`/images/mobile/${file}`) : undefined;
