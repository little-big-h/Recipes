# Recipes — Family Vegetarian Cooking Project

## 🍽️ Latest recipes

*The 10 most recently created dishes (recipes + Anja's cooks), newest first. Kept current on every new dish (see `CLAUDE.md`).*

1. **[Aubergine Parmigiana — v2 (Anja)](anjas-cooking/aubergine-parmigiana-v2.md)** — 2026-12-18
2. **[Chili con Hongos — v2, low effort](recipes/stovetop-mains/chili-con-hongos-v2.md)** — 2026-12-15
3. **[Squash, Carrot, Cinnamon & Ginger Soup](recipes/soups/squash-carrot-cinnamon-ginger-soup.md)** — 2026-12-08
4. **[Corn, Kidney Bean & Roasted Broccoli Soup](recipes/soups/corn-kidney-bean-roasted-broccoli-soup.md)** — 2026-12-08
5. **[Chili con Hongos](recipes/stovetop-mains/chili-con-hongos.md)** — 2026-12-07
6. **[Cauliflower Sauce (Anja)](anjas-cooking/cauliflower-sauce.md)** — 2026-12-01
7. **[Vegetable Lasagna (Anja)](anjas-cooking/vegetable-lasagna.md)** — 2026-11-23
8. **[Buckwheat & Mushroom Patties](recipes/stovetop-mains/buckwheat-mushroom-patties.md)** — 2026-11-22
9. **[Chickpea & Apricot Tagine, with Millet (Anja)](anjas-cooking/chickpea-apricot-tagine.md)** — 2026-11-19
10. **[Beetroot & Coconut Soup with Roasted Purple Sweet Potato](recipes/soups/beetroot-coconut-soup-purple-sweet-potato.md)** — 2026-11-17

---

A working project for developing, iterating, and tracking family recipes.
Holger Pirk's home kitchen, vegetarian, family of five.

This directory contains everything needed for a Claude Code instance to continue
recipe development without prior conversation history.

**📱 iPhone/iPad web app:** `webapp/` — a mobile-first, installable, password-gated
browser for these recipes (search, categories, favorites, offline support).
See `webapp/README.md` for local testing and one-time GitHub Pages setup.

---

## How to navigate this project

**Start here if you're a new Claude Code instance:**

> **Picking up mid-stream?** Read **`docs/ONBOARDING.md`** first — operational tooling, the gotchas you won't guess (the working tree gets rewound by a concurrent agent!), and the current state of play.

1. Read `CLAUDE.md` — hard rules that fire every session (auto-loaded by Claude Code)
2. Read `docs/CONTEXT.md` — family, equipment, dietary preferences, working conventions
3. Read `docs/RECIPE_FORMAT.md` — exact specification for how recipe files are structured
4. Read `docs/TECHNIQUES.md` — cooking techniques and equipment-specific knowledge developed through iteration
5. Read `docs/RATINGS.md` — the relational database of family ratings, with full schema spec at the top
6. Read `docs/Nussinow_Cooking_Times.md` — authoritative pressure-cooking reference

Reference docs for specific dish families and project infrastructure:

- `design/SHAKSHUKA.md` — single-serving breakfast profiles (7 shakshuka variants + sauerkraut hash + bulk paste design)
- `design/SOLO-HOLGER.md` — single-serving recipes for Holger alone (e.g. Post-Workout Cream); out of the ratings system
- `design/CORN-SOUPS.md` — 7-profile corn soup matrix with predicted scores and prediction-vs-actual analysis
- `docs/PANTRY.md` — Singapore pantry: what's in stock, marked ✅ confirmed / ❓ unconfirmed / 🛒 absent; recipe-design reference
- `docs/archive/PANTRY-UK-TEDDINGTON.md` — the retired UK pantry; label data for products also sold here, and the stock list pre-Aug-2026 recipes were written against
- `docs/EXPERIMENTS.md` — active hypothesis tests and ablation protocols (e.g. Lara smoked paprika, Japanese corn soup white-vs-red miso)
- `docs/IDEAS.md` — recipe-idea backlog: external recipes to adapt + flavour directions to try, before they're speced or cooked
- `docs/FOODNOMS_FORMAT.md` — spec for generating `.foodnoms` files (JSON in a thin LZFSE container); samples in `examples/`
- `docs/USDA_FDC.md` — pulling authentic USDA nutrition into FoodNoms blocks; tool in `tools/js/`
- `tools/js/README.md` — the nutrition tool itself: USDA lookup, recipe totals, `.foodnoms` generation (fully local)
- `docs/BWFO_GRAPHQL.md` — pulling BuyWholeFoodsOnline product macros/price/URL via their Magento GraphQL API (curl + jq, GET not POST); ingredients aren't exposed
- `docs/RECIPE_NUTRITION_GENERATOR.md` — playbook: recipe `.md` → USDA → `.foodnoms` file + written-back Nutrition table
- `docs/MEAL_LOGGING.md` — logging *eaten* food: weigh-by-difference (before/after photos) → `.foodnoms` meal file; uncertainty policy (10 % weighed / 30 % photo-only); the top-down/bottom-up/midpoint estimation method
- `docs/MEAL_LOG_PRODUCTS.md` — per-100g estimates already built for specific repeatably-bought bakery/packaged products (Oishii, Wu Pao Chun, Mandarin Oriental...); check before re-estimating
- `.claude/skills/foodnoms-nutrition/SKILL.md` — the automation that turns a Plate & Shoot calendar event into an attached `.foodnoms` file (fires with **no conversation history** — everything it needs must be in the repo)
- `Books/README.md` — index of reference booklets/ebooks (The Flavor Equation, Salt Fat Acid Heat, The Food Lab, Modernist Cuisine Vol 2, Cooked) with per-book TOC + page citations; consult and cite like the Nussinow tables

Individual recipe files live under `recipes/`, grouped by dish type.

**Anja's own cooks** live under `anjas-cooking/` — logged minimally (name · ingredients · nutrition · FoodNoms link, no method); see its `README.md`. Rated in `docs/RATINGS.md` like everything else.

---

## File organization

```
Recipes/
├── README.md                                  This file
├── CLAUDE.md                                  Hard rules (auto-loaded by Claude Code)
│
├── Books/                                     Reference booklets/ebooks (PDFs) + index
│   └── README.md                              Per-book TOC + page citations (consult like Nussinow)
│
├── docs/                                      Project documentation
│   ├── CONTEXT.md                             Family, equipment, conventions
│   ├── RECIPE_FORMAT.md                       Recipe file format spec
│   ├── TECHNIQUES.md                          Cooking techniques and gotchas
│   ├── RATINGS.md                             Relational ratings database
│   ├── PANTRY.md                              Singapore staples-in-stock reference
│   ├── archive/PANTRY-UK-TEDDINGTON.md        Retired UK pantry (label data + historical stock)
│   ├── EXPERIMENTS.md                         Hypothesis tests and ablation protocols
│   ├── FOODNOMS_FORMAT.md                     .foodnoms file format spec
│   ├── USDA_FDC.md                            USDA FoodData Central → FoodNoms blocks
│   ├── BWFO_GRAPHQL.md                         BuyWholeFoodsOnline product data via GraphQL (curl)
│   ├── RECIPE_NUTRITION_GENERATOR.md          Recipe -> USDA -> .foodnoms + Nutrition table
│   ├── MEAL_LOGGING.md                        Eaten-food logging: weigh-by-difference,
│   │                                          uncertainty policy, top-down/bottom-up/midpoint method
│   ├── MEAL_LOG_PRODUCTS.md                   Per-100g estimates for named repeat bakery/packaged products
│   └── Nussinow_Cooking_Times.md              Pressure-cooking reference
│
├── .claude/skills/foodnoms-nutrition/SKILL.md  Routine: calendar event -> attached .foodnoms
│                                              (runs with NO conversation history)
│
├── tools/                                     Helper scripts
│   ├── js/                                    THE nutrition tool (Node): USDA lookup,
│   │                                          recipe totals, .foodnoms generation
│   ├── ingredient-map.json                    Resolution database (per-100 by foodID)
│   ├── fdc-lookup.wl                          Reference only — the mapping spec ported
│   │                                          into tools/js; don't run for new work
│   └── foodnoms-cloud.wl                      Deployed endpoint source (hosts the
│                                              download link only)
│
├── design/                                    Dish-family design libraries
│   ├── CORN-SOUPS.md                          Corn soup 7-profile matrix
│   ├── SHAKSHUKA.md                           Breakfast profile library
│   └── SOLO-HOLGER.md                         Solo Holger recipes (Post-Workout Cream etc.)
│
└── recipes/
    ├── soups/
    │   ├── creamy-soybean-corn-yellow-curry-soup.md  Soy bean puree, corn, yellow curry, peanut, tamarind
    │   ├── creamy-shiitake-soup-thai.md       Cooked v1 — 7.96 avg
    │   ├── creamy-shiitake-soup-thai-v2.md    Planned redesign
    │   ├── creamy-corn-soup-nordic.md         Cooked v1 — qualitative ratings only
    │   ├── creamy-corn-soup-westafrican.md    Planned, not yet cooked
    │   ├── creamy-corn-soup-japanese.md       Cooked v1 — 7.66 avg (red miso variant)
    │   ├── creamy-corn-soup-japanese-v2.md    Planned hypothesis test (white miso)
    │   ├── creamy-corn-soup-indian.md         Tikka-spiced corn soup with chickpeas
    │   ├── creamy-corn-soup-mexican.md        Mexican corn soup, tinned kidney beans
    │   ├── creamy-corn-soup-mexican-low-effort.md   Mexican corn soup, unattended ~90 min
    │   ├── creamy-corn-soup-mexican-2026-06-02.md   Mexican corn soup, dried-bean variant
    │   ├── butternut-butterbean-soup.md       Squash + butter bean soup
    │   └── cauliflower-potato-soup-kasha.md   Tikka-spiced soup with kasha
    │
    ├── oven-mains/
    │   ├── indian-roasted-veg-bake.md         Two-wave oven bake, tomato-curry sauce (v1)
    │   ├── indian-roasted-veg-bake-v2.md      Lara/Jannes-friendlier redesign, creamy corn-tofu sauce
    │   ├── roasted-veg-mediterranean.md       Rosemary-roasted veg tray + kasha
    │   └── roasted-veg-two-profiles.md        Split-tray Med + Indian roasted veg
    │
    ├── stovetop-mains/
    │   ├── thai-yellow-butternut-curry.md     Cooked v1 — 8.06 avg
    │   ├── aubergine-passata-amaranth.md      Aubergine braise — historical 8.6/10 avg
    │   └── squash-mash-tofu-gravy.md          Carb-loading squash mash + tofu
    │
    └── grains/
        ├── courgette-pea-risotto.md           Carb-loading risotto + tofu
        └── nordic-asparagus-rice-salad.md     Cold composed salad, build-your-own
```

---

## Common workflows

### Cooking an existing recipe → record ratings

1. Open the relevant recipe file. Note the planned amounts.
2. After cooking, optionally fill in "Actual used" column in the ingredients table.
3. Collect ratings from family members (out of 10).
4. Update `docs/RATINGS.md` per the schema spec at the top of that file:
   - Change `iterations` row status from `planned` to `cooked`, add date
   - Add one `ratings` row per person
   - Add `remarks` for iteration-specific feedback
   - Promote cross-cutting patterns to `observations` if relevant

### Designing a new recipe

1. Sketch ingredients, method, timeline in conversation with the user.
2. Once finalized, write recipe to `recipes/{category}/{recipe-name}.md` following `docs/RECIPE_FORMAT.md`.
3. Add a row to `dishes` table in `docs/RATINGS.md`.
4. Add an `iterations` row with status=`planned` (or `cooked` if already made).

### Iterating on a recipe (v2, v3, ...)

- **Small refinements** (ingredient quantities, method clarifications): edit the existing recipe file in place.
- **Substantial reformulations** (different core ingredients, different cooking approach): create a new `{recipe-name}-v2.md` file to preserve the earlier version for comparison.
- Either way, add a new `iterations` row in `docs/RATINGS.md` with the new version number.

The Indian Roasted Vegetable Bake v1→v2 pair is the cleanest worked example in the archive of substantial reformulation responding to family preferences. See observation #12 in `docs/RATINGS.md` for the iteration analysis.

### Visualizing cooking timelines

Recipe timelines are **Mermaid gantt charts written into the recipe file** as a
` ```mermaid ` fenced block. GitHub and Obsidian render them natively, and the
web app draws them with a vendored copy of Mermaid, so nothing is fetched from a
third party at view time.

One section per device or workstation, in order of first use; sync points become
`milestone` tasks in a trailing section. ⚠ **Never put a colon in a task label** —
Mermaid splits on the first colon and silently drops the rest of the label.

See `docs/RECIPE_FORMAT.md` → Timeline for the full shape and the authoring
rules. (Timelines were Wolfram Cloud image embeds until 2026-12-11; the endpoint
began returning blank charts, so the dependency was removed.)

---

## Migration status — complete

The parent directory `~/Documents/Claude-Interchange/` contained legacy PDF and `.wl` (Wolfram Language) files from earlier recipe development sessions. **All recipe content has been migrated to markdown in this directory.**

Migrated:
- 13 cooked-historical recipes (PDFs + `.wl` files) recovered as `.md`
- `breakfast-flavor-profiles.pdf` → integrated into `design/SHAKSHUKA.md`
- `corn-soup-flavor-profiles.pdf` → integrated into `design/CORN-SOUPS.md`

The only PDF remaining in the parent directory unrelated to this project is `jannes_5k_plan.pdf` (a running plan, out of scope).

**Legacy source files (PDFs and `.wl`) are not stored in this directory but are available on request from the user.** If you need to consult them — e.g. to reconstruct a migration decision, check pre-migration nutrition numbers, or compare planned-vs-cooked drift — ask the user and they will provide them.

---

## Communication preferences (from the user)

- Direct, concise responses
- Metric units throughout
- Specific quantities preferred over vague descriptions
- Ask clarifying questions when uncertain
- State assumptions explicitly
- Push back when reasoning has gaps
- 🐙 ("the okaytopus") signals user approval
- Week begins on Monday
- Use Wolfram, never Python, for any computation

---

## Tools and external systems

- **Ninja ML750** combined pressure cooker / air fryer (primary cooking tool)
- **FoodNoms** nutrition tracking app (±30% mode; midpoint is the working number)
- **Mermaid** gantt charts for cooking timelines — written into the recipe
  markdown, vendored into the web app (see `docs/RECIPE_FORMAT.md` → Timeline)
- **HealthFit** running data — not relevant to this project but mentioned occasionally
- **Vegan Under Pressure** by Jill Nussinow — authoritative pressure-cooking reference (see `docs/Nussinow_Cooking_Times.md`)
