/** A reference the targets and foods come from. */
export type NutritionSource = {
  /** Kebab case, unique; what targets and foods name in their `source`. */
  identifier: string;
  title: string;
  /** The authors, or the organization that wrote it. */
  authors: string;
  /** Year of publication; left out for pages that are updated continually (see `consulted`). */
  year?: number;
  /** Where it was published (a journal with volume and pages, a report series), when it matters. */
  publication?: string;
  /** Its DOI, when it has one (the address is then `https://doi.org/<doi>`). */
  doi?: string;
  address: string;
  /** When a continually updated page was read, `yyyy-mm-dd`. */
  consulted?: string;
};
