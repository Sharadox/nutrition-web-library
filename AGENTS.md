# nutrition-web-library: agent guide

Read the workspace guide first, [`../sharadox-tool/AGENTS.md`](https://github.com/Sharadox/sharadox-tool/blob/index/AGENTS.md): its rules are never broken, and its topic files in `../sharadox-tool/agent/topic/` (`library.md` and `engineering-standard.md` here) hold the details. This file holds only what is particular to this repository.

## What it is for

Generic, unbranded plant-based nutrition logic for applications: the shared types (nutrients, foods, recipes, meal plans, targets, daily records), nutrient sums of foods and recipes, units and formatting, energy and nutrient targets with their sources (the IOM Dietary Reference Intakes with the vegan adjustments), coverage of a day or a week against them, streaks, Easy or Special meal choices and shopping lists. It holds no content (foods, recipes and plans come from the application's library) and no personal data. Every number has a source in `nutrition-source`; it is information, not medical advice.

Modules: `nutrient-sum`, `nutrient-unit`, `nutrient-note`, `nutrition-target`, `nutrition-source`, `nutrient-coverage`, `meal-choice`, `shopping-list`, `food-find`, `recipe-find`, and the types in `nutrient`, `picture`, `food`, `recipe`, `meal-plan`, `nutrition-target`, `nutrition-record`. The types are the contract with the content libraries: change them by adding optional fields only. Targets take `today` as a parameter, never the clock.

## Commands

`pnpm install`, then `pnpm verify` runs every quick check (format, lint, type check, unit tests, build); `ship` runs it before pushing. Also:

- **Test:** `pnpm test:unit` (Vitest, 100% coverage), `pnpm test:benchmark`.
- **Build:** `pnpm build`.
- **Documentation:** `pnpm documentation:build` (`documentation-generate`: `documentation.json`, `llms.txt` and the README from the JSDoc and `source/guide/index.md`; never edit those three by hand, `pnpm lint` fails while they are stale).

## Specialist

An agent opened here is this repository's specialist (the workspace guide's "Agents and worktrees"): it changes only this repository, ships with `ship`, `check` and `merge`, and reports back to the orchestrator.

## License

Sharadox Open Source License (Licença de Código Aberto Sharadox), version 0.3.0 (`LICENSE.md`; see `license.md`).
