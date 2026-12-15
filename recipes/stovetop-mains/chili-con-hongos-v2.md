# Chili con Hongos v2, low effort [15-12-26] ✴️

*A stripped-back rebuild of [Chili con Hongos](chili-con-hongos.md), which scored **8.68** — the highest full-family average in the project. **The mushrooms leave the pot and become a side**, wok-fried, which is where most of the effort went. **The charred-and-peeled peppers go entirely**, which is where the rest went. What stays is the part that worked: dried shiitake blended into the bean water and eaten, a real bhuna on the tomato paste, beans with bite, and no heat in the pot.*

**⚠ Designed 2026-12-15 from Holger's brief. NOT YET COOKED.** ✅✅ **Hands-on falls from 73 minutes to 62, and the chili itself from 73 to 31.** The three sides cost the other 31. **Every saving comes from the same move: the water phase goes to an unattended appliance and the hot tool only browns.**

---

## Ingredients

| Type | Ingredient | Planned | Est. kcal | Actual used |
|:----:|:-----------|--------:|----------:|:------------|
| 🟤 | 🫘 Kidney beans, dried *(go in dry)* | 400 g | 1348 | |
| 🔵 | 🪵 Dried shiitake, **caps only** *(soaked, blended into the bean water)* | 30 g | 89 | |
| 🟡 | 🧅 Onion *(350 g diced, 150 g whole in the bean pot)* | 500 g | 190 | |
| 🟡 | 🧄 Garlic *(2 cloves whole in the bean pot, the rest crushed)* | 40 g | 57 | |
| 🟣 | 🫒 Olive oil | 15 g | 133 | |
| 🟠 | 🫛 Brown mustard seed *(popped in the oil first)* ✅ | 10 g | 51 | |
| 🟠 | 🌰 Cumin seed *(toasted whole, then ground)* ✅ | 8 g | 30 | |
| 🟠 | 🌶️ Paprika *(bloomed in fat)* ❓ | 25 g | 80 | |
| 🟠 | 🥫 Tomato paste | 60 g | 63 | |
| 🟢 | 🍅 Whole peeled tomatoes, canned *(hand-crushed)* | 800 g | 200 | |
| 🟠 | 🍃 Bay leaf *(ONE, removed before serving)* ❓ | 1 leaf | — | |
| 🟣 | 🍶 White miso *(whisked in off the heat)* ✅ | 40 g | 76 | |
| 🟣 | 🧂 Salt | 4 g | 0 | |
| 🔵 | 💧 Water *(the shiitake soak)* | 1000 g | — | |
| | **Pot total** | **~2.9 kg in** | **~2317** | |

### At the table

| Type | Ingredient | Planned | Est. kcal | Actual used |
|:----:|:-----------|--------:|----------:|:------------|
| 🟢 | 🍄 King oyster mushroom *(microwaved, then wok-fried)* | 500 g | 232 | |
| 🟢 | 🥦 Broccoli *(wok-fried with yellow mustard seed)* | 500 g | 195 | |
| 🟢 | 🍠 Sweet potato, **unpeeled** *(slow-baked whole)* ❓ | 800 g | 1016 | |
| 🟠 | 🌼 Yellow mustard seed *(popped with the broccoli)* ✅ | 5 g | 25 | |
| 🟣 | 🫗 Soy sauce *(on the mushrooms)* | 20 g | 11 | |
| 🟣 | 🫒 Olive oil *(the two wok runs)* | 10 g | 88 | |
| ⚪ | 🍋 Lime *(squeezed per plate)* | — | — | |
| 🟢 | 🌱 Coriander *(garnish)* | — | — | |
| | **Table total** | **~1.8 kg** | **~1567** | |

*Legend: 🟢 Vegetables · 🟡 Aromatics · 🟠 Spices / Pastes · 🔵 Stock · 🟤 Protein · 🟣 Seasoning · ⚪ Acid*

