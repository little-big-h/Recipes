# Project Context

Everything a Claude Code instance needs to know about the household, the cook, the family, and the working conventions for this recipe project.

---

## The cook: Holger Pirk

- 43 years old. **Moved to Singapore in August 2026** (from Teddington, West London — the old UK context is retired at `docs/archive/PANTRY-UK-TEDDINGTON.md`). Currently living out of Kent Vale (NUS housing) while restocking the kitchen from zero — see the active constraint in `CLAUDE.md` and `docs/PANTRY.md`.
- Vegetarian (ovo-lacto), home cook for a family of five
- Competitive marathon runner targeting a Boston qualification (sub-2:55)
- Diagnosed with mild RED-S (Relative Energy Deficiency in Sport). ⚠ **No longer working with a dietitian as of 2026-10-04** (previously Jenaed at Nutrition and Co). Her recorded observations below still stand as observations and should not be deleted, but there is **no clinician to defer to** — so nutrition questions land here, and the honest answer to a clinical one is now "this needs bloodwork", not "ask your dietitian".
- Tracks all nutrition in **FoodNoms**
- Does not eat after 8pm (note: dietitian Jenaed has recommended a ~21:30 pre-bed carb top-up for recovery; Holger has not adopted this. Late-evening fuelling recipe ideas should respect the 8pm cutoff unless he explicitly re-opens the question)
- Working targets: ~120g protein/day (usually exceeds at ~177g), ~3300 kcal/day intake
- Most calories from carbs and protein; limited fat use
- Health-flagged status: Vitamin D deficiency under correction (50,000 IU/week course), suppressed Free T3 from RED-S, mildly low Hb (dilutional)
- **Supplementing EPA/DHA from 2026-10-07 — Nordic Naturals Algae Omega**, 60 softgels, *Schizochytrium* in triglyceride form. **Per 2 softgels: 390 mg DHA + 195 mg EPA = 585 mg**, 715 mg total omega-3, 10 kcal, 1 g fat. **Started at one softgel a day (~292 mg)**, which clears the 250 mg adequate intake, rather than the label's two — dose up only if an index test calls for it.
  - **Why a supplement at all.** A vegetarian diet has **no route to EPA/DHA** — ALA from flax, chia or walnuts converts at ~5–8% to EPA and under 1% to DHA, and worse in men. The food route was investigated and abandoned: the only DHA-rich eggs sold here (Chew's Omega 3) come from the **Designer Eggs** line, which makes no cage-free claim, while Chew's cage-free flock supplies a different carton. Algae is where the molecule originates anyway — fish and hens are both intermediaries.
  - ⚠ **Take it with a fat-containing meal, which is not automatic here.** Absorption is materially better with fat and most of these meals are very low fat. **The shakshuka is the best-absorbing meal available** — eggs and oil in the same dish.
  - ⚠ **Keep it refrigerated in this climate.** The label says cool and dry; Singapore ambient is neither. The formulation is well protected — natural mixed tocopherols, rosemary extract and ascorbyl palmitate, three antioxidants, plus third-party purity testing — which is why this brand was chosen over cheaper algae oils, since rancidity is the invisible failure mode in this category.
  - ⚠ **No baseline was taken.** An **omega-3 index** (red-cell EPA+DHA as a percentage, finger-prick, by post) is the only way to tell whether one softgel is enough or four are needed; vegetarians typically sit at 3–4% against a commonly quoted 8% target. Without a dietitian this is the only feedback loop available.
- **2026-09 dietitian concern: protein may be crowding out carbs.** Holger routinely hits his protein target early in the day (e.g. 157g by mid-afternoon) while still short of his carb target, then has to choose between blowing the calorie budget or the protein budget to close the carb gap. When recommending a meal/menu item late in the day, weigh a carb-forward, protein-light option more favourably than reflexively defaulting to "more protein" — satiety is a secondary concern next to the calorie budget for him at this stage (post RED-S recovery, staying lean).

### Relevance to recipe design

- High-protein, high-carb meals support athletic recovery
- Calcium matters (bone health under RED-S)
- **Salt is a positive for Holger, not a constraint.** As a high-mileage runner he sweats heavily and needs the sodium for electrolyte replacement. Do **not** minimise or flag salt in his solo dishes (breakfasts, his own portions) — report it as a neutral number.
  - ⚠⚠⚠ **Stronger than that: Holger does not track salt, and does not want it raised.** (2026-11-04.) The "not a defect" framing below was followed to the letter and missed the point — a day of salt-per-100 g remarks, band-compliance notes and "the salt figure is still missing" flags, none of them criticism, all of them unwanted. **Record the number where the format has a row for it and otherwise do not mention salt**, unless he asks or unless a dose genuinely drives a quantity decision.
  - ⚠⚠ **This covers packaged products, not just dishes cooked here.** The scoping to "his solo dishes" has been read too narrowly more than once: a snack bar, paste or seasoning with a high salt figure got a ⚠ on its pantry entry as though it were a label defect. It is not. **A high-salt packaged item is a point in its favour for him.** Record the number, compare it to other products if that is useful, and attach no warning. (Flagged by Holger 2026-11-02, after the Tasti bar entry did exactly this.)
- Salt *is* tracked for **family meals**, but for **palatability** (kids/shared portions), not health — typical family range ~10–15g. Even there it's a taste lever, not a number to drive down.
- Whole-food approach; avoids refined carbohydrates
- Doesn't optimize every meal for protein — varied appealing meals are the goal

---

## The family

| Name | Age | Diet | Notes |
|:-----|:---:|:-----|:------|
| Holger | 43 | Ovo-lacto vegetarian | The cook; recipe developer |
| Anja | adult | Vegetarian | Partner. Adventurous palate, historically highest scorer. Variance signal — when she drops, something specific is off |
| Lara | (oldest) | Vegetarian | Most selective eater. Many established food preferences (see below) |
| Julina | 13 | Eats meat | Most open-minded eater in the family |
| Jannes | 8 | Eats meat | Heat-sensitive. Dislikes cauliflower. Prefers milder, less-fermented profiles |

All family dinners are cooked vegetarian (since three of five are vegetarian and the meat eaters happily eat vegetarian).

### Lara's dietary preferences (well-established through iteration)

Lara dislikes:
- **Sourness / acid-forward dishes** — keep lime/lemon/vinegar/pickled items off the main pot; offer at the table for adults
  - ⚠⚠ **Open question, and it changes which aromatics are available: is the objection the ACID, or the PERCEPT of sourness?** The two give opposite answers for citrus *leaf*. **A makrut lime leaf contains no acid at all** — it is the leaf, not the fruit, so there is no citric acid and no pH change; its aroma is about 65–80% **(−)-citronellal**, an aldehyde, with citronellol and linalool behind it. If the dislike is acid, **makrut is free for her on any night.** But **citrus aroma raises perceived sourness at constant pH** through odour-taste integration, so a makrut-scented dish can read as sourer than it is with nothing acidic in it — and then it trips the same preference. **Untested.** See `RATINGS.md` remark 88 for the test, which is cheap and has not been run.
  - ⚠ **Do not conflate this with Jannes.** His flag (remark 61) is **aromatic assertiveness**, not sourness — the lemongrass-makrut-coriander register against a mild one. Two different people, two different mechanisms, and a dish can clear one and fail the other.
- **Cooked peppers** (raw is fine)
- **Smoked paprika** (suspected — ablation experiment pending)
- **Warm aromatics** — possibly cinnamon, cardamom, galangal. Not firmly established but worth caution
- **Recognizable silken tofu** in the dish (fine when fully blended into a sauce)

Behavioural rather than purely sensory at times — patterns can shift. Treat as guidelines, not absolute rules.

**Implication for ablation experiments:** Lara's preferences may be increasingly *behavioural* rather than purely sensory. Even a clean negative result from a blind ablation (e.g. smoked paprika) does not prove the preference will shift in everyday eating — behavioural patterns can persist independently of taste data. Interpret sensory experiments accordingly.

**Pre-step for any Lara-focused ablation:** before running a blind taste test, ask Lara to *characterise* what she dislikes about the target ingredient — sharp/hot, bitter, sour, funky; upfront or aftertaste. The qualitative answer shapes the experimental protocol (e.g. if she says "bitter aftertaste," include other bitter-finish controls).

### Jannes-specific notes

- Heat-sensitive — build dishes mild, offer chili at the table for adults
- Recently observed: prefers milder, less-fermented profiles. Red miso noticeably underwhelmed him; white miso should be default for family dishes

### Anja-specific notes

- The variance signal: historically high scorer, so a drop indicates a specific identifiable issue worth probing
- Also heat-sensitive

### Julina-specific notes

- Most open-minded — if she drops below her usual range, something fundamental is off (not just a personal preference miss)

---

## Equipment

- ⚠ **The air fryer did not move to Singapore** (Holger, 2026-10-06). The **Ninja ML750** was the UK workhorse and is a combined pressure cooker / air fryer, so losing the air fryer means losing the Ninja. **Do not specify an air-fried step in any recipe written for this kitchen** — wok-charring is the substitute, and the first Singapore cook (tom yum broccoli, 2026-08-10) already records "no air fryer" and the texture gap it left.
- **The pressure cooker here is an Instant Pot — model `DPPC604`, the Duo Plus 6-quart (5.7 L) V4, 9-in-1** (recorded 2026-11-04). Its inner pot tare (867 g) is in `TECHNIQUES.md` and every 2026-09/10 cook references it. **It has a Sous Vide program** — see `TECHNIQUES.md` → Sous Vide for the spec and the one use it is genuinely good for. ⚠ **The Ninja-specific rules in `TECHNIQUES.md` have not been re-validated against it** — release strategy, pressure levels, the heat-up-time table and the overnight-hold arithmetic were all written for the Ninja. Natural release remains correct practice on any pressure cooker, but the numbers should not be quoted as this kitchen's until someone checks.
- **Big wok** (carbon steel) for sauté, simmer, finishing
- **Large pans and pots** for general cooking
- **Two bamboo steamers** for steaming separate components
- **Microwave** (**700 W**; used as a fast cook-through / jumpstart station — e.g. onion softening, hasselback jacket potatoes). ⚠⚠ **Unresolved:** the microwave pre-cooking table in `TECHNIQUES.md` is computed for a **900 W output** oven. Either one of the two figures is wrong, or that table belongs to the UK machine and did not move with the kitchen. **Read the plate and settle it** — the table's phase-1 figures all depend on it. Raised 2026-11-05, not settled.
- **Standalone blender** for soups and sauces
- **Oil sprayer / mister** — Holger's standard way to apply oil; ideal for getting a thin, even coat into awkward spots (e.g. down into hasselback cuts) with minimal oil

No other significant kitchen equipment used in recipes.

---

## Working conventions

### Units and measurements

- **Metric throughout** — grams, millilitres, °C
- **Ingredient quantities by weight** when possible (more accurate than volume)
- Volume only for liquids and small quantities (tsp/tbsp for spices, etc.)
- Recipe nutrition totals are for **the whole recipe** — never per serving or per 100g

### Currency

- GBP (£)

### Computation

- **Never Python** — explicit user preference, no exceptions
- **Nutrition and `.foodnoms`: `tools/js`** (local Node) — USDA lookup, recipe
  totals, file assembly. See `RECIPE_NUTRITION_GENERATOR.md`
- **Everything else numerical: Wolfram** — code blocks in conversation; charts
  and diagrams per CLAUDE.md. **Not timelines**: those are Mermaid gantt charts
  in the recipe file (`RECIPE_FORMAT.md` → Timeline)

### Communication style with the user

- Direct, concise — no preamble or excessive caveats
- State assumptions explicitly
- Push back when reasoning has gaps; the user values being challenged
- Specific over vague
- 🐙 ("the okaytopus") signals user approval
- Week begins on Monday

---

## Eating out — Singapore (2026-09, recurring venues)

Since the move, a large share of Holger's logged food is restaurant/hawker meals, not home cooking — see `docs/MEAL_LOGGING.md` for the weigh-by-difference logging process and `.claude/skills/foodnoms-nutrition/SKILL.md` for the automation that turns a logged meal into a `.foodnoms` file. Venues visited more than once so far:

- **"The Spread"** (NUS campus) — a build-your-own poke bowl counter. Structure: 2 bases (e.g. romaine lettuce + soba noodles), 1 primary protein (e.g. firm tofu/tau kwa, ~100g), 1 secondary protein (e.g. edamame), up to 4 "complements" (roasted broccoli, shiitake, beetroot, capsicum, bell pepper, cucumber, spinach...), 1 topping (usually shredded nori), 1 dressing (ponzu shoyu is the house dressing; sriracha addable). Silken tofu has sometimes been substituted for firm without notice — check which was actually served. A recurring lunch spot.
- **"Poke Theory"** — another build-your-own poke bowl vendor, similar structure (salad/soba base, a protein like tempeh or sesame tofu, toppings, a named house dressing e.g. "umami drizzle").
- **Kent Vale Residents Lounge** — Holger's residence (NUS housing); breakfast is often eaten/logged here (sautéed vegetables, roasted potatoes, salads — communal dining hall style, minimal-oil preparation is typical there).
- **Oishii Bakery** — a Singapore bakery Holger buys pastries from (pandan-flavoured items are a recurring theme: chiffon cake, mini rolls, gula melaka-onde, tapioca-pandan, toast cake). See `docs/MEAL_LOG_PRODUCTS.md` for per-100g estimates already built for specific products, so they don't need re-deriving each time.
- **Mandarin Oriental Singapore** — bought a 2026 "Four Treasures" mooncake set (Mid-Autumn Festival); the "Assorted Nuts with Royal Chilli Sauce" variant is Halal-certified (no ham/lard).
- **Wu Pao Chun** (Holland Village) — Taiwanese artisan bakery, butter-forward; scones bought there (Classic, Cocoa) have no published nutrition panel, so estimates lean toward the richer end of a plausible range given the bakery's reputation.
- **XiaoYanZi Tomato Hot Pot** (小燕子番茄火锅), Clementi Ave 3 — tomato-broth steamboat chain, vegetarian-workable: confirmed the tomato broth itself is fine to order (not a hidden meat stock, per the 2026-09-11 visit) and pick tofu/mushroom/veg items to cook in it. Skip the dipping-sauce sesame/peanut oil to keep the meal lean; deliberately add a carb source (noodles/rice) since hotpot easily ends up protein/veg-heavy and carb-light for Holger. Per-item nutrition (Plate & Shoot weighs each hotpot ingredient separately, not as one dish) in `docs/MEAL_LOG_PRODUCTS.md`.

When advising on a menu (a photo of a menu, a URL, or a described set of options) rather than logging an already-eaten meal: apply the dietary profile above (vegetarian, calorie/protein/carb budget awareness, RED-S-recovery lean-eating goal) the same way as for home-cooked recipes.

---

## Project scope

This project focuses on:

1. **Family dinner recipes** — full-format markdown files with timeline visualization
2. **Single-serving breakfast variants** (shakshuka, sauerkraut hash) — captured in `../design/SHAKSHUKA.md`, not as individual recipe files
3. **Ratings tracking** — relational database in `RATINGS.md` for longitudinal feedback
4. **Pressure-cooking reference data** — `Nussinow_Cooking_Times.md`
5. **Cooking technique documentation** — `TECHNIQUES.md`

Out of scope (mentioned in conversations but not part of this project):

- Holger's running training data and race analysis
- Holger's nutrition logs (FoodNoms exports)
- Children's running plans
- Wolfram Language recipe PDF generation (deprecated in favor of markdown)
