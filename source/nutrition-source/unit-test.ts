import { expect, test } from "vitest";
import { NUTRITION_SOURCES, findNutritionSource } from "@sharadox/nutrition-web-library/nutrition-source";

test("every source has a unique identifier, a title, an author, an https address and a valid year", () => {
  const identifiers = new Set<string>();
  for (const source of NUTRITION_SOURCES) {
    expect(identifiers.has(source.identifier), source.identifier).toBe(false);
    identifiers.add(source.identifier);
    expect(source.identifier).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(source.title.length).toBeGreaterThan(0);
    expect(source.authors.length).toBeGreaterThan(0);
    expect(source.address).toMatch(/^https:\/\//);
    if (source.year !== undefined) expect(source.year).toBeGreaterThan(1980);
    if (source.doi !== undefined) expect(source.address).toBe(`https://doi.org/${source.doi}`);
  }
  expect(NUTRITION_SOURCES.length).toBeGreaterThanOrEqual(20);
});

test("finds a source, or throws for an unknown one", () => {
  expect(findNutritionSource("mifflin-st-jeor-1990").doi).toBe("10.1093/ajcn/51.2.241");
  expect(() => findNutritionSource("nowhere")).toThrow('Unknown nutrition source "nowhere".');
});