⚠ **Confirm before shopping:** `../../docs/PANTRY.md` has **paprika ❓**, **bay leaves ❓** and no fresh **sweet potato** entry. ✅ Cumin, both mustards and white miso are confirmed.

---

## Timeline

```mermaid
gantt
dateFormat H:mm
axisFormat %H:%M
tickInterval 30minute
section Prep
    Soak shiitake :prep-soak-shiitake, 0:00, 30m
    Scrub sweet potatoes :active, prep-scrub-sweet-potatoes, 0:20, 6m
    Blend shiitake :active, prep-blend-shiitake, 0:30, 3m
    Rough-chop onion and garlic :active, prep-rough-chop-onion-and-garlic, 0:40, 8m
    Blend onion :active, prep-blend-onion, 0:58, 3m
    Cut mushrooms and broccoli :active, prep-cut-mushrooms-and-broccoli, 1:18, 15m
section Microwave
    Soften onion :microwave-soften-onion, 0:48, 10m
    Dry king oyster :microwave-dry-king-oyster, 1:43, 5m
    Stand uncovered :microwave-stand-uncovered, 1:48, 2m
    Steam broccoli :microwave-steam-broccoli, 1:58, 4m
section Oven
    Slow-bake sweet potatoes 160 C :oven-slow-bake-sweet-potatoes, 0:26, 90m
    Sweet potatoes out :milestone, sync-sweet-potatoes-out, 1:56, 0m
section Instant Pot
    Beans 6 min HP :instant-pot-beans-6-min-hp, 0:33, 32m
    Beans done :milestone, sync-beans-done, 1:05, 0m
    Simmer lid off :instant-pot-simmer-lid-off, 1:18, 48m
section Stainless wok
    Pop mustard and bhuna onion puree :active, wok-pop-mustard-and-bhuna-onion-puree, 1:01, 9m
    Bhuna paste - 3 deglaze cycles :active, wok-bhuna-paste, 1:10, 8m
    Deglaze into pot :milestone, sync-deglaze-into-pot, 1:18, 0m
section Carbon wok
    Fry mushrooms :active, carbon-wok-fry-mushrooms, 1:50, 8m
    Fry broccoli :active, carbon-wok-fry-broccoli, 2:04, 2m
```

---

## Method

1. **🪵 Shiitake.** Cover **30 g dried caps** with **1 L hot 💧 water**, 30 min, then **blend caps and soaking water together.**
2. **🍠 Sweet potatoes — oven.** Scrub, prick all over, straight onto a bare tray. **160 °C, 90 min**, until a skewer meets no resistance at the thickest point.
3. **🫘 Beans — Instant Pot.** Beans **straight from the packet, dry**, the blended 🪵 shiitake, a **whole peeled 🧅 onion**, **2 whole 🧄 garlic cloves**, **1 🍃 bay leaf**. **6 min high pressure, natural release.** ⚠ **Stir before sealing** — solids settle on the base and scorch.
4. **🧅 Onion — microwave first.** Rough-chop the onion (it is going in the blender), into a covered bowl with a pinch of 🧂 salt, **microwave 8–10 min**, stirring once, until properly translucent. **Blend to a purée with all its liquor.**
5. **Base — small STAINLESS wok.** 🫒 Oil in, then **🫛 brown mustard seed until it pops**, about 30 seconds. **🧅 Onion purée in, bhuna'd to deep gold** — fry → it catches → splash water → scrape the fond up → repeat, **about 8 min**. 🧄 Garlic the last minute only.
6. **Spices.** 🌰 Ground toasted cumin, then **🌶️ paprika 20–30 seconds on lowered heat** — ⚠ **have the 🍅 tomatoes open first, it scorches fast**. 🥫 Tomato paste in, fried until **a brown film forms on the wok**. **Splash in a spoon of the 🍅 crushed tomatoes, scrape the film up, let it catch again — 3 cycles, ~6 min.** **Deglaze and tip the lot into the Instant Pot.**
7. **Simmer — Instant Pot, Sauté, lid off.** ⚠ **Reserve ~200 ml of bean liquid first.** Fish the boiled 🧅 onion out, blend it with a ladle of bean liquid, stir back in. Then 🍅 hand-crushed tomatoes and the 🫘 beans **with all their liquid**. **Simmer until no free water pools on the surface — about 45 min.**
8. **🍄 King oyster — microwave first, then the big CARBON STEEL wok.** **Covered, 100%, about 5 min for 500 g.** **Drain and keep the liquid.** Spread on a rack **1–2 min uncovered** to dry the cut faces. Then oil the wok, mushrooms in, **toss once to redistribute and then leave them still** — the water phase is already done, so the wok is browning only. **🫗 Soy sauce goes in the small wok**, with the drained liquid reduced back into it; transfer the browned mushrooms across at the end.
9. **🥦 Broccoli — microwave, then the same wok.** Covered with **one tablespoon of water**, about 4 min. **🌼 Yellow mustard seed popped in the wok**, broccoli through for **2 min**, still bright and squeaky.
10. **Finish.** 🍶 Miso and 🧂 salt **off the heat**. Rest 5 min.
11. **Table.** 🍠 Sweet potatoes split open, 🍄 mushrooms and 🥦 broccoli in their own bowls. 🍋 Lime, 🌱 coriander, chilli for the adults.

