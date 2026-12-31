# Recipe Nutrition Generator (USDA → FoodNoms + Nutrition table)

A **playbook for another Claude**. Given a recipe markdown file, produce two
things from authentic USDA data:

1. a **`.foodnoms` recipe file** (importable into FoodNoms), and
2. a **USDA-sourced Nutrition table written back into the recipe `.md`**
   (plus a reconciled `Est. kcal` column).

It ties together the existing specs — read them first:

- `FOODNOMS_FORMAT.md` — the `.foodnoms` file shape (§6 recipe, §8 nutrients, §11 patches).
- `RECIPE_FORMAT.md` — the recipe `.md` Ingredients/Nutrition table conventions.
- `../tools/js/README.md` — the tool that does steps 2–4.

```
recipe.md ─▶ parse ingredients+amounts        (Step 1, by hand)
          ─▶ resolve each to a USDA fdcId     (Step 2, cli.js search — you judge)
          ─▶ write a recipe JSON spec         (Step 3)
          ─▶ cli.js build                     (Step 4: fetch, compute, write the file)
          ─▶ cli.js read                      (Step 4b: decode it back and check it)
          ─▶ write back the Nutrition table   (Step 5)
```

> **Where the work happens:** USDA lookup, the nutrition arithmetic and
> `.foodnoms` assembly all run **locally in `tools/js`** (Node, zero
> dependencies). Never Python; never hand-build the JSON. The Wolfram endpoint's
> only remaining job is **hosting the clickable download link** — see
> **Appendix A**.
>
> ⚠ **The endpoint cross-check was removed on 2026-12-11** (Holger's
> instruction). `tools/js` is now the only implementation of this format, and
> **nothing independent confirms its output.** Never say a file was
> "cross-checked". Step 4b is what replaces it.

---

## Prerequisites

- Node ≥ 20. `cd tools/js && npm test` should pass (105 tests, offline).
- The recipe `.md` to process.

That is the whole list. There is no Wolfram kernel step, and nothing to paste
into an evaluator.

---

## Step 1 — Parse the recipe

From the **Ingredients** table, for each row capture `{name, amount, unit}`:

- **Name** — strip the leading ingredient emoji and any parenthetical handling
  notes (`(garnish)`, `(no soak)`, `(taste — very salty)`, …). Keep the food
  identity and state words (raw/cooked/canned/dried) — they drive matching.
- **Amount** — use **Actual used** if filled in, else **Planned**.
- **Unit** — `g` → `gram`, `ml` → `milliliter`.
- **Non-mass amounts** (`4–5 stalks`, `1 tbsp`, `generous`): resolve to grams in
  Step 2 via a USDA `measures[]` entry; if none, estimate and flag.
- **Exclusions** — items with `Est. kcal` of `—`, or marked `(garnish)` /
  `(at table)`, are at-table extras: **omit** them from both the `.foodnoms`
  entries and the totals (per `FOODNOMS_FORMAT.md` §6 "omit, don't zero").
- **Removed-before-serving** items (e.g. kombu, lemongrass stalks, makrut
  leaves, bruised ginger, bay, whole spices fished out): include at their small
  leached contribution if the recipe gives one, **else omit**. Mirror the
  recipe's intent.
  - **Keep the ingredient row** in the recipe's table, with `—` in the kcal
    column and *(removed before serving)* after the name, so the dish still
    records what went in. The exclusion is from the totals, not from the record.
  - ⚠ **The test is eaten / not eaten, not where it is served.** Components
    handed round at the table that people actually eat — edamame, wilted
    greens, roasted chunks, pickles — are **included in full**. Only genuine
    garnishes carrying `—` / *(garnish)* are excluded.
  - ⚠⚠ **This rule was broken on 2026-11-18** (Beetroot & Coconut Soup): 60 g of
    lemongrass was costed at full weight although the method fishes the stalks
    out. The energy error was 59 kcal and trivial; **the iron error was 4.9 mg,
    15% of the dish's figure**, because lemongrass is iron-dense at 8.17 mg per
    100 g. **A removed aromatic can be a rounding error on energy and a serious
    error on micronutrients at the same time** — do not judge the size of the
    mistake by the calories. Promoted to a hard rule in `CLAUDE.md`.

---

## Step 2 — Resolve each ingredient to a USDA `fdcId` (semi-automatic)

```bash
cd tools/js
node cli.js search "butternut squash raw" 5
```

