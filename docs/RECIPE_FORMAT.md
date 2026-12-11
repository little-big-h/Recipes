# Recipe Format Standard

Recipes are stored as **Markdown** in `~/Documents/Claude-Interchange/`.
No PDF generation. Print directly from the markdown renderer of your choice.

Each recipe produces one file: `{recipe_name}.md`

Timelines are Mermaid gantt charts written into the file itself — no image
host, no local SVG files. See **Timeline** below.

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

🚫🚫 **THE CHART AND NOTHING ELSE. No caption.** (Holger, 2026-12-11: *“all of the notes in the timeline section are pointless”*.) **Do not write a paragraph under the chart summarising the schedule, naming the long pole, explaining which tracks overlap or saying how long the day is.** The chart shows all of it, and `:active` / `:done` show where the attention goes. **2487 words were removed from 31 recipes on the day this was written.**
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
node cli.js build   recipe.json    # writes the .foodnoms (fully local, no network)
node cli.js read    out.foodnoms   # decode it back: entry names + whole-recipe totals
```

⚠ **Nothing verifies the file against a second implementation** — the endpoint
cross-check was removed on 2026-12-11. `read` the file back and confirm the
totals match this table before quoting the numbers.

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

🚫🚫 **INSTRUCTIONS ONLY. The method tells the cook what to do, and nothing else.** (Holger, 2026-12-11, emphatic.)

🚫🚫 **AND POSITIVELY. Never write what the cook is not supposed to do.** (Same day, same force.) **Say what the hands do.** ⚠ **Do not mention a path that was not taken** — the chili's method opened *“no overnight soak”*, which told the cook about a step he was never going to perform.

| ❌ Negative | ✅ Positive |
|:--|:--|
| no overnight soak | **beans go in dry** |
| never quick release | **natural release** |
| don't put the broccoli in the pot | **steam the broccoli separately, add it in the bowl** |
| never boil the miso | **whisk the miso in off the heat** |
| do not crowd the tray | **single layer, two trays if it piles** |

**The information is identical; only the framing changes.** Where a genuine hazard has no positive form, **state the safe action and leave the hazard to the notes.**

### Two carve-outs, both ruled on 2026-12-11

**✅ `X, not Y` doneness calibrations stay exactly as they are.** `pale, not caramelised` · `golden, not mahogany` · `deep golden, not black` · `just-tender, not soft` · `sixty minutes, not ninety`. These are **two points on one scale, and the second point is the useful half** — `golden` on its own does not say where to stop. They are not telling the cook to refrain from anything, so the positive-framing rule does not reach them, and converting one costs real precision. ⚠ **Leave them alone.** About twenty exist across the recipes.

**✅ A negative that sits in the *reason* moves to the notes rather than getting rewritten.** Where the instruction is already positive and only its explanation is negative — *“Pull the pan off the heat — boiling it now would split the emulsion”* — the mechanism goes under Design notes and the method keeps the bare instruction. This satisfies both method rules at once, and it loses nothing, because the explanation was in the wrong section to begin with. ⚠ In most cases the notes **already carry the same fact**, so the method line is simply deleted; check before writing a new bullet.

- **One to three lines per step.** Quantities, temperatures, times, order.
- **Keep only the warnings a cook acts on in the moment** — *never quick release*, *stir before sealing*, *it burns in fifteen seconds*, *peeling is not cosmetic*. If knowing it changes what the hands do in the next minute, it stays.
- ⚠⚠ **Everything else goes to Design notes**: why a technique was chosen, what it replaced, what was measured, what a book said, what changed and when, what was rejected and on what grounds. **Moved, not deleted** — the reasoning is what stops the next version repeating a mistake, it just does not belong where someone is cooking.
- ⚠ **Blockquotes under a numbered step are the symptom.** The Chili con Hongos had **37 of them and 2138 words** inside its method before this rule; the method is now ten steps and the file is 30% shorter overall, because moving the prose also exposed how much of it was duplicated.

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

**Every recipe's Timeline section holds a Mermaid gantt chart — always, not a textual-only table.** It is a fenced ` ```mermaid ` block written into the recipe file, which GitHub's markdown view and Obsidian both render natively. Nothing is fetched at view time and there is no host that can go down. A textual schedule may sit *beneath* the chart as a caption, and is worth adding when it carries detail the bars cannot (temperatures, pressure settings, per-ingredient emoji), but never *instead* of the chart.

*(Superseded 2026-12-11: timelines used to be `RenderTimeline` image embeds served by Wolfram Cloud. That endpoint regressed to rendering blank charts and the dependency was removed. `tools/js/lib/timeline.js` holds the converter if an old URL ever turns up.)*

### Shape

````markdown
```mermaid
gantt
    dateFormat H:mm
    axisFormat %H:%M
    tickInterval 30minute
    section Instant Pot
    Kombu in, Sous Vide 60 C :instant-pot-kombu-in, 0:05, 74m
    Pull kombu, stems in :instant-pot-pull-kombu, 1:19, 5m
    section Oven
    Preheat 220 °C fan :oven-preheat, 0:14, 12m
    Mushrooms dry, no oil :oven-mushrooms-dry, 0:26, 23m
    Dashi ready :milestone, sync-dashi-ready, 2:02, 0m
```
````

