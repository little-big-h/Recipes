# `tools/js` — local USDA lookup & recipe nutrition

Local Node replacement for the two Wolfram jobs that were failing:

| Job | Was | Now |
|---|---|---|
| **A** — fetch USDA FoodData Central records, map to FoodNoms nutrient keys | `tools/fdc-lookup.wl`, run inside a Wolfram Cloud APIFunction | `lib/fdc.js` + `lib/nutrients.js`, local |
| **B** — scale per-100 g blocks by quantity, sum whole-recipe totals, **assemble the `.foodnoms` file** | `buildFoodNomsRecipe` in `tools/foodnoms-cloud.wl`, server-side | `lib/recipe.js` + `lib/foodnoms-file.js`, local |
| **C** — serve a clickable URL | Wolfram Cloud | **unchanged — still Wolfram Cloud** |

Job C is now hosting *only*: serving a URL is the one thing a local script cannot
do, and 52 recipe files embed those links. Producing the file is job B and
happens here. See *Why the endpoints were failing* below.

Zero dependencies. Node ≥ 20 (needs global `fetch`).

## Usage

```bash
cd tools/js

node cli.js search "butternut squash raw"   # rank FDC candidates — judge, then pin the fdcId
node cli.js food 169295                     # per-100 g FoodNoms block for one record
node cli.js compute examples/butternut-soup.json
node cli.js build   examples/butternut-soup.json   # writes the .foodnoms file
node cli.js url     examples/butternut-soup.json
node cli.js cache-clear                     # drop cached USDA records
node cli.js timeline "<RenderTimeline-url>" # legacy Wolfram timeline URL -> Mermaid gantt
npm test                                    # 106 tests, fully offline
```

### `timeline` — the retired Wolfram timeline converter

Recipe timelines are Mermaid gantt blocks held in the recipe files
(`docs/RECIPE_FORMAT.md` → Timeline). `lib/timeline.js` decodes an old
`RenderTimeline` URL into one, and is kept for any such URL that turns up in
history. Two silent Mermaid traps are handled there and documented in the module
header: **a colon in a task label truncates it** (`Label :metadata` splits on the
first colon, no error), and **an invalid duration token yields a zero-duration
bar**. Non-ASCII is safe, unlike the Wolfram endpoint.

