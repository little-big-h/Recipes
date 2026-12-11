# Buckwheat & Mushroom Patties [22-11-26] ✴️

*A fried patty built on kasha and pulled king oyster, bound by three things at once and held together mostly by what the grain does when it cools. **Designed as the mushroom dish Lara might actually eat** — her objection is to visible mushroom pieces, and a patty is the one format where mushroom reads as texture rather than as identifiable pieces. No added binder beyond what is in the list; no egg.*

> 🍴 **DESIGNED 2026-11-22, NOT YET COOKED.** Quantities are planned. The **Actual used** column is empty until the cook.

---

## Before you start

**Four things, and the first two are the ones that make or break it.**

1. ⚠⚠ **The mushrooms must be dry before they meet the mix.** A patty full of wet mushroom steams itself apart in the pan, and the free water interferes with both the gluten network and the starch set. 🍄 **King oyster is the driest of the three mushrooms this kitchen uses** — 88.1% water against shiitake’s 89.7% and portobello’s 92.8% — so there is less water to drive off here than the portobello version would have needed. **That is not a reason to shorten the dry phase.** Shredded strands carry several times the surface of dice per gram, so they go from matte to scorched quickly: use the wok method in [`../../docs/TECHNIQUES.md`](../../docs/TECHNIQUES.md), at **lower heat than for diced mushroom**, and judge it by the surfaces rather than by the clock.
2. ⚠⚠ **Mix minimally once the 💪 gluten is in.** Vital wheat gluten hydrates and forms strands when worked, and the torn-seitan file records what that means at concentration: *at 100% it is a rubber band*. Here it is **5.7% of the mix**, which is a binder. **Work it and you get a bouncy puck**, which is the characteristic failure of a cheap veggie burger. This is the project's third gluten application with a third target — the sausage wants it kneaded hard, the torn seitan wants it aligned, this wants it barely developed.
3. ⚠ **Chill the formed patties before frying, overnight if you can.** The buckwheat's starch retrogrades as it cools and the patties firm up considerably; cold-firmness sits on top of that. It is the cheapest thing you can do for structural success and it costs only clock time.
4. ⚠ **No liquid smoke.** It was in the brief and it is out, because **Lara is flagged against smoke** and it is the one ingredient here that cannot be moved to the table — it would be inside the patty. Put a smoky sauce beside them instead.

---

## Ingredients