---

## Nutrition

| Macro | Pot | Micro | Pot |
|:------|----:|:------|----:|
| Energy | 2315 kcal | Iron | 45.5 mg |
| Protein | 125 g | Calcium | 812 mg |
| Carbohydrates | 409 g | Zinc | 18.5 mg |
| — of which sugars | 78.9 g | Magnesium | 883 mg |
| Fat | 33.0 g | Potassium | 9970 mg |
| — of which saturates | 3.9 g | Vitamin D | 1.2 µg |
| Fibre | 101 g | Vitamin B12 | 0.0 µg |
| Salt | 9.5 g | Folate | 1819 µg |

*The **pot only**, planned. `totalServingSize` is set to **2500 g as an estimate** and must be replaced with the weighed yield. Computed locally by `tools/js`, which is the only implementation, so **nothing independent confirms these numbers**. **USDA-derived, not FoodNoms-verified.***

### At the table, whole batch

| Component | Planned | Energy | Protein | Carb | Fibre |
|:----------|--------:|-------:|--------:|-----:|------:|
| 🍄 King oyster | 500 g | 232 kcal | 15.0 g | 44.0 g | 12.5 g |
| 🥦 Broccoli | 500 g | 195 kcal | 16.6 g | 32.9 g | 13.0 g |
| 🍠 Sweet potato, unpeeled | 800 g | 1016 kcal | 7.2 g | 265 g | 22.4 g |
| 🌼 Yellow mustard seed + 🫗 soy + 🫒 oil | 35 g | 124 kcal | 1.2 g | 1.9 g | 0.9 g |
| **Table total** | **1835 g** | **1567 kcal** | **35.0 g** | **341 g** | **50.2 g** |

*⚠⚠ **Pot and table together come to 151 g of fibre**, which would be **the project record** — v1 held it at 133 g and the mushroom bowls at 130 g. That is **25 g a serving over six**. Worth knowing before anyone has a second plate.*

*✅ **The table components are costed separately on purpose.** Each plate takes a different combination, so folding 800 g of sweet potato into the chili collection would make a bowl of chili impossible to log on its own.*

---

## Design notes

**🌊 The kombu is dropped rather than bought, and the miso replaces it.** Holger's plan opened with a kombu-and-shiitake soak. ⚠⚠ **`../../docs/PANTRY.md` has kombu as 🛒 absent, confirmed 2026-10-01** — never restocked after the move. ✅ **The entry also says what kombu is uniquely for: it is "the only salt-free glutamate source in this kitchen's repertoire".** That property matters when salt is the binding constraint, and here it is not. **40 g of white miso supplies the same glutamate**, is confirmed in stock, and was in the 8.68 cook already. The 🪵 shiitake carries the guanylate either way, which is the half that multiplies.