Output is `fdcId · dataType · description`, ranked by USDA relevance. **The tool
never auto-picks** — picking the top hit unseen is how "Squash, winter,
butternut, raw" quietly becomes a butternut squash *soup* record. Rank candidates
by dataType preference: **Foundation > SR Legacy > FNDDS > Branded**
(see `USDA_FDC.md`).

Use `node cli.js food <fdcId>` to see a candidate's full per-100 g block before
committing — useful when two records differ in which nutrients they even carry
(the one that actually has `sugars`/`calcium` is usually the one you want).

**Decide automatically vs ask — the semi-automatic rule:**

- **Auto-accept** when the top sensible candidate is an *(almost) exact* match —
  ALL of:
  - its description's core food noun matches the ingredient, **and**
  - the state/prep qualifiers are compatible (raw vs cooked, canned, variety),
    **and**
  - it is a generic (non-Branded) record for a generic ingredient.

  i.e. there is no competing choice that would *materially* change the nutrition.
  Proceed silently and record the pick.

- **Ask for confirmation** (via `AskUserQuestion`) when there is significant
  discrepancy or ambiguity:
  - no candidate matches the core food;
  - the best candidates differ in a way that moves nutrition meaningfully
    (raw vs cooked, dried vs fresh, different variety/brand);
  - only Branded hits exist for a generic ingredient (or vice-versa);
  - it is a compound/prepared pantry item not cleanly in USDA — e.g. **white
    miso, tsuyu, dashi-soy, hon-mirin, coconut aminos, shiitake powder,
    nutritional yeast, curry paste**.

  When asking, present the ingredient, the cleaned query, and a short candidate
  table (`fdcId · description · dataType`) with **your recommended pick first**.

**Fallback when there is no good USDA match** (pantry/compound items), in order:

1. **The curated map** — `tools/ingredient-map.json`, referenced by `"ref"`
   (exact name or `foodID`). This wins over USDA where it has an entry; that is
   what it is for. See `INGREDIENT_MAP.md`.
2. Reuse the `nutrients` from an existing `../examples/*.foodnoms` entry.
3. A `local:` custom food from label data, or calories-only from the recipe's
   `Est. kcal`. No `source`; treat it as an estimate.

---

## Step 3 — Write the recipe JSON spec

```json
{
  "name": "Creamy Butternut & Soy Bean Soup [10-06-26] ✴️",
  "servings": 5,
  "ingredients": [
    { "fdcId": 2685570, "grams": 1918, "note": "butternut squash, cubed" },
    { "fdcId": 174270,  "grams": 326,  "note": "dry soybeans" },
    { "ref": "Hon-Mirin", "grams": 40, "unit": "milliliter" }
  ]
}
```

- ⚠⚠ **A `note` must contain no semicolon.** It is the endpoint's column separator, so `cli.js url` rejects the whole spec with *"note must not contain ';'"*. **`cli.js build` accepts it and writes the file regardless**, which is the trap: the local artifact looks finished and only the link fails. **Use a comma or a dash.** Hit twice on 2026-12-14, on the pandoro and on Anja's brown rice. ⚠⚠⚠ **IT IS NOT ONLY `note`. Every free-text column the endpoint carries has the same rule**, and the error names whichever one you hit: a map entry’s **`secondary`** comes through as `customSecondarySources` and is rejected with *"secondarySource must not contain ';'"*. **Caught on 2026-12-31 on the Veggie’s Dairy yoghurt**, where the `note` was clean and the semicolon was in the map entry instead — so checking the spec alone is not enough. ✅ **Grep the whole spec AND the map entries it references for `;` before running `cli.js url`.** The same applies to `brand` and the other `custom*` text columns.
- `fdcId` pins a USDA record; `ref` looks up the curated map.
- `grams` is the quantity in the block's base unit. Metric only.
- `unit` defaults to `gram`; use `milliliter` for liquids.
- `uncertainty` — the per-entry tier (0 / 10 / 30). Required for **meal logs**
  (`collectionType: 2`); see `MEAL_LOGGING.md` → Uncertainty policy. For a recipe
  file it can be omitted.
- `note` becomes the entry's note.
- `"foodnoms": { … }` carries build options — `collectionType` (3 = recipe,
  default; 2 = meal), `emit`, `totalServingSize`, `uncertainty`.

**Density:** USDA values are per 100 g. For `milliliter`-measured liquids they
apply per 100 ml assuming density ≈ 1 g/ml. Flag oils/syrups (density ≈ 0.9) if
the amount is large enough to matter.

