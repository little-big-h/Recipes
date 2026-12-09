# Recipe Format Standard

Recipes are stored as **Markdown** in `~/Documents/Claude-Interchange/`.
No PDF generation. Print directly from the markdown renderer of your choice.

Each recipe produces one file: `{recipe_name}.md`

Timeline images are rendered at markdown render-time via the Wolfram Cloud
endpoint — no local SVG files needed.

---

## Markdown Structure

Each file is plain GitHub-Flavored Markdown — **no HTML tables, no `<script>`
blocks** — so it renders identically in GitHub, Obsidian, Bear, etc.:

```
# Recipe Title

*Subtitle.*

---

## Ingredients
## Timeline
## Method
## Nutrition
## Design notes (optional)
## Cook log (optional)
```

---

## Ingredient Category Column

Each ingredient's category is shown in a dedicated **Type** column in the
ingredients table, using a coloured-circle emoji. This renders everywhere
(GitHub included) — unlike the old inline-style / jQuery row colouring,
which only worked in Obsidian and has been **removed**.

### Category → circle

| Category | Circle |
|:---------|:------:|
| Vegetables | 🟢 |
| Aromatics | 🟡 |
| Spices / Pastes | 🟠 |
| Stock | 🔵 |
| Protein | 🟤 |
| Seasoning | 🟣 |
| Acid | ⚪ |

These seven circles are **reserved** for the Type column and the legend.
Do not use them — or any other coloured circle/square — as an ingredient
emoji (see *Ingredient table structure* below).

---

## Ingredients Table

### Legend

A single **italic line placed immediately *below* the ingredients table**,
keying only the categories present in the recipe, in canonical order:

```markdown
*Legend: 🟢 Vegetables · 🟡 Aromatics · 🟠 Spices / Pastes · 🔵 Stock · 🟤 Protein · 🟣 Seasoning · ⚪ Acid*
```

### Ingredient table structure

Plain markdown table with **five columns**: Type, Ingredient, Planned, Est. kcal, Actual used.

- **Type** holds the category circle (see the map above). It and the legend
  are the *only* places the coloured circles appear.
- **Est. kcal** — estimated energy for the *planned* amount, rounded to whole
  kcal. Conventions: water / salt / "to taste" → `0`; ingredients removed
  before serving (kombu strip, whole chillies, makrut leaves) → a small
  leached value or `~0`; at-table items (lime, raw garnishes) → `—`. The
  column should **sum to ≈ the recipe's stated Nutrition energy** — reconcile
  against it.
- A **Total row** closes the table:
  `| | **Total** | **~X kg** | **~Y** | |`
  where X = approximate combined weight of the planned amounts (flag when it
  includes a large water/stock volume) and Y = the recipe's stated Nutrition
  energy. A short italic note below the legend records the approximations.
- **No in-table category section headers.** The Type column carries the category.

**Ingredients are sorted strictly by time of use** — the sequence in which
each ingredient is first added in the method. Ingredients used at the same
step follow the order they appear in that step.

**No timing instructions in ingredient names.** Order and colour-coding
already convey when each ingredient is used. Keep only functional notes
that describe *how* an ingredient is prepared or handled:

- `(remove before blending)` — needs to come out before the blender step
- `(kept whole)` — preparation instruction
- `(no soak needed)` / `(no soak)` — saves the cook a decision
- `(whisk into stock first)` — prevents clumping
- `(whisk in off heat, never boil)` — critical technique note
- `(use what you have)` — quantity is flexible
- `(taste — very salty)` — salt warning
- `(garnish)` — served raw on top
- `(at table)` — not cooked in

Do **not** include timing phrases like `(add at stage 2)`, `(from t=90)`,
`(add just before blending)`, `(steamed separately from t=70)`.

**Ingredient emojis are representational only.** Every ingredient has a
**unique emoji** prefix in the Ingredient column, used consistently across
the table, the method, and the notes. **Never use a coloured circle or
square** (🟢🟡🟠🔵🟣🟤⚫⚪🔴 / 🟥🟨🟦🟫⬜ …) as an ingredient emoji — those
abstract shapes are reserved for the category system. Pick the most
evocative food / plant / utensil emoji available; an approximate match is
fine (e.g. cumin 🌰, paprika 🌶️, miso 🍶) as long as it is unique within
the file.

**Category circles never appear in the method or notes** — only the
representational ingredient emoji does, to avoid information overload. The
circles live solely in the Type column and the legend.

### Standard categories
- Vegetables · Aromatics · Spices / Pastes · Stock · Protein · Seasoning · Acid

---

## Nutrition Table

Single 4-column table — macros left, micros right, 8 rows each.

**Always report totals for the whole recipe** — never per serving or per 100g.