**🥦 The broccoli on the side reverses a call made on 2026-12-08, and that is recorded here so it is a choice rather than a drift.** [`corn-kidney-bean-roasted-broccoli-soup.md`](../soups/corn-kidney-bean-roasted-broccoli-soup.md) states: *"THE BROCCOLI GOES IN THE POT, AND THE REASON OVERRIDES THE COOKING ARGUMENT: in the bowls, the children can leave it."* ✅ **The cooking evidence favours this version** — separate cooking runs ~1.4% loss against ~20%, and simmered broccoli greys and turns sulfurous. ⚠ **The compliance argument has not gone away**, and this design answers it from the other side: **the broccoli is seasoned to be worth eating** rather than relied on to be unavoidable.

**🌼🫛 Two mustards, two jobs, and the timing decides which.** Mustard pungency comes from glucosinolates meeting **myrosinase**, which needs water and is **destroyed by heat**. ✅ **In the pot, brown seed popped in oil at the very start and then simmered for 45 minutes keeps none of its bite** — what survives is a nutty, faintly bitter depth. **That is the point: flavour without heat**, which is what a pot shared with Jannes and Lara needs. ✅ **On the broccoli it does the opposite job**: popped in the wok seconds before the florets, it stays aromatic. ✅✅ **Mustard and broccoli are the same botanical family and share the glucosinolate chemistry, so it reinforces rather than clashes.** ⚠ **10 g in a ~2.5 kg pot is restrained on purpose** — Lara's cauliflower curry used 29 g, and here mustard is a supporting note rather than the theme.

**🧅 The onion is microwaved and blended rather than sautéed, and that is the project's own shortcut rather than a new one.** Holger's call, 2026-12-15: the 15-minute sauté was the most labour-intensive step in v1. ✅ `../../docs/TECHNIQUES.md` records the route under *Microwave-and-blend onion shortcut* — microwave to soften and drive off water, blend to a purée, and **the purée then browns much faster because it is pre-softened, partly dehydrated and all surface area.** ✅✅ **It keeps the Maillard, which is the point.** The alternative considered was roasting the onion on a tray at 160 °C beside the sweet potatoes, which saves twice as much hands-on and costs nothing in oven time — **but that is the *caramelise* route, not the *bhuna* route**, and the same file draws the distinction: low-and-slow gives sweet and jammy where frying gives savoury and roasty. **In a pot carrying 800 g of tomatoes and no chilli, the browned onion and the paste are the only two Maillard sources**, so the sweeter base was judged the riskier change. ✅ **A second saving falls out of it: the chop can be rough**, since everything goes through the blender. ⚠ **Keep the liquor** — it blends in, and nothing is discarded. ⚠ The oven-tray version remains a reasonable experiment if the brief ever becomes least-work-wins, and it is cheap to try.

**📻 Both sides are microwaved before they are fried, and the lid is on for both — for different reasons.** Holger's call, 2026-12-15. ✅ **For the 🥦 broccoli it is the cooking**: `../../docs/TECHNIQUES.md` measures **microwaved, covered, one tablespoon of water at 1.4% loss**, the lowest of any method on file, and the wok afterwards only carries the popped mustard seed. ⚠ **A tablespoon, not more** — past that it boils rather than steams, which leaches minerals and softens the surface. ✅✅ **For the 🍄 king oyster it is phase 1 of two**: the microwave does the water and the wok does nothing but brown. ⚠⚠ **Covered, counter-intuitively, even though the goal is a dry surface.** A microwave heats volumetrically and drives moisture from the centre outward, so uncovered it dehydrates the body of the piece and gives something leathery throughout, and it is slower — every gram evaporated costs 2.26 kJ. **The surface drying belongs in a 1–2 minute uncovered stand on a rack afterwards**, where only the exposed face loses water. ⚠⚠ **A covered microwave loses only 1–2%, so the water is all still in there, hot and mobile — drain it, and keep what you drain.** Pouring it away is the mushroom-drippings mistake in another form, and the file records it being missed once already, on 2026-11-26. ⚠⚠⚠ **The pre-dry changes how the wok is worked**: it skips the water phase, so the cook starts **at** the browning phase, which is the one where tossing is wrong. **Toss once to redistribute, then let them sit still against the metal** — the surface only reaches 140–150 °C while it is touching the base.

