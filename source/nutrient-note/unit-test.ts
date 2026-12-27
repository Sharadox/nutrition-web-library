import { expect, test } from "vitest";
import { NUTRIENT_NOTES, nutrientNote } from "@sharadox/nutrition-web-library/nutrient-note";

test("the notes explain what food alone makes hard, in both languages", () => {
  for (const note of Object.values(NUTRIENT_NOTES)) {
    expect(note.en.length).toBeGreaterThan(20);
    expect(note.pt.length).toBeGreaterThan(20);
  }
  expect(nutrientNote("vitaminB12Micrograms")?.en).toContain("supplement");
  expect(nutrientNote("sugarGrams")).toBeUndefined();
});
