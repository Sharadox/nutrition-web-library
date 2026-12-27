import type { Translated } from "@sharadox/internationalization-web-library/locale/type";

/**
 * The picture of a food or a recipe: an original drawing (an SVG file the site serves), a freely licensed photo
 * with its credit, or nothing yet (the application offers the owner's own photo in its place).
 */
export type Picture<Locale extends string = string> =
  | { kind: "drawing"; source: string; alternative: Translated<Locale> }
  | {
      kind: "photo";
      source: string;
      alternative: Translated<Locale>;
      author: string;
      license: string;
      /** The photo's page (Wikimedia Commons, Unsplash…). */
      address: string;
    }
  | { kind: "none" };