**🌶️ Paprika carries the colour and no heat, which is deliberate.** No Mexican dried chiles exist in this kitchen and nothing in the pantry substitutes for the sweet, raisiny depth of ancho or guajillo. ⚠⚠ **The v1 cook came in near heatless — 26 g of gochujang carried about 2 g of chilli powder — and scored the highest full-family average in the project.** ✅ So mildness in the pot is now an argued position rather than an accident. **Heat goes on the table.** ⚠ **Bloom paprika in fat and get the tomatoes in quickly**: the red is **capsanthin**, a carotenoid that dry heat degrades to brown, so dry-toasting destroys the one thing it is there for.

**❌ Smoked paprika, cocoa and cinnamon stay out.** All three would supply the missing chile depth, and all three were cut from Lara's dislike list when v1 was designed. `PANTRY.md` still carries smoked paprika with a standing Lara flag.

**🍠 Slow-baking the sweet potatoes is sweeter, not just softer.** **Beta-amylase converts starch to maltose and works at roughly 50–75 °C**, so a long bake holds the flesh inside that band far longer than a hot one does. **160 °C for 90 minutes rather than 220 °C for 45.** ⚠ It is hands-off either way, so the slow version costs oven time and nothing else. ⚠ **Nothing on file about this yet** — it is a mechanism, not a measurement, and the first cook should say whether it reads as sweeter.

**🍄 The mushrooms are the effort saving, and the sear rules come from the wok work.** ✅ **Oil the pan early and the mushrooms late** — dry mushroom drinks oil like a sponge, and the fat is gone before browning needs it. ✅ **Leave them still until the crust forms**; stuck mushroom releases itself once it browns, and pulling early tears the face off and leaves it to burn. ⚠⚠ **Soy sauce goes in the small stainless wok, never the big seasoned one** — it clings to the seasoning and burns, which is why the browned mushrooms transfer across rather than the sauce coming to them.

**🫘 Beans at 6 minutes, for bite.** Below Nussinow's 12–15 unsoaked band, and chosen deliberately: the v1 cook at this setting produced the project's best-scoring dish. ✅ **The acid holds the texture where the release leaves it** — the beans then simmer in 800 g of tomatoes, and acid stalls pectin solubilising, so they will not soften further.

**⏱ THE EFFORT FIGURES ARE SUMMED FROM THE CHART, NOT ASSERTED — AND THEY MOVED THREE TIMES WHILE THIS FILE WAS WRITTEN.** The first draft claimed 45 minutes against v1's 73; summing the `:active` bars gave **84**. Microwaving and blending the onion brought it to **75**. Microwaving both sides before frying them brought it to **62**. ✅✅ **The work now splits evenly: 31 minutes on the chili, 31 on the three sides**, against v1's 73 for the chili alone. ✅ **The pattern behind all of it is the same**: give the water phase to an unattended appliance and leave the hot tool doing only what needs a cook standing there. The onion softens in the microwave and is blended; the 🍄 king oyster gives up its water in the microwave so the wok only browns; the 🥦 broccoli cooks in the microwave so the wok only carries the mustard seed. ⚠ v1 spent roughly **8 minutes of hands-on peeling peppers** (43 elapsed) and **19 cutting mushroom batons**; both are gone. ⚠ **What is left is mostly knife work** — 15 minutes cutting the mushrooms and broccoli and 8 on the aromatics — which is the floor for this many components.

---

## Cook log

*Not yet cooked.*
