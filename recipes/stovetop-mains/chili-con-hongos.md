# Chili con Hongos [07-12-26] ✴️

*A **fusion** chili built on **king oyster cut into lardons** — the stems cut lengthwise into batons and browned hard, so the mushroom reads as **bacon** rather than as mushroom pieces. **Not authentic and not trying to be**: no Mexican dried chiles are available here, so the chile character comes from **gochugaru bloomed in fat** and the depth from **white miso**, against **dried shiitake blended whole into the bean water**, which carries the guanylate and is eaten rather than strained out.*

**⚠ Designed 2026-12-07, revised 2026-12-09, 12-10 and 12-11. COOKING 2026-12-11** (moved back a day; leftovers eaten 12-10). ✅ Three techniques borrowed from a Catalan bean-and-mushroom recipe the night before — see the design note below.

---

## Ingredients

| Type | Ingredient | Planned | Est. kcal | Actual used |
|:----:|:-----------|--------:|----------:|:------------|
| 🟤 | 🫘 Kidney beans, dried *(**NO SOAK**)* | 400 g | 1348 | |
| 🟡 | 🧅 Onion, whole *(boiled with the beans, then BLENDED back in)* | 150 g | 57 | |
| 🟡 | 🧄 Garlic, whole cloves *(boiled with the beans)* | 10 g | 14 | |
| 🟠 | 🍃 Bay leaf *(ONE, removed before serving)* | 1 leaf | — | |
| 🔵 | 🪵 Dried shiitake, **caps only** *(stems trimmed off; blended into the bean water)* | 30 g | 89 | |
| 🟢 | 🫑 Red bell peppers *(charred and peeled)* | 450 g | 141 | |
| 🟣 | 🫒 Olive oil | 25 g | 221 | |
| 🟡 | 🧅 Onion *(diced)* | 500 g | 190 | |
| 🟡 | 🧄 Garlic *(crushed)* | 40 g | 57 | |
| 🟠 | 🌰 Cumin seed *(toasted whole, then ground)* | 8 g | 30 | |
| 🟠 | 🌶️ Gochugaru *(bloom in fat — never dry-toast)* | 25 g | 80 | |
| 🟠 | 🥫 Tomato paste | 60 g | 63 | |
| 🟢 | 🍅 Whole peeled tomatoes, canned *(hand-crushed)* | 800 g | 200 | |
| 🟢 | 🍄‍🟫 King oyster caps *(sliced)* | 240 g | 111 | |
| 🟠 | 🌿 Oregano, dried | 4 g | 11 | |
| 🟢 | 🍄 King oyster stems *(cut into batons ~1 × 1 × 3 cm, lengthwise)* | 560 g | 260 | |
| 🟣 | 🍶 White miso *(stir in off heat)* | 40 g | 76 | |
| 🟣 | 🧂 Salt | 4 g | 0 | |
| | **Pot total** | **~3.2 kg** | **~2787** | |

### At the table

⚠⚠ **Confirm you have all four of these** — `../../docs/PANTRY.md` carries **no entry** for tortillas, fresh sweet potato, carrot or cabbage, so none of them is a confirmed stock item.

| Type | Ingredient | Planned | Est. kcal | Actual used |
|:----:|:-----------|--------:|----------:|:------------|
| 🟤 | 🌯 Wraps, wheat-flour tortilla ❓ *(warmed in the dry wok)* | 6 × ~50 g | 897 | |
| 🟢 | 🍠 Sweet potato, **unpeeled** ❓ *(baked whole, split at the table)* | 600 g | 762 | |
| 🟢 | 🥕 Carrot ❓ *(raw matchsticks)* | 250 g | 110 | |
| 🟢 | 🥬 Cabbage ❓ *(raw, shredded fine)* | 250 g | 63 | |
| ⚪ | 🍋 Lime *(squeezed per plate)* | — | — | |
| 🟢 | 🌱 Coriander *(garnish)* | — | — | |
| 🟠 | 🌶️ Gochugaru, extra *(adults)* | — | — | |
| | **Table total** | **~1.4 kg** | **~1832** | |

*Legend: 🟢 Vegetables · 🟡 Aromatics · 🟠 Spices / Pastes · 🔵 Stock · 🟤 Protein · 🟣 Seasoning · ⚪ Acid*