**Patching a USDA record.** When a record is right about the food but missing or
wrong on a nutrient, do **not** edit the numbers — that destroys the provenance.
Add a `patch` (the 3-tier weightless patch, `FOODNOMS_FORMAT.md` §11):

```json
{
  "fdcId": 169242, "grams": 30,
  "patch": { "vitaminD": 17.6 },
  "patchNote": "Sun-dried gills-up: ergosterol converts to D2; the raw record predates that step."
}
```

`build` then writes two companion `.foodnoms` files alongside the recipe — the
delta alone, and a "🩹 … #Patched" recipe showing the untouched USDA food plus
the patch, so the arithmetic stays auditable. Details and the two consequences
(URL routing, ingredient regrouping) are in `../tools/js/README.md` → Patches.

---

## Step 4 — Build the file

```bash
node cli.js compute recipe.json   # inspect the totals first
node cli.js build   recipe.json   # write the .foodnoms — local, no network
```

`compute` prints whole-recipe totals and — importantly — a **partial-coverage**
list naming any nutrient that only some ingredients reported. Those totals are
*floors*, not totals; say so rather than quoting them flat.

`build` writes the file and stops. It makes no Wolfram request and prints no
verdict, so **the only warnings worth reading are the `⚠` lines it prints
itself** (reordered entries, missing nutrients).

### Step 4b — Read the file back

```bash
node cli.js read "<the file build just wrote>"
```

This decodes the container and prints the recipe JSON plus whole-recipe totals.
It is the only check left, so it is not optional when the numbers are going to
be quoted. Confirm:

- **every entry name is the food you meant** — a wrong `fdcId` produces a
  plausible file with the wrong ingredient in it, and the totals alone will not
  show it;
- **the entry count matches the ingredient list**, minus anything excluded for
  being removed before serving;
- **the totals match what `compute` printed**, and what you are about to write
  into the Nutrition table.

⚠ This is a self-check: it decodes what `tools/js` wrote using `tools/js`. A bug
shared by the writer and the reader is invisible to it. It catches resolution and
arithmetic mistakes, not format bugs.

Save the file as `../examples/<Recipe Name> <ddmmyy>.foodnoms` (FoodNoms' own
naming: date slashes dropped). The download filename `build` chooses already
strips the `[DD-MM-YY]` stamp, emoji and `#`, and spells `&` as `and`; the full
stamped name is kept as the in-file collection name.

---

## Step 5 — Write back the Nutrition table

Take the totals from `cli.js compute` (or `cli.js read` on the written file) and
map them to the table rows, with these rules:

- **Salt** is reported, not sodium: `salt_g = sodium_total_mg * 2.5 / 1000`
  (FDC gives sodium; the tool derives `salt` for you).
- **Units / rounding** (match existing recipes):
  | Row | Unit | Round |
  |---|---|---|
  | Energy | kcal | whole |
  | Protein, Carbohydrates, — sugars, Fat, — saturates, Fibre, Salt | g | whole |
  | Iron, Zinc | mg | 1 dp |
  | Calcium, Magnesium, Potassium | mg | whole |
  | Vitamin D, Vitamin B12 | µg | 1 dp |
  | Folate | µg | whole |

Write back into the recipe `.md`:

- **Replace the Nutrition table** (4-col, 8 rows each — `RECIPE_FORMAT.md`) with
  the computed totals (**whole recipe, never per serving**).
- **Update the provenance italic note** above the table to:
  *"Total values for the whole recipe. **USDA-derived** — per-ingredient USDA
  FoodData Central values (per 100 g) summed in `tools/js`; **not
  FoodNoms-verified** (replace on next cook per `../../docs/RATINGS.md`)."*
  Per `CLAUDE.md`, the "not FoodNoms-verified" flag **stays** — USDA is a better
  estimate, not a FoodNoms reconciliation. Only drop that flag for real
  FoodNoms-verified totals. Note the flag is **macros/salt only**: micros are
  committed best-estimates and are never caveated as pending verification.
- **Embed the FoodNoms download link** from `node cli.js url recipe.json`
  (required — `CLAUDE.md`). See **Appendix A**.
- **Reconcile the Ingredients table:** set each `Est. kcal` to
  `round(calories * amount / 100)` and update the **Total row** energy so the
  column sums to the new Nutrition Energy (`RECIPE_FORMAT.md` requires this).