| Type | Ingredient | Planned | Est. kcal | Actual used | USDA |
|:----:|:-----------|:-------:|--------:|:-----------:|:----:|
| 🟢 | 🍄 King oyster, pulled and dry-cooked | 600 g | 278 | | [usda](https://fdc.nal.usda.gov/food-details/2003599/nutrients) |
| 🟢 | 🌾 Buckwheat groats, roasted (kasha), dry | 200 g | 692 | | [usda](https://fdc.nal.usda.gov/food-details/170685/nutrients) |
| 🟢 | 🧅 Onion, browned | 300 g | 114 | | [usda](https://fdc.nal.usda.gov/food-details/2709795/nutrients) |
| 🟤 | 🫘 Besan, **dry-roasted** | 60 g | 232 | | [usda](https://fdc.nal.usda.gov/food-details/174288/nutrients) |
| 🟤 | 💪 Vital wheat gluten | 60 g | 222 | | [usda](https://fdc.nal.usda.gov/food-details/168147/nutrients) |
| 🟣 | 🌽 Corn starch | 25 g | 95 | | [usda](https://fdc.nal.usda.gov/food-details/169698/nutrients) |
| 🟣 | 🍶 Soy sauce (tamari) | 30 g | 18 | | [usda](https://fdc.nal.usda.gov/food-details/174278/nutrients) |
| 🟡 | 🧄 Garlic | 20 g | 30 | | [usda](https://fdc.nal.usda.gov/food-details/169230/nutrients) |
| 🟣 | 🥑 Avocado oil (10 cooking / 10 frying) | 20 g | 177 | | local |
| 🔵 | 💧 Water (for the buckwheat) | ~350 ml | 0 | | — |
| | **Total in the file** | **1315 g** | **~1858** | | |

*Legend: 🟢 Vegetables · 🟡 Aromatics · 🟠 Spices / Pastes · 🔵 Stock · 🟤 Protein · 🟣 Seasoning · ⚪ Acid*

*💧 Water carries no nutrients and is not in the `.foodnoms` file. **All weights are raw or dry** — 600 g of king oyster and 300 g of onion go in raw and come out of the wok lighter, and the 200 g of buckwheat is the dry weight. ⚠ **The mushroom comes out heavier than portobello would have**: it starts with 72 g of dry solids against portobello’s 43 g for the same 600 g, so there is simply more material left once the water has gone.*

---

## Timeline

```mermaid
gantt
dateFormat H:mm
axisFormat %H:%M
tickInterval 30minute
    section Grain
    Cook buckwheat :active, grain-cook-buckwheat, 0:00, 20m
    section Wok
    Dry-roast the besan :done, wok-dry-roast-the-besan, 0:20, 6m
    Shred and dry-cook king oyster :active, wok-shred-and-dry-cook-king-oyst, 0:26, 26m
    Brown onion and garlic :active, wok-brown-onion-and-garlic, 0:52, 16m
    Components ready :milestone, sync-components-ready, 1:08, 0m
    section Mix
    Mash a third, fold, form :active, mix-mash-a-third-fold-form, 1:10, 10m
    Chill, overnight is better :done, mix-chill-overnight-is-better, 1:20, 60m
    Into the pan :milestone, sync-into-the-pan, 2:21, 0m
    Fry, one flip :active, mix-fry-one-flip, 2:22, 20m
```

---

## Method

### 1. Grain

1. 🌾 **Cook the 200 g of kasha** in ~350 ml water. ⚠ **Mash a third of it while it is still steaming** — potato masher or the back of a wooden spoon, in the mixing bowl; cooled grain resists. Then **spread the lot out to cool.** ⚠ If it is raw groats rather than kasha, **dry-toast it before cooking.**

### 2. Wok — three things in sequence, nothing washed between

2. 🫘 **Dry-roast the besan first**, in the dry wok, until it smells nutty. Set aside and let it cool.
3. 🍄 **Separate the stems from the caps.** ⚠ **Shred the stems RAW** — a fork dragged down the cut face, along the grain, working around the stem until it is all strands. ⚠ **Strands, never dice.** **Slice the caps.** Then dry-cook the lot together: water released, water evaporated, browning. 🥑 **10 g of oil only once the surfaces have gone matte.** ⚠ **Lower heat than for diced mushroom** — strands go from matte to scorched quickly.
4. 🧅 🧄 **Onion and garlic into the same wok, browned**, picking up whatever the mushrooms left behind.

### 3. Mix

5. **Fold the whole grains into the mashed third.** ⚠ **Do not mash all of it** — if the mix looks short of cohesion, **mash more, up to about half, rather than mashing harder.**
6. **Fold in** the 🍄 mushrooms, 🧅 onion, 🫘 besan, 🌽 corn starch and 🍶 soy sauce. **Then the 💪 gluten last, and stop as soon as it is distributed.**
7. **Form the patties and chill them.** Twelve of roughly 90 g. **Overnight is better.**

### 4. Fry

8. 🥑 **10 g of oil in a hot pan. One flip.** ⚠ **Leave them undisturbed until a crust forms** — that crust is what releases them, and moving them early tears the face off.

---

## Nutrition

**Whole recipe, planned.** ⚠ **Planned, not as cooked** — nothing here has been weighed yet, and the 1040 g yield is a forecast. ⚠ It moved up from 990 g with the species change, because king oyster sheds less water than portobello would have.

| Macro | Total | Micro | Total |
|:------|------:|:------|------:|
| Energy | **1858** kcal | Potassium | **3632** mg |
| Protein | **103** g | Magnesium | **682** mg |
| Fat | **32.8** g | Selenium | **56.6** µg |
| — of which saturates | **4.2** g | Folate | **409** µg |
| Carbohydrates | **300** g | Iron | **14.9** mg |
| — of which sugars | **24.6** g | Zinc | **11.7** mg |
| Fibre | **51.5** g | Copper | **2.4** mg |
| Salt | **4.4** g | Calcium | **240** mg |

**Per patty at 12:** ~87 g, 155 kcal, 8.6 g protein, 4.3 g fibre.

✅ **Protein is 22% of the energy and only 32.8 g of fat sits in the whole batch** — 20 g of that is the added oil, so the patties themselves are close to fat-free before frying. That is unusual for a veggie burger, which normally gets its structure from oil and egg.

✅ **51.5 g of fibre, up from 41.2 g.** King oyster carries 3.0 g per 100 g against portobello’s 1.3, so the swap adds 10 g of fibre to the batch on its own.

⚠⚠ **The species change costs real micronutrients, and the selenium loss is large.** **Selenium falls from 161 µg to 56.6** — portobello is a genuinely selenium-dense mushroom at 18.6 µg per 100 g, and king oyster is not, at 1.2. **Copper falls from 3.9 mg to 2.4** on the same mechanism, 0.286 against 0.047 per 100 g. **Potassium falls from 4049 mg to 3632.** Energy rises by 146 kcal because king oyster is 46.4 kcal per 100 g against 22. ⚠ **Folate reads 409 µg against 577, but that figure is a floor, not a loss**: the Foundation record for king oyster does not report folate at all, so the row contributes nothing where portobello contributed 168 µg. The true figure is somewhere above 409 and unknown. **None of this changes the decision** — the swap was made for structure, which portobello could not supply at all — but it is the price.

**FoodNoms:** [download](https://www.wolframcloud.com/obj/pirk0/BuildFoodNomsRecipe?name=Buckwheat+%26+Mushroom+Patties+%5B22-11-26%5D+%E2%9C%B4%EF%B8%8F&servings=12&collectionType=3&totalServingSize=1040&customNames=Mushroom%2C+king+oyster%3BBuckwheat+groats%2C+roasted%2C+dry%3BOnions%2C+raw%3BChickpea+flour+%28besan%29%3BVital+wheat+gluten%3BSoy+sauce+made+from+soy+%28tamari%29%3BCornstarch%3BGarlic%2C+raw%3BOil+%28Avocado%29&customFoodIds=foodnoms%3Ausda%3A2003599%3Bfoodnoms%3Ausda%3A170685%3Bfoodnoms%3Ausda%3A2709795%3Bfoodnoms%3Ausda%3A174288%3Bfoodnoms%3Ausda%3A168147%3Bfoodnoms%3Ausda%3A174278%3Bfoodnoms%3Ausda%3A169698%3Bfoodnoms%3Ausda%3A169230%3Bfoodnoms%3A46D6CFD7-5184-4C62-A572-0F04A6D25009&customQuantities=600%3B200%3B300%3B60%3B60%3B30%3B25%3B20%3B20&customUnits=gram%3Bgram%3Bgram%3Bgram%3Bgram%3Bgram%3Bgram%3Bgram%3Bgram&customNutrientNames=calories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cmanganese%2Cselenium%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2Cbiotin%2CvitaminD%3Bcalories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2CfatSaturated%2CfatMonounsaturated%2CfatPolyunsaturated%2Ccholesterol%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cmanganese%2Cselenium%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2CpantothenicAcid%2Cfolate%2CvitaminA%2CvitaminB12%2CvitaminD%2CvitaminC%3Bcalories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2CfatSaturated%2CfatMonounsaturated%2CfatPolyunsaturated%2Ccholesterol%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cselenium%2Ccaffeine%2CvitaminE%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2Cfolate%2CvitaminA%2CvitaminB12%2CvitaminK%2Csugars%2CvitaminD%2CvitaminC%3Bcalories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2CfatSaturated%2CfatTrans%2CfatMonounsaturated%2CfatPolyunsaturated%2Ccholesterol%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cmanganese%2Cselenium%2Ccaffeine%2CvitaminE%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2CpantothenicAcid%2Cfolate%2CvitaminA%2CvitaminB12%2CvitaminK%2Csugars%2CvitaminD%2CvitaminC%3Bcalories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2CfatSaturated%2CfatMonounsaturated%2CfatPolyunsaturated%2Ccholesterol%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cselenium%2Ccaffeine%2CvitaminE%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2CpantothenicAcid%2Cfolate%2CvitaminA%2CvitaminB12%2CvitaminK%2Csugars%2CvitaminD%2CvitaminC%3Bcalories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2CfatSaturated%2CfatTrans%2CfatMonounsaturated%2CfatPolyunsaturated%2Ccholesterol%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cmanganese%2Cselenium%2Ccaffeine%2CvitaminE%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2CpantothenicAcid%2Cfolate%2CvitaminA%2CvitaminB12%2CvitaminK%2Csugars%2CvitaminD%2CvitaminC%3Bcalories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2CfatSaturated%2CfatMonounsaturated%2CfatPolyunsaturated%2Ccholesterol%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cmanganese%2Cselenium%2Ccaffeine%2CvitaminE%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2CpantothenicAcid%2Cfolate%2CvitaminA%2CvitaminB12%2CvitaminK%2Csugars%2CvitaminD%2CvitaminC%3Bcalories%2Cprotein%2Cfat%2Ccarbs%2Cfiber%2CfatSaturated%2CfatTrans%2CfatMonounsaturated%2CfatPolyunsaturated%2Ccholesterol%2Cwater%2Csodium%2Cpotassium%2Ccalcium%2Ciron%2Cmagnesium%2Czinc%2Cphosphorus%2Ccopper%2Cmanganese%2Cselenium%2Ccaffeine%2CvitaminE%2Cniacin%2Cthiamin%2Criboflavin%2CvitaminB6%2CpantothenicAcid%2Cfolate%2CvitaminA%2CvitaminB12%2CvitaminK%2Csugars%2CvitaminD%2CvitaminC%3Bcalcium%2Ccalories%2Ccarbs%2Ccopper%2Cfat%2CfatMonounsaturated%2CfatPolyunsaturated%2CfatSaturated%2Cfiber%2Cfolate%2Ciron%2Cmagnesium%2Cmanganese%2Cniacin%2CpantothenicAcid%2Cphosphorus%2Cpotassium%2Cprotein%2Criboflavin%2Cselenium%2Csodium%2Cthiamin%2CvitaminA%2CvitaminB12%2CvitaminB6%2CvitaminC%2Cwater%2Czinc&customNutrientValues=46.3951%2C2.40625%2C0.3075%2C8.50065%2C3.009%2C88.13%2C0.7713%2C294.5%2C0%2C0.3381%2C13.51%2C0.6254%2C89.86%2C0.047%2C0.09125%2C1.203%2C6.451%2C0.006375%2C0.2438%2C0.1188%2C10.83%2C0.07%3B346%2C11.73%2C2.71%2C74.95%2C10.3%2C0.591%2C0.828%2C0.828%2C0%2C8.41%2C11%2C320%2C17%2C2.47%2C221%2C2.42%2C319%2C0.624%2C1.618%2C8.4%2C5.135%2C0.224%2C0.271%2C0.353%2C1.233%2C42%2C0%2C0%2C0%2C0%3B38%2C0.86%2C0.08%2C8.46%2C1.7%2C0.042%2C0.013%2C0.017%2C0%2C90.3%2C1%2C171%2C17%2C0.24%2C9%2C0.17%2C33%2C0.041%2C0%2C0%2C0.02%2C0.116%2C0.046%2C0.027%2C0.12%2C19%2C0%2C0%2C0.4%2C5.8%2C0%2C8.2%3B387%2C22.39%2C6.69%2C57.82%2C10.8%2C0.693%2C0%2C1.504%2C2.983%2C0%2C10.28%2C64%2C846%2C45%2C4.86%2C166%2C2.81%2C318%2C0.912%2C1.6%2C8.3%2C0%2C0.83%2C1.762%2C0.486%2C0.106%2C0.492%2C0.606%2C437%2C2%2C0%2C9.1%2C10.85%2C0%2C0%3B370%2C75.16%2C1.85%2C13.79%2C0.6%2C0.272%2C0.156%2C0.81%2C0%2C8.2%2C29%2C100%2C142%2C5.2%2C25%2C0.85%2C260%2C0.182%2C39.7%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%3B60%2C10.51%2C0.1%2C5.57%2C0.8%2C0.011%2C0%2C0.017%2C0.044%2C0%2C66%2C5586%2C212%2C20%2C2.38%2C40%2C0.43%2C130%2C0.135%2C0.499%2C0.8%2C0%2C0%2C3.951%2C0.059%2C0.152%2C0.2%2C0.376%2C18%2C0%2C0%2C0%2C1.7%2C0%2C0%3B381%2C0.26%2C0.05%2C91.27%2C0.9%2C0.009%2C0.016%2C0.025%2C0%2C8.32%2C9%2C3%2C2%2C0.47%2C3%2C0.06%2C13%2C0.05%2C0.053%2C2.8%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%3B149%2C6.36%2C0.5%2C33.06%2C2.1%2C0.089%2C0%2C0.011%2C0.249%2C0%2C58.58%2C17%2C401%2C181%2C1.7%2C25%2C1.16%2C153%2C0.299%2C1.672%2C14.2%2C0%2C0.08%2C0.7%2C0.2%2C0.11%2C1.235%2C0.596%2C3%2C0%2C0%2C1.7%2C1%2C0%2C31.2%3B0%2C884%2C0%2C0%2C100%2C70.554%2C13.486%2C11.56%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0%2C0&customNotes=King+oyster%2C+raw+weight.+The+STEMS+are+the+pulling+material+-+shredded+raw+with+a+fork+along+the+grain.+Caps+sliced+and+cooked+alongside.+Dry-cooked+before+it+meets+the+mix%3BDry+weight.+A+third+of+the+cooked+grain+is+mashed+to+a+paste+while+still+hot+-+masher%2C+not+blender+-+and+the+rest+folded+back+in+whole%3BRaw+weight%2C+browned%3BBesan%2C+DRY-ROASTED+before+it+goes+in+-+it+binds+by+protein+coagulation+and+tastes+nutty%2C+so+it+does+structure+and+flavour+at+once%3BVital+wheat+gluten+at+5.0+pct+of+the+mix.+Mixed+minimally+-+developing+it+makes+a+bouncy+puck%3B%3BCorn+starch.+Binds+only+once+heated%2C+so+it+does+nothing+for+raw+handling+-+it+is+for+the+crust+and+the+set%3B%3B10+g+for+the+mushrooms+and+onion%2C+10+g+to+fry+the+patties)

⚠ **Built locally and NOT cross-checked.** The endpoint rejected it with **HTTP 400, the sparse-column rule** — the one local row carries a different nutrient-name set from the USDA rows, and the king oyster record adds a nutrient (biotin) that no other row reports. The URL is 6504 characters, comfortably inside the length limit, so this fails on columns alone. The totals above are the local computation. File: `examples/Buckwheat & Mushroom Patties [22-11-26].foodnoms`.

⚠ USDA-derived, not FoodNoms-verified.

---

## Design notes

- ⚠⚠ **The mushroom changed species after the design was written, and the reason is structural.** The brief said portobello. **Portobello has no grain** — its flesh is undifferentiated, so tearing it yields irregular crumb rather than strands, and crumb has nothing to interlock with. Holger had already tried pulling portobello and found it *"kind of worked but they did not hold up in a soup"*, which is the same failure in a wetter test. **A king oyster stem is densely packed parallel hyphae**, and that alignment is a grain in the woodworking sense: shredded raw along it, the stem separates into strands that are themselves load-bearing in the mix. ✅ **It is also the drier mushroom** — 88.1% water against 92.8% — which helps a format whose main enemy is free water. ⚠ **The cost is micronutrient, not structural**: see the Nutrition section, where selenium falls by two-thirds. **The gluten share of the mix drops from 5.7% to about 5.0%** because there is more cooked mushroom to dilute it, and that is acceptable precisely because the strands do structural work that portobello crumb did not.
- **Three binders, each doing a different job, and none of them is egg.** 🌾 **Mashed buckwheat** supplies the bulk cohesion, 🫘 **besan** sets by protein coagulation on heating, 💪 **gluten** gives the elastic network that stops it crumbling. Corn starch is a fourth but only for the crust. **The reason for three rather than one is that each fails differently** — gluten alone goes bouncy, starch alone goes pasty, grain alone falls apart.
- ⚠ **Millet was considered and rejected, and the reasoning is worth keeping.** Glutinous millet is a *better* binder than buckwheat — near-pure amylopectin, cohesive without help — and there was 1075 g of it already cooked. It was dropped because **it carries almost no flavour**: mild and faintly sweet, where kasha is nutty and toasty. Swapping would have traded the dish's second flavour source for binding and left mushroom and soy doing everything. **Mashing a fraction of the buckwheat gets the cohesion from the grain that already tastes of something.** ⚠ If the leftover millet is still around, a small proportion folded in would add cohesion at little flavour cost — but do not make it the base.
- **Why the onion is in.** Nothing else in the list supplies sweetness or allium, and mushroom-plus-soy is thin for a whole patty. It is the project's standard depth lever.
- ✅ **This is the format most likely to work for Lara, and that is deliberate.** Observation 58 holds that her mushroom problem is **form, not flavour** — she complained about 8 mm dice in a visible layer on the Zwiebelkuchen and scores blended and powdered mushroom near her ceiling. **Torn fine and bound into a patty, mushroom is texture rather than identifiable pieces.** She has never scored the Zwiebelkuchen at all. If she scores these, that settles observation 58 from the other direction.
- ⚠ **Jannes is the other one to watch, and the omens are good.** Remark 50 and observation 19 both say the sauce or coating matters more to him than the base ingredient. A fried crust is a coating. Serve them with something.
- **Considered and rejected:** liquid smoke (Lara's smoke flag, and it cannot be moved to the table from inside a patty), egg (unnecessary once three binders are in, and it would make the mix wetter), and raising the gluten above 60 g (bouncy).

### Why the method says what it says

**🌾 Step 1 — mash while hot, and spread to cool.** This is the one step order that matters. **Warm gelatinized starch smears readily; once it has cooled and begun to retrograde it resists**, and a hand tool is not a blender. **Nothing is lost by mashing first**, because retrogradation then proceeds in the paste exactly as it does in the whole grains. Spreading matters twice over: it cools fast enough to be safe, and the retrogradation that firms it starts sooner. ⚠ Dry-toasting raw groats is where most of the nutty flavour comes from, and that flavour is the main thing the grain contributes besides bulk.

**🫘 Step 2 — why besan is in the list rather than more gluten.** It binds by **protein coagulation**, which is far more forgiving than gluten, and roasted it also tastes of something. **It is the only ingredient here doing structure and flavour at once.**

**🍄 Step 3 — raw shredding, and strands rather than dice.** **The stem is the pulling material.** A king oyster stem is densely packed parallel hyphae, and that alignment is the grain a fork follows; **cook it first and it softens and smears instead of separating** — the structure that makes the strands possible is the thing heat destroys. **The caps have no grain**, so they will not pull and go in sliced as a second texture; nothing is wasted and nothing is forced. Full technique, and the table of which mushrooms pull and which do not: [`../../docs/TECHNIQUES.md`](../../docs/TECHNIQUES.md) → *King oyster — pulling*. ⚠ **Not dice, under any circumstances:** strands give fibre and irregularity, which is what reads as texture in the finished patty, where dice gives recognisable mushroom pieces — the exact thing this design is built to avoid. The lower heat is because **shredded strands carry several times the surface of dice per gram**, so they go from matte to scorched quickly; judge it by the surfaces rather than by the clock.

**🌾 Step 5 — the mashed third is where most of the binding comes from.** Buckwheat is high in amylose and sets as *discrete grains* — it holds its own shape and not its neighbours'. Rupturing a fraction releases the gelatinized starch that makes the rest cohere. Same pattern as the corn soup's 400 charred / 700 blended / 400 whole. ⚠ **Do not mash all of it:** the whole-grain fraction *is* the texture, and starch alone goes pasty.

**A masher, not a blender, and that is a correction rather than a concession.** The binding starch is released by **compression** just as well as by shear — the same mechanism that makes gluey mashed potato, where it is the failure and here it is the goal. **A blender jug is actively the wrong tool for 170 g of sticky cooked grain**: it will not circulate, so it climbs the walls and spins under the blade, and the fix is either added water — the one thing this recipe is trying to keep out — or a food processor. ⚠ **A mortar and pestle works but is the worst of the three to clean**, since starch paste adheres to stone far harder than a spice paste, and its capacity means three or four batches. **Masher > mortar > blender.** A hand tool also leaves a **gradient** rather than two populations: some grains obliterated, some whole, plenty in between. For a patty that is fine, and arguably better than the clean two-way split a blender gives.

**Step 6 — why the 🍶 soy and the 🌽 corn starch go in at the mix.** The soy goes in here rather than into the wok because the wok stage is about removing liquid, not adding it. ⚠ **The corn starch does nothing for raw handling** — it binds only once heated, so it is there for the crust and the set, not to get the patties into the pan intact.

### Weigh-ins for the first cook

| Measurement | Why |
|:------------|:----|
| 🍄 **King oyster raw in → dry-cooked out** | ⚠⚠ **There is still no mushroom browning-loss figure anywhere in `../../docs/TECHNIQUES.md`**, despite it being the most common mushroom operation in this kitchen. **Expect less loss than portobello would have given** — 72 g of dry solids in 600 g against 43 g — so somewhere nearer 45–50% than the 50–60% guessed for portobello. Nobody knows. 600 g is a clean batch to measure, and ⚠ **weigh the stems and caps separately going in**, since only the stems are the pulling material and the split is worth having on file. |
| 🧅 **Onion raw in → browned out** | ⚠⚠ **Observation 59 names this as the one loss figure absent from the whole project.** It has now been skipped on the Zwiebelkuchen three times. 300 g is the smallest, easiest version of it yet. |
| 🌾 **Buckwheat dry → cooked** | The kasha retention relationship predicts **2.53× at 1.75 : 1**, so 200 g at ~1.75 : 1 should give about **506 g**. A third point would firm up a curve currently resting on two. |
| **Mix formed → patties fried** | A frying-loss figure for a bound patty, which the project does not have. |
| **Do they hold together without egg?** | The go/no-go, and not a number. If they crumble, the next lever is more besan, not more gluten. |
| **Does Lara eat them?** | The reason the dish is shaped this way. |