*The total excludes the ~600 g of water that becomes the 🪵 shiitake liquor and the beans' cooking water. 🫘 beans are the **dry** weight; at this kitchen's measured 2.31× they finish near 925 g.*

---

## Timeline

```mermaid
gantt
dateFormat H:mm
axisFormat %H:%M
tickInterval 30minute
section Prep
    Rehydrate shiitake :done, prep-rehydrate-shiitake, 0:00, 20m
    Blend shiitake :active, prep-blend-shiitake, 0:20, 3m
    Cut onion and garlic :active, prep-cut-onion-and-garlic, 0:23, 15m
    Scrub sweet potatoes :active, prep-scrub-sweet-potatoes, 0:14, 6m
    Crush tomatoes :active, prep-crush-tomatoes, 0:38, 5m
    Cut batons and caps :active, prep-cut-batons-and-caps, 1:14, 19m
    Shred carrot and cabbage :active, prep-shred-carrot-and-cabbage, 1:57, 12m
section Grill
    Char peppers :done, grill-char-peppers, 0:00, 20m
    Steam covered :done, grill-steam-covered, 0:20, 15m
    Peel peppers :active, grill-peel-peppers, 0:43, 8m
    Peppers peeled :milestone, sync-peppers-peeled, 0:51, 0m
section Instant Pot
    Beans 10 min HP :done, instant-pot-beans-10-min-hp, 0:23, 32m
    Beans done :milestone, sync-beans-done, 0:55, 0m
    Simmer lid off :done, instant-pot-simmer-lid-off, 1:14, 57m
section Wok
    Onion to deep gold :active, wok-onion-to-deep-gold, 0:51, 15m
    Bhuna paste - 3 deglaze cycles :active, wok-bloom-spices-and-paste, 1:06, 8m
    Deglaze into pot :milestone, sync-deglaze-into-pot, 1:14, 0m
    Warm wraps :active, wok-warm-wraps, 2:11, 5m
section Oven
    Bake sweet potatoes :done, oven-bake-sweet-potatoes, 0:20, 60m
    Sweet potatoes out :milestone, sync-sweet-potatoes-out, 1:20, 0m
    Brown batons 220C :done, oven-brown-batons-220c, 1:33, 38m
    Batons and miso in :milestone, sync-batons-and-miso-in, 2:11, 0m
```

---

## Method

1. **🪵 Shiitake.** Cover **30 g dried caps** with hot water, 15–20 min, then **blend caps and soaking water together.**
2. **🫑 Peppers.** Char under a hot grill until blackened in patches, **~20 min, turning**. Into a covered bowl 15 min, then peel. ⚠ **The skin survives a long simmer and curls into tough strips — peeling is not cosmetic.**
3. **🍠 Sweet potatoes — oven, the moment the grill is free.** Scrub, prick all over, straight onto a bare tray. **220 °C, ~60 min**, until a skewer meets no resistance at the thickest point. **Out at the hour and wrapped in foil** — they hold serving-hot for the rest of the cook.
4. **🫘 Beans — Instant Pot.** Beans **straight from the packet, dry**, the blended 🪵 shiitake, water to cover, a **whole peeled 🧅 onion**, **2 whole 🧄 garlic cloves**, **1 🍃 bay leaf**. **10 min high pressure, natural release.** ⚠ **Stir before sealing** — solids settle on the base and scorch.
5. **🍄 Lardons.** Cut the stems **lengthwise into batons ~1 × 1 × 3 cm**. Slice the 🍄‍🟫 caps.
6. **🧅 Onion — small STAINLESS wok.** 🫒 Oil, onion **15 min to a real deep gold**. 🧄 Garlic the last minute only.
7. **Spices.** 🌰 Ground toasted cumin, then **🌶️ gochugaru 20–30 seconds on lowered heat** — ⚠ **have the 🍅 tomatoes open first, it burns in fifteen**. 🥫 Tomato paste in, fried until **it catches and a brown film forms on the wok**. **Splash in a spoon of the 🍅 crushed tomatoes, scrape the film up, let it catch again — 3 cycles, ~6 min.** Each cycle comes out darker. **Deglaze and tip the lot into the Instant Pot.**
8. **Simmer — Instant Pot, Sauté, lid off.** ⚠ **Reserve ~200 ml of bean liquid first.** Fish the boiled 🧅 onion out, blend it with a ladle of bean liquid, stir back in. Then 🍅 hand-crushed tomatoes, peeled 🫑 peppers, sliced 🍄‍🟫 caps, 🌿 oregano, and the 🫘 beans **with all their liquid**. **Simmer until no free water pools on the surface — about 55–60 min.**
9. **🍄 Brown the batons — oven, 220 °C, single layer**, from about 20 min into the simmer. **Start dry; toss with the 🫒 oil at two-thirds**, once the released water has gone. ⚠ Watch the tray-contact edge for sticking.
10. **🥕 Wrap fillings — raw, in the last ten minutes.** 🥕 Carrot into matchsticks, 🥬 cabbage shredded fine. Separate bowls.
11. **Finish.** Fold the batons in **at the very end** — hold a handful back for the top. 🍶 Miso and 🧂 salt **off the heat**. Rest 5 min, and **warm the 🌯 wraps in the dry wok, 20–30 seconds a side**, while it rests.
12. **Table.** 🍠 Sweet potatoes split open, 🌯 warm wraps, and the bowls of 🥕 carrot and 🥬 cabbage. 🍋 Lime, 🌱 coriander, extra 🌶️ gochugaru for the adults.