Every bar carries a tag (`:active` hands-on, `:done` hands-off, where `:done` is
just Mermaid's muted class). The converter can only derive it for an unattended
appliance — Oven, Grill, Air fryer, Microwave, Steamer — which is right for all
79 such bars in the hand-tagged charts. **Off those tracks the legacy URL does
not record whether the cook is occupied**, so every bar defaults to `:active`
and the converter prints one `warning:` line naming them. Expect to retag some:
a Ninja pressure cook, an Instant Pot simmer and a wok simmer are all `:done`,
and 98 of the 455 bars checked differ from the author's tag — always in that
direction.

Milestones follow the convention in `CLAUDE.md`: each one goes **inside the
section whose step it completes**, ordered by time among that track's bars, and
there is no `Milestones` section. The converter reads that as *the track with a
step ending at the milestone's own time*, and drops a marker labelled exactly
`Ready`. Two cases have no answer in the data — several tracks ending at that
time, and no track ending there (the recipe's steps were edited after the marker
was placed) — so both fall back to the step that finishes last before the
milestone and print a `warning:` line on stderr naming the milestone. **Check
every milestone the converter warns about**; against the 58 hand-written charts
it placed 109 of 114 in the same section as the author, and warned on all 5 it
did not.

## Generating the file, and checking it

`cli.js build` writes a real `.foodnoms` locally. The container is not
compressed — LZFSE compression is unavailable in Wolfram, but the LZFSE
container permits an uncompressed block, `'bvx-'` + uint32-LE length + raw JSON +
`'bvx$'`, and that variant is verified to import into FoodNoms
(Holger, 2026-06-12). So the file is plain JSON in a 12-byte wrapper.

```
wrote Butternut and Red Lentil Soup.foodnoms (7264 bytes)
```

`build` makes no request to Wolfram at all, and prints no verdict. **The only
thing to read in its output is the `⚠` lines it prints itself** — reordered
entries, missing nutrients.

### What checks the output

⚠⚠ **Nothing independent does.** Until 2026-12-11, `build` diffed every file it
wrote against the deployed Wolfram APIFunction — a genuinely separate
implementation of the same format — and the two had to agree. That cross-check
was removed on Holger's instruction, together with `lib/verify.js` and the live
differential suite. **This code is now the only implementation of the format, so
a bug in it produces a confidently wrong file with no signal at all.** Never
report a file as "cross-checked".

Two local checks remain:

```bash
npm test                              # 93 offline cases, against fixtures
node cli.js read "<file.foodnoms>"    # decode it back: recipe JSON + whole-recipe totals
```

`read` is the one to run on real output, and it is not optional when the numbers
will be quoted. It catches the mistakes that actually happen: a wrong `fdcId`
that resolved to a plausible but incorrect food, an entry count that does not
match the ingredient list, totals that disagree with what `compute` printed.

What it cannot catch is a format bug — it decodes using the same code that wrote
the file, so any fault shared by the writer and the reader is invisible to it.
The fixtures in `test/fixtures/` are real USDA records, so the arithmetic is
pinned; the container layout is not pinned against anything but itself.

`search` never auto-picks. Picking the top hit unseen is how "Squash, winter,
butternut, raw" quietly becomes a butternut squash *soup* record — so the
candidates are printed for a human, and the chosen `fdcId` gets pinned in the
recipe JSON.

## Recipe input

```json
{
  "name": "Butternut & Red Lentil Soup [04-09-26] ✴️",
  "servings": 4,
  "ingredients": [
    { "fdcId": 169295, "grams": 900, "note": "butternut squash, peeled & cubed" },
    { "ref": "Oil (Avocado)", "grams": 20, "uncertainty": 0 }
  ],
  "foodnoms": { "collectionType": 3 }
}
```

- `fdcId` pins a USDA record; `ref` looks up `tools/ingredient-map.json` by
  `foodID` or exact name. Curated map wins where it has an entry — that is what
  it is for.
- `nutrients` gives a one-off literal per-100 g block, for a food that is
  neither a USDA generic nor a reusable product — a whole restaurant dish
  logged from a weighed portion. This is the meal-log case
  (`docs/MEAL_LOGGING.md`: one dish = one entry, a single whole-dish estimate,
  never decomposed and never added to the curated map):
  ```json
  { "name": "Mixed Plate: fusilli+pesto, tofu, inari, nigiri", "grams": 467.5,
    "uncertainty": 10,
    "nutrients": { "calories": 135, "protein": 6.3, "carbs": 14.6, "fat": 6.3, "fiber": 2.2 } }
  ```
- `grams` is the quantity in the block's base unit. Metric only.
- `uncertainty` is the per-entry tier (0 / 10 / 30) from `docs/MEAL_LOGGING.md`.
- `foodnoms` passes options to the URL builder (`collectionType`, `emit`,
  `uncertainty`, `totalServingSize`, `includeUrls`).

Totals are **whole-recipe** (CLAUDE.md). Per-serving is derived only when
`servings` is given, and always printed alongside the total, never instead of it.

## Patches (the 3-tier weightless patch, FOODNOMS_FORMAT §11)

A USDA record is sometimes right about a food but missing a nutrient, or wrong
about one. Editing the numbers in place would destroy the provenance — the entry
would claim to be USDA record N while not matching it. So add a `patch`:

```json
{
  "fdcId": 169242,
  "grams": 30,
  "patch": { "vitaminD": 17.6 },
  "patchNote": "Sun-drying gills-up converts ergosterol to D2; the raw USDA record predates that step."
}
```

`build` then writes three linked objects — the recipe plus two companion files:

| | what it holds |
|---|---|
| the recipe entry | `(per100 + delta)/100` as **per-gram** nutrients (`baseAmount: 1`) |
| `<food> Patch` | the delta **alone**, as a reusable 1-serving food |
| `🩹 <food> #Patched` | 100 g of the **untouched** USDA food + one serving of the patch |

So the arithmetic stays visible and auditable, and the USDA half is still exactly
what USDA published. Companion ids are a stable hash of the food name, so a
companion emitted in a later call still links to the recipe referencing it.
`patchNote` defaults to a line naming the record and every adjustment.

Two consequences worth knowing:

- **A patched ingredient goes back through the endpoint's `fdcIds` column** in
  the generated URL. `patchFor[]` keys the patch columns off an `fdcId` and the
  `custom*` path has no equivalent, so that one ingredient reintroduces a
  server-side FDC call. A `custom*` URL would silently hand back an *unpatched*
  file, which is worse. Unpatched ingredients still travel inline.
- **Ingredient order is regrouped** (patched first) when any patch is present,
  because the endpoint builds the `fdcIds` column before the `custom*` one — if
  the two sides disagreed, every `collectionSortIndex` in the file downloaded
  from the link would be off by one against the local file. `build` warns when
  it reorders.

A patch on a non-USDA ingredient is refused: there is no provenance to preserve.

Try it: `node cli.js build examples/patched-shiitake-broth.json`

## Why the endpoints were failing

`BuildFoodNomsRecipe` has always had two input paths:

- `fdcIds` + `grams` — **the endpoint calls `api.nal.usda.gov` itself**, once per
  ingredient, while the caller waits.
- `custom*` — nutrients supplied verbatim in the query string.
  `passthroughFoodEntry` does **zero network I/O**.

Everything brittle lived in the first path. The free FDC key allows ~1000
requests/day per IP, every ingredient costs one, and a per-ingredient failure
probability `p` compounds as `(1-p)^n` across `n` ingredients — which presents as
"large recipes are broken" while single lookups mostly work. On a bad day that
surfaced as a 503, or as the opaque
`400 {"Success":false,"Failure":"Failed to encode HTTPResponse"}` dissected at
length in `tools/fdc-lookup.wl`.

So: resolve and compute locally, emit the `custom*` form. The endpoint keeps the
one job it is genuinely good at and a local script cannot do — serving a stable
URL that mints the file on click — and stops doing the job that made it fail.

Being local buys two more things Wolfram Cloud could not:

- **A cache that survives.** Records are cached to `tools/js/.cache/fdc/`
  (git-ignored). Wolfram's memo was per-invocation, so it was thrown away
  between HTTP requests; on disk, a record fetched once is free forever.
  Measured on the 9-ingredient example: **1.83 s cold → 0.06 s cached.**
- **Retries that actually retry.** While building this, two raw `curl` calls to
  FDC died with `Connection reset by peer` and the same lookups through
  `lib/fdc.js` succeeded on retry.

## Endpoint v8 — drafted, pending deploy

Two limits of the `custom*` path need one endpoint change between them. Both are
drafted in `tools/foodnoms-cloud.wl` (`$fnVersion = 8`) and **not yet deployed**.

1. **Provenance.** `passthroughFoodEntry` always *read* `source` /
   `secondarySource` off an ingredient, but no query parameter *set* them — so a
   caller that knew the exact `fdcId` still produced entries indistinguishable
   from hand-typed ones. v8 adds `customSources` / `customSecondarySources`.

2. **URL length.** `customNutrientNames` was **53% of the URL** (3260 of 5776
   chars on the 9-ingredient example) — the same ~35 keys repeated per
   ingredient, holding only **3 distinct key sets across 9 foods**. v8 adds
   `nutrientNameSets` (each distinct set once) + `customNutrientSetIds` (a
   1-based index per food).

Measured on `examples/butternut-soup.json`:

| | v7 | v8 |
|---|---|---|
| URL length | 5776 | **3874** (−33%) |
| `source: "usda"` on entries | ✗ | ✓ |

That moves the ceiling from roughly 12 to 18 ingredients before an 8 KB server
limit bites.

Both parameters default to `{}`, so existing callers and all 52 recipe URLs in
the repo are unaffected. Note the saving only pays at a realistic key count: with
two nutrients per food, interning saves a few chars while the provenance columns
add ~190. There is a test pinning both behaviours.

### Deploying it

```bash
# 1. current live version (expect 7 before, 8 after)
curl -sS 'https://www.wolframcloud.com/obj/pirk0/BuildFoodNomsRecipe?emit=version' \
     -H 'Accept: application/json'

# 2. redeploy — evaluate the CloudDeploy lines at the end of tools/foodnoms-cloud.wl
#    in an authenticated Wolfram Cloud session, as pirk0

# 3. re-probe, then raise the client default
```

Until step 3, `buildFoodNomsUrl` emits the v7 form. Opt in per call with
`{"foodnoms": {"endpointVersion": 8}}` in the recipe JSON; raise the default in
`lib/foodnoms-url.js` once the probe returns 8.

## Live v6 constraints on multi-ingredient URLs (measured 2026-10-11)

> **These still matter, but for a different reason since 2026-12-11.** They used
> to decide whether the cross-check could run. The cross-check is gone, so they
> now decide **whether the download link works when Holger clicks it** — a URL
> that violates any of them returns an endpoint error instead of a file. The
> `.foodnoms` file itself is written locally and is unaffected either way.
>
> Nothing checks the link automatically any more. To test one:
> `curl -sG -H 'Accept: application/json' "$(node cli.js url recipe.json)"` and
> confirm HTTP 200.

The deployed object reports **v6**, so `buildFoodNomsUrl` takes the `else` branch
and emits a ragged `customNutrientNames` instead of the v8 `nutrientNameSets`
interning. The v6 interpreter imposes three constraints the v8 draft does not.
All three were measured against the live endpoint, not inferred.

**1. Every later row must be a SUBSET of the first ingredient's nutrient names.**
⚠ This was first recorded here as "narrower than the first", which is wrong and
misleading. A **23-field** row failed against a **36-field** first row on 2026-10-15,
because the Foundation bell pepper carried `biotin` and the onion did not. Width is not
the test, membership is. A later row naming anything absent from row 0 fails with
`"Enter data in the required shape."` and HTTP 400. Measured:

| First row | Later row | Result |
|:--|:--|:--|
| 2 nutrients | 2 nutrients | 200 |
| 2 nutrients | 1 nutrient | 200, and the narrow entry decodes correctly |
| 1 nutrient | 2 nutrients | **400** |

⚠⚠ **The subset rule is necessary but NOT sufficient — measured 2026-10-23.** A recipe
whose every row is a strict subset of row 0 can still be rejected with the same
`customNutrientNames` / `customNutrientValues` 400. Bisected, row 0 being a 36-field
Japanese sweet potato:

| Later row | Fields | Result |
|:--|--:|:--|
| Broccoli | 33 of 36 | **200** |
| Soba (J-Basket) | 14 of 36 | **400** |
| Haidilao hot pot seasoning | 6 of 36 | **400** |

Swapping the row order does not help, and neither does shortening: a **2675-character**
URL with a narrow row failed while a **1565-character** one with only wide rows passed,
so length was not the cause in any of these. **What distinguishes the failures is how
narrow the row is, not whether it is a subset** — the exact threshold is not established.

✅ **The workaround that does work: give every row the identical full name set, padding
with explicit zeros.** The 23-10 hotpot meal went through clean this way with 5 rows of
31 fields each. ⚠ This is only available when the rows are written as inline `nutrients`
blocks. A recipe assembled from `ref`/`fdcId` ingredients emits each ingredient's own
name set, so a recipe mixing a label entry with a USDA one often cannot produce a
working link at all. That is a limitation of the live v6 object, not of the file, which
is written locally and stands either way.

⚠ Sorting widest-first usually works, because the widest row is usually a superset, and
entry order in a collection is cosmetic so reordering costs nothing. **But it is not
sufficient. Test membership, not length** — split each row on `,` and check every later
row against the first as a set. ⚠ **When no ingredient's name set contains all the
others, the recipe cannot be expressed on v6 at all** and no reordering helps.

**2. A sparse optional column must have no empty cell that the parser can swallow.**
⚠ **Do not try to dodge this by inlining the branded ingredient.** Dropping the `ref`
removes `customBrands`, but an inline food has no `foodID`, so `customFoodIds` becomes
the sparse column instead and the same error returns under a different field name.
Tried on the 2026-10-15 chili. It is a closed loop.
`customNotes`, `customBrands` and `customBarcodes` are rejected with
`"<column> must be empty or the same length as the custom* arrays"` when some but
not all ingredients fill them. Give **every** ingredient a note, or none. Brands
and barcodes cannot be filled that way without inventing them, so **a recipe whose
ingredients have mixed brand coverage cannot produce a working v6 link at all** —
Anja's stir-fry sauce is the standing example.

**3. There is a real URL ceiling, but it is much higher than these failures.**
Bisected at **3191 characters OK, 3197 failing**, and it returns **414**, not 400.
⚠ **Do not read a 400 as "too long".** The 18-ingredient stir-fry at ~7000 chars
is the only genuine 414 seen so far.

**Read the status code, not just "it failed".** A **400** means the endpoint was
reached, understood the request and refused it — one of the faults above, each
fixable in seconds. A **414** means genuinely too long. A **5xx or a transport
failure** means the endpoint is down and the link is fine. Conflating refusal
with outage was a real defect in the old `build` cross-check, and it cost three
manual `curl` checks on 2026-11-03/04 before it was found.

Since 2026-12-11 `build` makes no endpoint request, so nothing classifies this
for you. Check a link by hand when you want to know it works:

```bash
curl -sG -o /dev/null -w '%{http_code}\n' -H 'Accept: application/json' \
  "$(node cli.js url recipe.json)"
```

A 400 body names the offending column. When the failing fields are
`customNutrient*`, it is the sparse-column rule above: pad every inline
`nutrients` block to the union of the names, with explicit zeros. That fix is
not available for `ref`/`fdcId` rows.

Deploying v8 removes constraints 1 and 2 — the set-interning sends each distinct
nutrient list once and references it by id, so raggedness stops being expressible.

**4. Round inline per-100 g values to 6 significant figures, or the generated
`foodID` forks.** For an inline-`nutrients` food, `foodIDfor` hashes
`name | brand | calories`. Wolfram stringifies numbers at **6 significant figures**
by default, so a calories value needing more digits produces a different seed on
each side — and the file downloaded from the link then carries different
`foodID`s from the file `build` wrote locally, while the nutrition agrees.
Measured on the 2026-10-11 plate: three entries matched at 50.3505, 31.4286 and
39.5652 kcal; two forked at **177.8408** and **109.2863**, which are 7 significant
figures. Rounding every value with `Number(x).toPrecision(6)` made both sides agree.

⚠ The consequence is identity, not nutrition: FoodNoms keys foods by `foodID`, so
two ids for the same food means importing the link and importing the local file
produce **two separate food entries** rather than one. ⚠ It only bites **inline**
foods: a map entry or a USDA record carries its own id and never reaches the hash.

## Known gaps

**⚠ Nothing here has been validated against the live endpoint.** Wolfram Cloud
returned `503 Scheduled Upgrade` throughout this work, so the generated URL has
never been fetched and the v8 patch has never been executed — there is no
Wolfram kernel in this environment either, so it is verified only by review and
a delimiter-balance check. Jobs A and B are tested and verified against live FDC;
the handoff to Job C is **unverified**.

When the cloud is back:

```bash
node cli.js url examples/butternut-soup.json | xargs -0 curl -sS -H 'Accept: application/json' | head -c 2000
```

Check HTTP 200 and that `totals` match `node cli.js compute` — the same
verification `docs/RECIPE_FORMAT.md` already requires for a Nutrition block. Do
this on v7 *before* deploying v8, so a failure has only one possible cause.

## Fidelity notes

Two mapping traps from `fdc-lookup.wl` are reproduced deliberately, with tests,
because both yield plausible-looking wrong numbers rather than errors:

- **Energy.** Foundation foods often carry no plain `Energy` row, only the
  Atwater variants — fixture `2685570` has Atwater General `48.1323` and Atwater
  Specific `41.7165`, a 15% spread, so the preference order matters. The
  `unitName === "KCAL"` filter excludes the parallel kJ row.
- **Vitamin D.** A prefix match on `"Vitamin D (D2 + D3)"` also matches
  `"Vitamin D (D2 + D3), International Units"`, and the IU row is listed *first*.
  Fixture `171287` (egg) has IU `82` before µg `2` — the old bug emitted "82 µg",
  41x high. Exact-match the µg row; fall back to IU/40 only when it is absent.

A nutrient absent from a record is **omitted, never zeroed** — a missing row
means "not measured", and zeroing it silently understates a recipe total.
`compute` therefore reports per-nutrient coverage and flags totals that are
really floors (e.g. *manganese: from 4 of 9 ingredients*).

Fixtures under `test/fixtures/` are real recorded USDA records, so the suite runs
offline. A suite that hit the live API would burn the same daily quota the cache
exists to protect, and would go red whenever USDA did.

## API key

Uses the project's free FDC key (the same one committed in `tools/fdc-lookup.wl`).
Override with `FDC_API_KEY=... ` to spend a different key's quota.

### ⚠ Known bug: `patch` + `emit: "fooddef"` scales every nutrient by 1/100

Found 2026-11-06 building a standalone purple sweet potato record.

```json
{ "fdcId": 168482, "grams": 100, "patch": { "vitaminA": -709 },
  "foodnoms": { "emit": "fooddef" } }
```

writes a `contentType 3` block that declares `baseAmount: 100 gram` but carries
**per-gram values** — 0.86 kcal where it should be 86, 0.2012 g carbohydrate
where it should be 20.12. Every nutrient is out by 100×, and nothing in the
build output says so. ⚠ Note that the old endpoint cross-check did **not** catch
this either: the Wolfram side made the identical mistake, so the diff came back
**✓ equivalent** on a wrong file. It is a worked example of the limit of any
check — two implementations that share a bug agree with each other.

**The recipe path is not affected.** `Purple Sweet Potato & Soybean Soup
[30-10-26].foodnoms` was checked and carries the patched entry correctly, at
836 g with `vitaminA: 0`. The fault is specific to the combination of a patch
with the standalone `fooddef` emit.

⚠ **A second problem with the same combination, independent of the arithmetic:**
the emitted food is named after the *base* record — `🩹 Sweet potato, raw,
unprepared (Includes foods for USDA's Food Distribution Program) #Patched`.
That is the wrong name on a device for a food whose entire purpose is to be
distinguishable from the unpatched one.

**Workaround, and what was done here:** add a named entry to
`tools/ingredient-map.json` with the corrected values and a `source` /
`secondary` pair recording the base record and the adjustment — e.g.
`usda+correction` / `usda-168482-vitaminA-zeroed` — then emit the `fooddef`
from a `ref`. Provenance is preserved in the documented way and the food
carries a name a human can recognise.

**Not yet fixed.** The 1/100 scaling is the serious half: it ships a wrong file
and nothing in the toolchain objects.

### ⚠ `cleanFilename` strips the date stamp, so same-dish rebuilds silently overwrite

Found 2026-11-06. `Tofu (Anja) [06-11-26] ✴️` and `Tofu (Anja) [04-11-26] ✴️`
both write to **`Tofu (Anja).foodnoms`**. The second build overwrote the first
with no warning, and the loss would have gone unnoticed had `git status` not
been checked. Older files in `examples/` — `Chilli (Anja) [31-10-26].foodnoms`,
`Broccoli with Oil [30-10-26].foodnoms` — keep their stamps, so the behaviour
has changed at some point.

**Until it is fixed, pass `-o` explicitly whenever a dish recurs:**

```bash
node cli.js build spec.json -o "Tofu (Anja) [06-11-26].foodnoms"
```

⚠ The same applies to any dish cooked more than once — broccoli and the Anja
dishes are the obvious repeat offenders. **Check `git status` after a build**:
an overwrite shows as a modified file where a new one was expected.