- **Times are clock offsets from the start of the cook**, in `H:mm` — `0:00`, `0:05`, `2:38`. Not minute counts.
- **A task is `Label :id, start, duration`.** The duration carries a unit: `74m`. Minutes (`m`) and hours (`h`) are both fine.
- **`section` is a device or workstation**, and section order is **order of first use**, top to bottom — the same rule the old format used.
- **Ids must be unique across the whole chart.** `<section>-<step>` is the convention; two sections often share a step name. Nothing references them yet, but they are what lets you switch a task to `after <other-id>` by hand later.
- **✅✅ SCHEDULING: hands-off as EARLY as possible, hands-on as LATE as possible** (Holger, 2026-12-11). **Hands-off work is the critical path and should start at 0:00** — a steep, a pressure cook, a prove. **Hands-on work slides to just before the step that needs it**: an onion is cut to finish as the wok comes up to heat, not at the start of the cook, because a cut onion waiting forty minutes is a worse onion and the cook gained nothing.
  - ⚠⚠ **Two hands-on bars must never overlap.** There is one cook. Schedule them backwards from their deadlines and check the result; the Chili con Hongos needed one task moved after the first attempt put cutting the batons across the spice bloom.
  - ⚠ **As-late-as-possible leaves no slack by construction.** The hands-on bars end up back to back, so an overrun pushes everything after it. **Say so in the caption** rather than quietly padding the estimates — the cook can always start a cut early if they want the buffer.
  - ✅ **Split a task when half of it is waiting.** “Steam and peel peppers” became `Steam covered` (hands-off) and `Peel peppers` (hands-on), which let the peeling slide twenty minutes later.
- **✅✅ HANDS-ON tasks carry `:active`. HANDS-OFF tasks carry NO TAG.** (Holger, 2026-12-11.) `Label :active, id, start, duration` for hands-on; `Label :id, start, duration` for hands-off. **Every tag in a recipe file therefore means what it says.**
  - ✅ **The grey comes from the webapp, not from a tag.** `webapp/js/mermaid-charts.js` passes `themeVariables: { taskBkgColor: '#d3d3d3', taskBorderColor: '#808080' }`. **Those are the exact colours the retired tag produced** — `rgb(211,211,211)` on `rgb(128,128,128)`, measured in both the light and dark themes — so the rendered chart did not change when the tag was removed.
  - ⚠⚠ **`:done` is RETIRED (2026-12-11).** It was Mermaid's muted class, pressed into service for grey, and it ended up printing the word *done* on **182 bars across 51 files** describing steps that had not started. **It was also justified with a claim that turned out to be false**: that styling had to live in the tag because the webapp's `securityLevel: 'strict'` blocks `%%{init}%%`. Measured in Chromium against `webapp/vendor/mermaid.min.js`, a chart carrying `%%{init: {'themeVariables': {'taskBkgColor': '#ff0000'}}}%%` renders red under **both** `strict` and `loose`. **`securityLevel` governs HTML inside labels and `click`/`href` handlers — not theme variables.** Probe: `scratchpad/init-probe.keep.js`.
  - ⚠⚠ **KNOWN COST: the grey does not travel outside the webapp.** On GitHub and in Obsidian a hands-off bar renders in the default accent `rgb(138,144,221)` and a hands-on bar in `:active`'s `rgb(191,199,255)`. They are still distinguishable, **but the emphasis is inverted — the paler bar is the hands-on one.** The alternative was an `%%{init}%%` directive in all 58 charts, which would carry the grey everywhere; Holger chose the webapp route to keep the recipe files clean.
  - ✅ **Two side effects of the grey were fixed in `webapp/css/app.css`, not in the recipe files** (Holger chose the CSS route, 2026-12-11). Mermaid's own gantt rules are **id-scoped** — `#mermaid-chart-N .task0` — which outranks any class selector, so both rules carry `!important`. That is the reason, not laziness.
    - **Milestones had gone grey.** A `:milestone` carries no fill of its own and inherits the untagged `task` class, so the diamonds vanished into the hands-off bars: light `rgb(138,144,221)` → `rgb(211,211,211)`, dark `rgb(89,92,92)` → `rgb(211,211,211)`. **Mermaid has no `milestoneBkgColor`**, only the class. `rect.milestone` now takes `--timeline-milestone-fill` / `--timeline-milestone-stroke`, which restore **exactly** the old light-theme colours and give dark the white outline that theme already uses on its bars.
    - **Labels on hands-off bars had gone white.** Mermaid colours `.taskText0`–`3` for a bar painted in its own accent — white in light, cream in dark — and against a light grey bar that is unreadable. `text.taskText:not([class*="activeText"])` now renders **black in both themes**. ⚠ The `:not()` matters twice over: hands-on labels carry an extra `activeText` class that Mermaid already darkens, and labels drawn **outside** a short bar sit on the page background and must stay light in dark mode.
    - ⚠ **Still Mermaid's default and deliberately untouched:** in the **dark** theme a hands-on label is cream `rgb(226,220,214)` on the `#81b1db` bar, which is mediocre contrast. It predates all of this and was not introduced by the grey.
  - **An untagged bar is a step that runs without the cook** — so the chart shows at a glance where the attention has to be, and where the time is free for something else.
  - **The test is whether the cook is occupied for the step's DURATION**, not whether it begins with an action. Loading a pressure cooker takes hands, but the bar is the cook, so it is untagged.
  - ⚠⚠ **An unattended appliance beats the verb.** `Brown batons 220C` in an **Oven** section is the oven browning them, so it is NOT active. **Ninja and Instant Pot are the exception** — both have a sauté mode where the cook stirs, so those go by the verb.
  - ⚠⚠ **Occasional attention is hands-OFF.** Charring peppers under a grill needs turning twice in twenty minutes, so it is untagged — **the cook is free for almost all of it.** (Holger, 2026-12-11, applying the duration test more strictly than Claude first did.) ⚠ **Charring in a WOK is the opposite**: continuous movement, so `Char corn` is active while `Char peppers` is not. **The verb does not decide it; what the cook has to do for the duration does.**
  - ✅✅ **The whole point of the tag is that hands-on work fits inside hands-off gaps.** On the chili the 🧅 onion is cut while the 🫑 peppers char and the 🫘 beans cook — both untagged — and the 🍄 batons are cut during the simmer. **Reading the chart, the free time is the untagged bars.**