## Nutrition

| Macro | Total | Micro | Total |
|:------|------:|:------|------:|
| Energy | 2947 kcal | Iron | 50.9 mg |
| Protein | 148 g | Calcium | 922 mg |
| Carbohydrates | 522 g | Zinc | 24.2 mg |
| — of which sugars | 87.1 g | Magnesium | 1030 mg |
| Fat | 42.8 g | Potassium | 13557 mg |
| — of which saturates | 5.1 g | Vitamin D | 0.6 µg |
| Fibre | 133 g | Vitamin B12 | 0.0 µg |
| Salt | 9.5 g | Folate | 2054 µg |

*The **pot only**, ~3.4 kg — the table components are costed separately below. ⚠ **Recomputed 2026-12-09** after the bean-pot aromatics were added — the 🧅 onion row rises 500 → 650 g and 🧄 garlic 40 → 50 g, which is **+71 kcal and +3 g of fibre**. ✅ **The 🍃 bay leaf is NOT in the totals**: it is fished out before serving, so it carries `—` in the ingredient table and nothing here. ⚠ Computed locally by `tools/js`, which is the only implementation, so **nothing independent confirms these numbers.** **USDA-derived, not FoodNoms-verified.***

### At the table, whole batch

| Component | Planned | Energy | Protein | Carb | Fibre | Fat | Source |
|:----------|--------:|-------:|--------:|-----:|------:|----:|:-------|
| 🌯 Wraps, wheat-flour tortilla | 300 g | 897 kcal | 23.6 g | 151 g | 7.8 g | 22.2 g | [usda 2758996](https://fdc.nal.usda.gov/food-details/2758996/nutrients) |
| 🍠 Sweet potato, unpeeled | 600 g | 762 kcal | 5.4 g | 199 g | 16.8 g | 3.0 g | map, satsumaimo unpeeled |
| 🥕 Carrot | 250 g | 110 kcal | 2.2 g | 24.2 g | 7.3 g | 0.6 g | [usda 2709660](https://fdc.nal.usda.gov/food-details/2709660/nutrients) |
| 🥬 Cabbage | 250 g | 63 kcal | 3.2 g | 14.5 g | 6.3 g | 0.3 g | [usda 169975](https://fdc.nal.usda.gov/food-details/169975/nutrients) |
| **Table total** | **1400 g** | **1832 kcal** | **34.4 g** | **388 g** | **38.1 g** | **26.0 g** | |

*Computed by `node cli.js compute` on the spec, rather than by hand — the hand arithmetic had protein 1.4 g high.*

*⚠ **The wraps are the one component that changes the dish's character, and it is the fat.** The pot carries **42.8 g of fat across 3.4 kg**, which is deliberately lean. Six tortillas add **22.2 g**, raising the meal by just over half. Nothing else on the table is near it — the sweet potato, carrot and cabbage together bring 3.9 g.*

*⚠⚠ **The sweet potato is costed as Japanese satsumaimo, unpeeled, at 127 kcal/100 g** — the variety sold here, and **48% denser than the orange sweet potato's 86 kcal/100 g** that most tables give. Substituting an orange one drops the row from 762 to 516 kcal. ⚠ **The 🌯 wrap row is a USDA generic**, so it is a placeholder until the actual pack's label is read — tortilla energy runs from roughly 270 to 330 kcal/100 g between brands, which is ±100 kcal across six.*

*✅ **Why the table components are costed separately rather than folded into the pot.** Everything here is eaten, so by the project rule it has to be counted — but each plate takes a different combination, and folding 300 g of tortilla into the chili collection would make it impossible to log a bowl of chili on its own. They are single foods that FoodNoms already carries, so they go on a plate as their own entries. **Whole meal, pot plus table: ~4779 kcal.***

*⚠⚠ **133 g of fibre and 13.6 g of potassium across the pot** — 22.2 g of fibre a serving, which is among the highest in the project. ✅ **Recomputed again 2026-12-10**: the 🪵 shiitake went from 150 g of frozen stems **discarded and uncosted** to **30 g of dried caps blended in and eaten**, which adds **89 kcal, 3 g of fibre and 2.3 mg of zinc** that the dish previously threw away.*

*FoodNoms collection: **Chili con Hongos [07-12-26] ✴️**. ⚠⚠ **There is no `BuildFoodNomsRecipe` link for this recipe, because the URL cannot be served.** `cli.js url` builds it at **9137 characters** and the endpoint answers **HTTP 414, Request-URI Too Long** — requested again and confirmed 2026-12-11. Fifteen ingredient rows is simply past the length a query string can carry. **The local file `examples/Chili con Hongos.foodnoms` is the artifact**, written by `cli.js build`; `cli.js read` decodes it correctly and its collection total matches the table above.*

⚠ **Twenty-nine nutrients are flagged partial coverage** — supplied by some ingredients and not others. Those totals are **floors**, not totals.

⚠⚠ **🌶️ Gochugaru is costed against paprika**, the nearest USDA record; neither USDA nor FoodNoms has gochugaru. Paprika is also dried red capsicum, so energy and macros transfer well, but **treat the micronutrients on that row as indicative**.

---

## Design notes

### Why the method says what it says

**🫘 No soak.** Not for safety — phytohaemagglutinin is destroyed at pressure long before tenderness, and the soak-and-hard-boil advice belongs to stovetop and slow cookers that can sit near 80 °C. Barely for time either: this project has cooked kidney beans **8 min HP soaked** against **8–10 min HP unsoaked**. What the soak bought was oligosaccharide removal — **half defeated here, since the beans go in with all their cooking liquid** — and even hydration, which is the accepted loss. It also threw away water-soluble minerals in a dish otherwise designed so nothing is discarded. **10 min rather than 8 because they go in dry.**

**🪵 Dried shiitake, blended in, no 60 °C steep.** The design steeped **frozen stems** at Sous Vide 60 °C for thirty minutes, because phosphomonoesterase destroys 5′-GMP at 40–50 °C and ribonuclease makes it at 60–70, so a pot climbing from cold spends the climb in the destructive band. ⚠⚠ **That argument applies to frozen mushroom only. Drying IS the enzymatic step, so dried shiitake already carries its GMP** — which `../../docs/TECHNIQUES.md` already recorded. **Dried needs no hold, no Sous Vide and no second pot.** ✅ **And nothing is discarded**: the old step strained the liquor and threw the stems away, which is why they were not in the nutrition at all. ⚠ **Caps only** — dried stems stay woody even blended. **30 g of dried is MORE mushroom than the old steep delivered**, since dried is roughly a tenth of fresh weight and only the soluble fraction ever reached the pot.

**🫘 Cooking the beans IN the mushroom beats adding liquor later**, and sealed is the reason: an open simmer loses volatiles where a sealed vessel cannot, and the beans take the umami up from the inside over 10 minutes at 115 °C. Nothing is lost to the swap, since the beans already go in with their water. ⚠ **Mushroom is near-neutral at about pH 6–6.5 and brings no salt, so it does not break the bean rule** — acid and salt stop pectin solubilising; blended mushroom does neither.

**🍄 Lardons, not pulled strands.** The dish was designed around pulling the stems raw into shreds. **The target changed to bacon**, which is firm and chewy and holds its shape in sauce rather than dissolving into it. **Lengthwise keeps the fibres long, which is where the chew comes from.** 📄 The pulled-raw technique stays on file for the shredded target: drag a fork down the cut face along the grain, and **it must be done RAW** — heat softens the hyphal walls and the fork smears instead of separating.

⚠⚠ **The smoke gap, unresolved.** Once the target became bacon, texture stopped being the whole job — **smoke is arguably the larger signal, and this dish has no smoke source at all.** 🌶️ Gochugaru is fruity and hot, not smoky, and the obvious fix, smoked paprika, is ❓ unconfirmed in `../../docs/PANTRY.md` and carries a Lara flag. **Without it, well-browned batons read as browned mushroom rather than bacon.**

**🧅 Stainless wok for the onion**, because the 🥫 tomato paste follows and acid in the seasoned carbon-steel wok is what strips it. ⚠ 650 g is a lot for the small wok — it collapses hard, but brown it in two batches if it piles.

**The simmer moved from the wok to the Instant Pot.** The decisive reason is that it is **800 g of canned tomatoes and 60 g of paste reducing for an hour** — exactly the acid-that-sits-and-simmers case that strips carbon-steel seasoning. Also **capacity**: the simmer stage is roughly 2.8 kg, which sits near the brim of a shallow sloped wok and spits, where the Instant Pot is 5.7 L with straight sides. And the beans are already in it. ⚠ **What the wok was buying was evaporation**, so budget 55–60 min rather than 40 — **but the reduction has less work to do** now that the blended 🧅 onion is carrying body.

**🌯🍠 Wraps and sweet potatoes both go out, and the chili already suits both.** Holger's call, 2026-12-11. ✅ **The pot needed no change for it**: step 8 simmers until no free water pools on the surface, which is the consistency a wrap needs to stay closed and a split jacket needs to sit on top of. A thinner chili would have forced a choice.

**🥕🥬 Cabbage and carrot rather than lettuce, and the reason is contact with hot filling.** ⚠ **Shredded lettuce against hot chili collapses and turns slippery inside a couple of minutes** — it is crisp in the bowl and gone by the second bite. **Cabbage shredded fine keeps its snap against the same heat**, which is why taquerias use *repollo* and not lettuce, and it keeps for weeks in the fridge where a lettuce does not. **Carrot in matchsticks is the other half**: it holds crunch even better than cabbage, and it is the one raw component that adds something the pot is short of, since there is no orange vegetable anywhere in this dish. ✅ **Both go out raw and in separate bowls** rather than dressed, because the 🍋 lime is already a per-plate item — anyone who wants a pickled-slaw effect makes one in their own bowl, and the children's portions stay acid-free. Lettuce is welcome alongside if there is one in the fridge; it just is not worth buying for this.

**🍠 The sweet potatoes bake in the window between the grill and the batons, and they do NOT share the oven.** ✅ **The schedule had an hour of empty oven** — the grill finishes with the peppers at 0:20 and the batons do not go in until 1:33 — and a whole sweet potato at 220 °C wants almost exactly that. Hands-off, so it starts as early as the oven allows. ⚠⚠ **Sharing the oven with the batons would have cost the browning**: 600 g of sweet potato releases steam for the whole bake, and the batons are in there precisely to lose moisture. **Out at 1:20 and wrapped in foil, they hold serving-hot for the remaining fifty minutes** — 600 g of dense hot starch loses heat slowly. ⚠ The one hands-on cost is that scrubbing them lands at 0:14–0:20, which is earlier than the as-late-as-possible rule likes; **the oven's availability is the binding constraint here, not the hands.**

**⚠⚠ Costed as Japanese satsumaimo, and that choice is worth 246 kcal.** The unpeeled satsumaimo in `tools/ingredient-map.json` is **127 kcal/100 g** against the orange sweet potato's **86** — it is a drier, starchier tuber, not the same food at the same weight. **600 g is 762 kcal as satsumaimo and 516 kcal as an orange one.** Whichever is actually bought, record which.

**🥫 The tomato paste gets a real bhuna — three deglaze cycles, not a 2-minute fry.** ⚠ **The earlier version of this step said "tomato paste, 2 min", and `../../docs/TECHNIQUES.md` → Bhuna rules on exactly that: a 90-second fry deposits one thin layer and reads flat; the repetition is the bhuna.** It matters more here than in a quick curry, because **this pot then simmers for an hour at around 100 °C in a watery medium, where no browning can happen at all** — the wok stage is the only Maillard the tomato ever gets. ✅ **The splash liquid is a spoon of the hand-crushed 🍅 tomatoes** rather than water: they are already open at this point in the step, and it keeps the cycles from diluting the pan. ✅ **Three cycles rather than the doc's five**, because 60 g of paste is a small load in a small wok and the fond forms fast. ⚠ **The gochugaru is safe through this** — it goes in 20–30 seconds before the paste, and once it is wet inside the paste it is buffered well below its scorch point. ⚠ **The cost is five minutes on the critical path**: the wok stage runs 1:06–1:14 instead of 1:06–1:09, so the simmer starts at 1:14 and the dish lands at 2:11.

**🍄 Browning in the oven, during the simmer.** ✅ **This replaced a wok step and then moved later, and both changes earned their place.** The oven browns evenly on all sides where a hard pan sear builds a harder crust on the contact faces — **a real cost against a bacon target**, which 220 °C rather than the book's 200 partly offsets. ⚠ **Keep the late-oil rule, which oven roasting normally breaks**: the book tosses mushrooms in oil before roasting, where this project oils after the water has gone, because dry mushroom drinks oil like a sponge. **Starting dry and oiling at two-thirds gets both with one intervention.** ✅✅ **Moving it into the simmer window fixed two things at once**: the batons used to finish at 0:40 and sit **80 minutes** before going in, and the old schedule needed the oven to grill and roast simultaneously, which nobody had confirmed. **Now the grill finishes at 0:35 and the oven starts at 1:33.**

**Folding the batons in last.** ⚠⚠ **The instruction was right and the reason originally given here was wrong.** This step used to say the strands would be *waterlogged, the same failure the torn seitan records*. **Seitan is gluten, which hydrates and softens. Mushroom structure is chitin, which does not** — it does not soften significantly in water and often comes out firmer. **What the simmer destroys is the crust, not the structure** — and the crust is the only thing carrying the bacon impression.


Holger brought *Mongetes amb Bolets* (**Catalan beans and mushrooms**, *The Mushroom Hunter's Kitchen*, p. 199–200) as reference the night before cooking. **Three things transferred, two did not.**

**✅ Taken:** aromatics in the bean pot (step 4), the boiled onion blended back as body (step 8), and reserving bean liquid for reheating (step 8). All three are free — no extra device, no extra stage.

**✅ Resolved 2026-12-10 — the techniques pages arrived.** They are pp. 42–45, not 31, and are now summarised in [`../../docs/TECHNIQUES.md`](../../docs/TECHNIQUES.md). **Step 9 turned out to be the book's dry sauté, reached independently**, and took two refinements from it: oil into the cleared centre, and the 15-second test. **The wet sauté stays rejected, now for a stated reason rather than for want of the page** — its purposes are thorough cooking and remoistening, and this step exists to build a crust.

⚠⚠⚠ **THE SMOKE GAP — flagged 2026-12-10 and unresolved.** Once the target became **bacon**, texture stopped being the whole job. **Smoke is arguably the larger bacon signal**, and **this dish has no smoke source at all**: 🌶️ gochugaru is fruity and hot, not smoky. ⚠ **The obvious fix, smoked paprika, is ❓ unconfirmed in `../../docs/PANTRY.md` and carries a Lara flag.** ⚠ **Without something smoky, well-browned batons read as *browned mushroom*, not as bacon** — which is a shortfall against the stated goal, not against the recipe. Worth settling before the next version.

**⭐⭐ Flagged for v2, NOT changed today: the book has a purpose-built technique for exactly what this dish wants, and it is not the one we are using.** **Pressing and searing** — weighting the mushrooms under a second pan — is described specifically for **cultivated cluster mushrooms like oysters**, where *“the small, clustered stems take on a texture like the individual muscle fibers in meat.”* **King oyster is a *Pleurotus*.** ✅✅ **The change to lardons makes this MORE applicable, not less** — the book's words are *“denser and chewier, almost like meat”*, which is bacon exactly, where the shredded target wanted the opposite of dense. ⚠ It is still not a drop-in: **batons roll and press badly.** The workable version is **cut planks ~1 cm thick, press-sear them, then cut into lardons afterwards** — at the cost of leaving the new cut faces unseared. ⚠⚠ **Not worth testing on cook day against a method already designed and researched.** Worth a side-by-side next time: half the stems pulled and dry-sautéed, half torn into fist-sized pieces and pressed.

**❌ Not taken — steeping the 🪵 shiitake in bean liquor instead of plain water, though it is the cleverest idea in the book.** The Catalan recipe rehydrates its dried mushrooms in **bean cooking liquid**, never water, so nothing is diluted. ✅✅ **The thermal argument actually inverts in its favour**: the reason step 1 uses a 60 °C Sous Vide hold is that **a pot climbing from cold sits in the 40–50 °C band where phosphomonoesterase destroys 5′-GMP** — and **liquid cooling from 100 °C approaches 60 °C from above and never enters that band at all.** ⚠⚠ **The obstacle is ordering, not chemistry.** The steep runs 0–30 min and the beans 32–75, so the liquor does not exist yet; running beans first would finish at the same time, but **150 g of frozen stems dropped into 600 g of hot liquor lands near 60 °C only by arithmetic luck** — roughly 88 kJ needed against 101 kJ available. **Worth knowing, not worth rearranging the day for.**

---


**⚠⚠ Three ingredients were cut because of Lara, and one was overruled.** Cooked peppers, cinnamon and cocoa are all standard in chili and all appear on her dislike list in `CONTEXT.md`; cinnamon and cocoa stay out. **Smoked paprika is also out — her dislike of it is still an untested suspicion, and a new dish is the wrong place to spend an unrun ablation.**

**✅ The peppers went back in on Holger's call**, on the reasoning that a long simmer would stop Lara noticing them. ⚠ **That reasoning does not transfer cleanly and the recipe hedges it.** Observation 58 took three data points to establish that her *mushroom* objection is form — **her pepper objection has never been characterised at all.** And if it is flavour, simmering makes it worse: bell pepper aroma is **2-isobutyl-3-methoxypyrazine**, detectable at parts per trillion and **thermally stable**, so reducing the pot concentrates it. **Charring and peeling is the hedge that earns its place anyway** — it removes the skins, and it adds the smoke the missing chipotle would have brought.

**⚠⚠ This dish is therefore a clean test, and the prediction is recorded before the cook: if Lara objects, her pepper dislike is flavour, not form.** One variable, nothing else new on the plate.

**✅ The mushroom is split, and that is the central decision.** Pulled strands cannot survive a 40-minute simmer — the torn-seitan recipe records the same failure and the same fix. So the **caps** dissolve into the base early for depth and the **stems** are browned separately and folded in at the end for texture. Caps have no grain and would not pull anyway, so the split costs nothing. ✅ Same pattern as the Cantonese corn soup, where the charred corn goes back in *after* the blend.

**⚠⚠ No Mexican dried chiles exist in this kitchen and nothing in the pantry substitutes.** Ancho and guajillo bring a sweet, raisiny depth that *is* the flavour of chili; harissa brings caraway, doubanjiang brings fermented soy and a great deal of salt. **Gochugaru plus white miso splits the job instead** — the flakes carry colour and fruit, the miso carries the fermented glutamate. ✅ **That is strictly better for Jannes than gochujang would have been**: observation 6 holds that he prefers less-fermented profiles and that white miso is the family default, while gochujang is assertively fermented and carries 40–55 g of sugar per 100 g.

**✅ Observation 62 is built in twice.** Guanylate from the 🪵 60 °C shiitake liquor and from the 🍄 mushroom itself; glutamate from the 🍅 tomatoes and the 🍶 miso. The two multiply rather than add.

**⚠ Heat stays off the pot.** Gochugaru is mild for its colour — roughly 1,500–10,000 SHU, well under cayenne — but **Jannes is the constraint, not the chilli** (observation 2). 25 g in a 3 kg pot, more at the table.

**⚠⚠ 127 g of fibre is near the project record** — the Purple Sweet Potato & Mushroom Bowls hold it at 130 g. At 21 g a serving this is roughly a day's intake in one bowl. **It would have been the wrong dish during the carbohydrate load and is a free choice now the race is run.**

⚠ **Yield is an estimate and no figure on file supports it.** 800 g of mushroom browned hard loses a great deal — the patties gave a 38% composite browning loss — and no mushroom-browning figure has ever been recorded on its own. **Weigh the two woks in and out and this closes a gap flagged three times.**

---

## Cook log

*Not yet cooked.*