```markdown
| Macro | Total | Micro | Total |
|:------|------:|:------|------:|
| Energy | 1873 kcal | Iron | 16.3 mg |
| Protein | 54 g | Calcium | 754 mg |
| Carbohydrates | 198 g | Zinc | 16.2 mg |
| — of which sugars | 54 g | Magnesium | 524 mg |
| Fat | 100 g | Potassium | 4781 mg |
| — of which saturates | 75 g | Vitamin D | 0.4 µg |
| Fibre | 26 g | Vitamin B12 | 0.0 µg |
| Salt | 16 g | Folate | 427 µg |
```

### Computing nutrition values

Use `tools/js` — never Python, and no longer by hand in Wolfram. Write a recipe
JSON and run:

```bash
cd tools/js
node cli.js compute recipe.json    # whole-recipe totals + coverage report
node cli.js build   recipe.json    # writes the .foodnoms, cross-checks the endpoint
```

Full procedure: `RECIPE_NUTRITION_GENERATOR.md`. **No division by servings** —
totals are for the whole recipe. `compute` prints per-serving alongside the total
when `servings` is set, but the table takes the total.

The 16 slots, in canonical order: `{kcal, prot, carb, sugar, fat, sat, fibre,
salt, iron, calcium, zinc, magnesium, potassium, vitD, B12, folate}`. `salt` is
derived from sodium (`salt_g = sodium_mg × 2.5 / 1000`), which the tool does.

`compute` also reports **partial coverage** — any nutrient only some ingredients
supplied. Those totals are floors, not totals; flag them rather than quoting them
flat.

### FoodNoms download link (always embed)

**Every recipe's Nutrition section embeds a FoodNoms download link** — a
`BuildFoodNomsRecipe` URL that produces the `.foodnoms` collection. Like the
timeline image, the file is only generated **when the link is clicked**, so the
URL *is* the whole artifact; writing it into the page costs essentially nothing
(once you already have the ingredient nutrition data in hand).

Embed it as a one-line note beneath the nutrition table, carrying the
collection name with its `[DD-MM-YY] ✴️` stamp:

```markdown
*FoodNoms collection: **Recipe Name [DD-MM-YY] ✴️**. **⬇ [download `.foodnoms`](https://www.wolframcloud.com/obj/pirk0/BuildFoodNomsRecipe?name=…)** — generated only when clicked; totals verified to this table.*
```

**Generate the URL with `node tools/js/cli.js url recipe.json`** — don't hand-build
it. The tool emits the `custom*` form, so the endpoint makes no USDA call and
cannot fail on the FDC rate limit; it also picks the right column for a patched
ingredient, which must ride `fdcIds=` instead. Nutrients go in per 100 g, and
**sodium is sent as sodium (mg), not salt** — the tool handles the conversion.

Note the file itself is written locally by `cli.js build`; the link is how Holger
gets it onto a device. See `RECIPE_NUTRITION_GENERATOR.md` → Appendix A.

> ⚠ **Verify before committing.** Re-request the same URL with
> `-H 'Accept: application/json'` and confirm **HTTP 200** and that the returned
> totals (calories, protein, fiber, potassium, salt…) match the Nutrition
> table. This JSON view is what catches a wrong `fdcId` (an id that resolves to
> a different food) or an omitted ingredient — both have slipped through before.

---

## Method

Numbered steps. Every ingredient mention is emoji-prefixed on every
occurrence. Soak/prep notes go in a blockquote before step 1.

### Pressure cooker settings

**Every pressure cook step must state all three settings explicitly:**
- **Pressure level:** high or low
- **Timing:** minutes at pressure
- **Release method:** natural, delayed, or immediate

Never use immediate (quick) release.

Format in method text: inline at the end of the seal instruction.

```
Seal — high pressure, 15 min, natural release.
```

For multi-stage pressure cooking, each stage gets its own step with full
settings stated.

### Time references in method text

Write time references in plain English — never use `~t=85` or similar
shorthand. Use "at about 85 minutes" or "once stage 2 is underway
(at about 90 minutes)".

---

## Timeline

> ⚠⚠⚠ **ENDPOINT BROKEN — checked 2026-12-09. `RenderTimeline` currently returns a BLANK chart.**
> It answers **HTTP 200 with a valid ~35 KB SVG**, but the file contains **only black text glyphs**: title, legend entries, axis label. **There are no bars, no sync labels and no device colours in it at all** — no `rect` elements, none of the palette hexes below, and the only fill in the whole document is `rgb(0%,0%,0%)`.
>
> **It is not a parameter problem.** The repo's existing timeline URLs, including ones spot-checked as working on 2026-06-28, render identically blank today. **The endpoint changed, not the URLs.**
>
> **Until it is fixed: still embed the image** (the rule below stands, and the embed costs nothing), **but put a textual schedule table directly beneath it**, which this file already permits as a caption. The Squash, Carrot, Cinnamon & Ginger Soup shows the pattern.
>
> **To re-test:** fetch the SVG with `curl`, then check it for bars rather than trusting the HTTP status — `grep -c '<rect' file.svg` and `grep -oE 'fill="#[0-9A-Fa-f]{6}"' file.svg`. A blank chart and a good one are both HTTP 200 and both about 35 KB, so **size and status prove nothing.** To see it, render it in the pre-installed Chromium via an HTML wrapper with an `<img>` tag; a `fullPage` screenshot of the bare SVG times out, and `convert` has no `rsvg-convert` delegate in this container.