- **⚠⚠ Milestones go INSIDE the section whose step they complete — there is no `Milestones` section.** (Holger, 2026-12-11; all 58 charts converted.) Duration is `0m`, and the line sits in its section **in time order with that section's tasks**.
  - **The test is which step the milestone COMPLETES, not which one it feeds.** `Beans done` goes under *Instant Pot*, `Deglaze into pot` under **Wok** — not *Instant Pot* — and `Batons and miso in` under *Oven*, because that is where the batons came from.
  - ⚠⚠⚠ **The label routinely names the DESTINATION, and that must not decide it.** `Squash to wok` belongs to **Ninja**, which is the device that just finished the squash. **A task that merely STARTS at the milestone's time never wins.**
  - ⚠ **Ties are common** — several devices often finish something on the same minute. **Break the tie toward the ending task that names the milestone's subject**: `Cauliflower done` at 0:36 goes to the section whose *cauliflower* task ends then, not the one whose cauliflower task starts then.
  - ❌ **No `Ready` milestone.** The chart already ends where the cooking ends, so a terminal marker duplicates it. ✅ **`Ready to chill` is different and stays** — it says what happens next rather than marking the end. Mermaid places a milestone at *start + duration/2*, so any other duration moves the marker off its time.
- **`tickInterval`** — `15minute` up to about 90 min of cooking, `30minute` to about 4 h, `60minute` beyond. The unit is singular and takes no plural: `15minute`, never `15minutes`.

### Traps

These were established by rendering mermaid 11.4.1 in Chromium, not read off the docs.

> ⚠⚠ **A colon in a label silently truncates it.** Mermaid splits `Label :metadata` on the **first** colon, so `Off heat: coconut + tofu` renders as just **`Off heat`** — and `parse()` returns true, a bar is drawn, and nothing errors. **Write `Off heat - coconut + tofu`.** This is the one character that must never appear in a label.

> ⚠ **An invalid duration token yields a zero-duration task, also silently.** `3dX` draws nothing. Durations must be a number followed by one of `ms s m h d w M y`.

**Safe in labels:** commas, semicolons, parentheses, `&`, `#`, `%`, `+`, `<`, `>`.

**Non-ASCII is safe** — `220 °C`, `sauté`, `–`, `×` and emoji all render correctly. The old ASCII-only rule was a Wolfram limitation and no longer applies, so write temperatures and French terms properly.

### Checking a chart

Mermaid fails silently in several ways, so a chart that "parses" is not proven. To verify one, render it in the pre-installed Chromium and assert that **every declared task drew a bar** and **every label reached the SVG text** — truncation at a colon shows up as a label that is present in the source but absent from the render. All 58 charts in the repo were checked this way (621 bars) when they were converted.

### Colour

Charts use Mermaid's default palette; sections alternate background shading automatically. **There is no per-device colour any more.** Mermaid gantt has no per-section colour option — only per-task CSS via a `themeCSS` block keyed on task id — and the device name sits in the row label, which identifies the track more directly than a legend colour did. The retired palette (Ninja `#5A8CD1`, Blender `#B772B7`, Wok/Pan `#5AAD5A`, Steamer `#D17A3A`, Oven `#D1A83A`, Air fryer `#3AB5B5`) is recorded here only so the old URLs stay readable.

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