- Also update the matching `remarks` row in `docs/RATINGS.md` if it carried an
  "estimates" caveat (adjust to "USDA-derived, not FoodNoms-verified").

---

## Step 6 — Verify

- **Read the entry names back** with `cli.js read` (Step 4b); check each USDA id
  resolved to the intended food (raw vs cooked, right variety, right bean). A
  mis-resolution shows up here immediately and nowhere else. To decode the
  container by hand instead, see Appendix B.
- **Internal consistency:** summed entry `calories` ≈ Nutrition Energy;
  `totalServingSize` ≈ Σ ingredient mass; `Est. kcal` column sum == Total row ==
  Nutrition Energy.
- **Spot-check** one or two ingredients' fetched values against FDC.
- **Check the coverage report** from `compute` — any nutrient sourced from only
  some ingredients is a floor, and should be flagged as such rather than quoted.

---

## Provenance (important)

USDA-derived totals are high-quality **estimates**, *not* FoodNoms-verified.
Keep the not-verified caveat (`CLAUDE.md` forward-protocol); only a real FoodNoms
reconciliation on a cook clears it. Flag any `ml≈g` approximations and any
custom-food fallbacks.

---

## Worked example (Japanese corn soup v3)

Running this on `recipes/soups/creamy-corn-soup-japanese-v3.md`:

- **Auto-match** (clean generic USDA hits): frozen corn, dry soybeans, onion,
  bok choi, spring onion.
- **Ask / fallback** (compound pantry items, no clean USDA generic): white miso
  (USDA *has* "Miso" — confirm), **tsuyu, dashi-soy, hon-mirin, shiitake powder,
  nori, nutritional yeast** — resolve from `tools/ingredient-map.json`, an
  existing `examples/` entry, or a `local:` custom food.
- **Omit**: sesame oil drizzle and nori/sesame garnishes if marked at-table
  (`Est. kcal` `—`).

---

# Appendix A — the Wolfram Cloud endpoints

Wolfram Cloud does **one** job now: serving a URL. Producing the file is Step 4.
Two Cloud Objects are deployed from `../tools/foodnoms-cloud.wl`:

- **`BuildFoodNomsRecipe`** — construction. Takes already-resolved ingredients
  and returns one `.foodnoms` file per call.
- **`ResolveFDC`** — the endpoint's own name→candidates search. **Superseded by
  `cli.js search`**, which is faster, cached, and does not spend the endpoint's
  FDC quota. Kept for reference.

## The download link (required in every recipe)

```bash
node cli.js url recipe.json
```

The URL **is** the artifact: clicking it issues a GET, and
`Content-Disposition: attachment` names the file — so it costs nothing to embed
and is how Holger gets the file onto a device. Embed it in the recipe's Nutrition
section.

`cli.js url` emits the `custom*` form: nutrients travel inline in the query
string and the endpoint makes **no FDC call at all**. That is what fixed the old
failure mode — see *Why the endpoints were failing* in `../tools/js/README.md`.
The exception is a patched ingredient, which must ride the `fdcIds` column
because `patchFor[]` keys off an `fdcId`.

**Query length is the live constraint.** Nutrients inline are not free: a
9-ingredient recipe is ~3.9 KB on endpoint v8, ~5.8 KB on v7, and common server
limits start at 8 KB. Check the length `cli.js url` prints on stderr for a large
recipe.

## Verifying the link

```bash
curl -s -H 'Accept: application/json' '<url>' | head -c 2000
```

Returns `{filename, recipe, totals, estKcal[], warnings}` — the same JSON view
`cli.js build` diffs against. Confirm HTTP 200 and that `totals` match the
Nutrition table. Without the `Accept` header the same URL returns the raw bytes
(`Vary: Accept` keeps caches from crossing the two views).

## Companion files via `emit`

One call → one file. Keep **all params identical** and change only `emit` to
fetch a patch companion; the recipe's `notes` lists the available names
(URL-encode them). `cli.js build` writes all of them locally in one go, so this
is only needed for the hosted copies.

## Endpoint version

`?emit=version` returns the deployed `$fnVersion`. Compare it against
`$fnVersion` in `../tools/foodnoms-cloud.wl` to tell whether a redeploy is
pending.

> **⚠ v8 is drafted but NOT deployed.** It adds `customSources` /
> `customSecondarySources` (USDA provenance on inline entries) and
> `nutrientNameSets` / `customNutrientSetIds` (interned nutrient-key lists, −33%
> URL length). Both default to empty, so all existing recipe URLs are unaffected.
> `cli.js url` still emits the v7 form until someone raises `endpointVersion` in
> `tools/js/lib/foodnoms-url.js`. Deploy steps: `../tools/js/README.md`.