**Every recipe's Timeline section embeds the rendered `RenderTimeline` image — always, not a textual-only table.** It renders at markdown view-time (the URL is the whole artifact; nothing is fetched or stored when you write it), so it costs essentially nothing to include. A textual schedule may sit *beneath* the image as a caption, but never *instead* of it.

Rendered at markdown render-time via the Wolfram Cloud endpoint.
No local SVG files. Embed as a markdown image:

```markdown
![Cooking Timeline](https://www.wolframcloud.com/obj/pirk0/RenderTimeline?steps=<encoded>&syncs=<encoded>)
```

Build the encoded URL with `curl -sG '<endpoint>' --data-urlencode "steps=<json>" --data-urlencode "syncs=<json>" -w '%{url_effective}\n' -o /dev/null` (lets curl percent-encode it), then paste the `url_effective` into the image embed. (`wolframcloud.com` is allowlisted, so a quick `curl` round-trip also lets you spot-check the render — ASCII-only labels, per the warning below.)

### Endpoint

`https://www.wolframcloud.com/obj/pirk0/RenderTimeline`

### Parameters

**`steps`** — JSON object. Keys are track names (shown in legend).
Track order = top-to-bottom row order = **order of first device use**.

**`syncs`** — JSON array of vertical dashed milestone lines.

```json
[
  {"t": 85,  "color": "#1E3A5F", "label": "Add beans"},
  {"t": 125, "color": "#1F4D7A", "label": "Ninja done"},
  {"t": 142, "color": "#595959", "label": "Ready"}
]
```

URL-encode each JSON value before inserting into the query string.

> ⚠ **Labels must be ASCII-only.** A non-ASCII character in any track/step/sync
> label (`°`, `é`, `–` en-dash, `×`, curly quotes, emoji) makes the endpoint
> return a **valid-but-empty SVG** — title and axis render, but every bar/label
> silently vanishes, with **HTTP 200 and no error**. Write `200C` not `200°C`,
> `saute` not `sauté`, `-` not `–`. (Verified 2026-06-28: this was the cause
> behind the previously-unchecked endpoint render — the endpoint itself is fine,
> the failure mode is non-ASCII input. To spot-check a render without a browser:
> `curl -sG <endpoint> --data-urlencode "steps=…" --data-urlencode "syncs=…"`,
> then convert the SVG to PNG and view it; an empty body = a non-ASCII label.)

### Device colour palette

| Device | Hex |
|:-------|:----|
| Ninja | `#5A8CD1` |
| Blender | `#B772B7` |
| Wok / Pan | `#5AAD5A` |
| Steamer | `#D17A3A` |
| Oven | `#D1A83A` |
| Air fryer | `#3AB5B5` |

Sync line colors: use a darkened version of the triggering device's color,
or `#595959` (neutral grey) for the final "Ready" marker.

---

## Ninja Pressure Cooker Rules

**Never use immediate (quick) release** — heats and humidifies the kitchen.
Always use natural or delayed release.

Heat-up time scales with load mass:

| Load | Heat-up (room temp) |
|------|---------------------|
| ~1 kg | 18–21 min |
| ~1.5 kg | 25–28 min |
| ~2 kg | 30–35 min |
| ~2.5 kg | 38–42 min |
| ~4–5 kg | 50–60 min |

Second-stage heat-up (liquid already hot): ~10–15 min regardless of mass.
Frozen ingredients add ~8–12 min. Tomato-based dishes: water → veg →
sauce on top, do not stir before sealing.

**Pressure level:**
- **High pressure** (~120°C): legumes, dense roots, grains
- **Low pressure** (~107°C): delicate vegetables, corn for blending,
  anything where texture matters

**Pressure cook by ingredient** (verified against Nussinow_Cooking_Times.md):
- Potato / sweet potato: 0–1 min high
- Cauliflower, squash, courgette: 0–3 min high
- Carrot, beetroot, hard squash: 5–8 min high
- Corn (for blending): 30 min low (preserves sweetness)
- Black-eyed beans (unsoaked): 6–7 min high
- Soybeans (soaked overnight): 17–20 min high
- Soybeans (unsoaked): 35–45 min high
- Lentils (any): 4–6 min high
- Other dried legumes (unsoaked): see Nussinow table for specific bean


---