## Endpoint design notes (unchanged, still true)

**No JSON crosses the wire.** Every field is its own **typed query parameter**,
parsed declaratively by the framework's interpreters (never `ImportString`, never
string surgery — see `CLAUDE.md`). The ingredient list is stored **decomposed**
(Holger's "DSM"): parallel typed arrays aligned by position, because
`CompoundElement` cannot carry typed tuples in a query string (Wolfram forbids
`DelimitedSequence[CompoundElement[…]]`). Mis-aligned column lengths → **HTTP
400** naming the offending arrays.

| Param | Type | Carries |
|---|---|---|
| `name` / `servings` / `emit` | String / Integer / String | recipe name, servings, which file |
| `collectionType` | Integer | 3 = recipe (default), 2 = meal |
| `totalServingSize` | Number (optional) | cooked yield in g; omit → Σ ingredient weights |
| `fdcIds` / `grams` | comma-lists | USDA ingredients — **endpoint resolves these itself** |
| `patchFdcIds` / `patchNutrientNames` / `patchDeltas` | comma-lists | sparse per-100 g patches |
| `customNames` / `customFoodIds` / `customQuantities` / `customUnits` | `;`-lists | inline foods |
| `customNutrientNames` / `customNutrientValues` | nested (`;` between foods, `,` within) | each inline food's block |
| `fdcUncertainties` / `customUncertainties` | aligned lists | per-entry uncertainty tier |
| `customBrands` / `customBarcodes` / `customUrls` / `customNotes` | `;`-lists | optional provenance |

---

# Appendix B — reading a `.foodnoms` already on disk

```bash
node -e 'import("./tools/js/lib/foodnoms-file.js").then(({foodnomsDecode,foodnomsTotals})=>{
  const j = foodnomsDecode(require("fs").readFileSync(process.argv[1]));
  console.log(JSON.stringify(j, null, 2));
  console.log(foodnomsTotals(j));
})' -- "path/to/recipe.foodnoms"
```

`foodnomsTotals` gives the 16 slots + derived `salt`. The container is an
**uncompressed** LZFSE block (`'bvx-'` + uint32-LE length + raw JSON + `'bvx$'`),
so this is a plain parse — no codec, and never Python.

Note FoodNoms' *own* exports are compressed (`'bvxn'` / `'bvx2'`);
`foodnomsDecode` refuses those loudly rather than parsing compressed bytes as
JSON. Read one of those in FoodNoms, or re-export.

---

## ⚠⚠⚠ The `baseAmount` trap in `ingredient-map.json` — found 2026-12-07

**The tool scales a map entry by its `baseAmount`, but the values live in a field called `per100`.** Where `baseAmount` is 100 those agree and nothing goes wrong. **Where it is not, the figures are silently multiplied by `100 / baseAmount`,** and nothing in the entry's name or shape warns you.

**How it surfaced:** the Chili con Hongos design came out at **59.6 g of fat against a hand-sum of 42.3 g**. Every USDA record checked out individually. **8 g of `Cumin Seeds` was returning 18.8 g of fat**, because the entry declared `baseAmount: 8` while its `per100` block held genuine per-100 g values — so the tool read 375 kcal as the figure for 8 g, a **4688 kcal/100 g** cumin seed.

✅ **Seven entries were corrected to `baseAmount: 100`**, chosen by a test that leaves no judgement: *their per-baseAmount reading is physically impossible, and their stored kcal matches the known per-100 g value for that food.*

| Entry | was | per-base implied | Real |
|:--|--:|--:|--:|
| Cumin Seeds | 8 g | 4688 kcal/100 g | 375 |
| Dried Coriander | 3 g | 10000 | 300 |
| Black Sesame Seeds | 5 g | 11600 | 580 |
| Shiitake Mushroom Powder | 8 g | 3594 | 287.5 |
| Goji Berries, Dried | 15 g | 2311 | 346.7 |
| Dashi-Soy Sauce (Emma Basic) | 10 ml | 500 kcal/100 ml | 50 |
| Bok Choi | 400 g | 3 kcal/100 g | 13 |

⚠⚠ **Any recipe that used one of these overstated it by `100 / baseAmount`** — 12.5× for cumin, 33× for dried coriander, 20× for black sesame. **The absolute error is small where the dose is small**, which is why it went unnoticed, but it is not zero and it hit micronutrients harder than energy.

### ✅ The serving-based entries, chased 2026-12-07

**The scaling code settles how they behave: `factor = quantity / baseAmount`, and `baseUnit` is NEVER consulted** (`lib/recipe.js`). So an entry declaring `baseAmount: 1 serving` multiplies its figures by the **gram count** — asking for 8 g of a 2600 kcal entry would have returned 20,800 kcal.

✅✅ **Nothing in the repository used any of them.** No recipe spec and no built `.foodnoms` references a single one, so **no existing work is wrong because of this.** They were landmines, not damage.

| Entry | Verdict |
|:--|:--|
| **Nori Flakes (garnish)** | ✅ **FIXED.** Its 200 kcal is exactly the real per-100 g figure (×1.0), so `baseAmount` went 1 → 100. Unambiguous. |
| **Algae Omega softgel** | ✅ **Correct as it stands.** 5 kcal and 0.5 g fat genuinely is one softgel, so per-serving is the right basis. |
| **Sesame Oil (at-table drizzle)** | ✅ **Correct.** Zero by design — the at-table `—` convention, nothing to scale. |
| **Ground Cumin** | ⚠⚠ **RENAMED "DO NOT USE".** No consistent factor exists: energy is ×6.9 against real ground cumin but **fibre is ×12.4**. The entry is internally inconsistent, so no divisor can repair it. |
| **Garlic Powder** | ⚠⚠ **RENAMED "DO NOT USE".** Macros sit at about ×5.5 but **fat is declared 0** where real garlic powder has 0.73 g. |
| **Sesame Seeds (garnish)** | ⚠ **RENAMED.** 5200 kcal is ×9.1 against real sesame and matches no basis. |
| **Spring Onion** | ⚠ **RENAMED.** 480 kcal at `baseAmount: 5` is ×15 against real spring onion. |

⚠⚠ **The four were renamed, NOT re-valued. Picking a divisor to make them look right would be fabricating data** — the whole reason they are untrustworthy is that their numbers correspond to nothing.

### ⚠⚠⚠ The provenance pattern — the real lesson

**Every one of the seven `foodnoms:openai:*` entries in the map was defective, and they are exactly the set of defects found today.** No USDA-sourced or label-sourced entry had this problem.

- **Five** (Cumin Seeds, Dried Coriander, Black Sesame Seeds, Shiitake Mushroom Powder, Goji Berries) carried **correct per-100 g composition with a wrong `baseAmount`** — the values match real foods closely once read per 100 g.
- **Two** (Ground Cumin, Garlic Powder) had **both wrong**, with no self-consistent reading.

✅ **So model-generated entries got the chemistry roughly right and the metadata wrong** — which is the harder failure to notice, because the numbers look sane in isolation and only the scaling betrays them.

⚠⚠ **This contradicts the project's own forward-protocol decision that "nutrition ground truth = the USDA → FoodNoms pipeline."** These seven predate that rule or slipped past it. **Treat any `foodnoms:openai:` key as unverified until its `baseAmount` and composition have both been checked against USDA.** There are no others left unexamined as of 2026-12-07, but the key prefix is the thing to grep for.

### ⚠ Still unresolved — do NOT assume these are wrong

| Entry | baseAmount | Why it was left alone |
|:--|--:|:--|
| Creamy Oat Organic | 250 ml | **146 kcal is correct for 250 ml**, so this entry is genuinely per-baseAmount and the tool reads it right |
| Kombu (removed before cooking) | 20 g | 15 kcal looks like a deliberate **leached** figure for 20 g, not a per-100 value |
| Tsuyu Concentrate (Clearspring) | 45 ml | 99 kcal/100 ml is plausible for a concentrate, so neither reading is impossible |
| Water (for the dashi brew) | 1800 ml | Zero either way |
| Ground Cumin · Garlic Powder · Nori Flakes · Sesame Seeds · Sesame Oil · Spring Onion · Algae Omega | `serving` | **The unit is `serving`, not grams, and how the tool scales grams against it is unverified.** `Ground Cumin` holds 2600 kcal and `Sesame Seeds` 5200 — if those scale per gram the error would be enormous. **Check before using any of them in a recipe.** |

✅ **Standing rule from this: when a map entry gives a figure that surprises you, check `baseAmount` before you check the food.** And prefer a direct `fdcId` over a map `ref` for anything used in small quantities, since USDA records are always per 100 g.
