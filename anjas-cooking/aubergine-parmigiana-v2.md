# Aubergine Parmigiana v2

*Anja's cook — 2026-12-18. First version: [aubergine-parmigiana.md](aubergine-parmigiana.md) (2026-06-20).*

## Ingredients

| Ingredient | Amount | kcal | Source |
|:-----------|-------:|-----:|:-------|
| 🍆 Aubergine | 2127 g | 532 | [usda](https://fdc.nal.usda.gov/food-details/169228/nutrients) |
| 🥫 Peeled plum tomatoes, whole in juice (×5, 400 g) | 2000 g | 540 | local (Cirio Pelati, label) |
| 🥑 Avocado oil | 22 g | 194 | local |
| 🧀 Parmesan (grated) | 40 g | 168 | [usda](https://fdc.nal.usda.gov/food-details/171247/nutrients) |
| 🧄 Garlic | 48 g | 72 | [usda](https://fdc.nal.usda.gov/food-details/169230/nutrients) |
| 🍁 Maple syrup | 12 g | 31 | [usda](https://fdc.nal.usda.gov/food-details/169661/nutrients) |
| 🌿 Thyme, fresh | 4 g | 4 | [usda](https://fdc.nal.usda.gov/food-details/173470/nutrients) |
| 🍶 Rice vinegar | 10 g | 2 | [usda](https://fdc.nal.usda.gov/food-details/2709351/nutrients) *(generic vinegar)* |
| 💧 Water | 400 g | 0 | |
| **Total (input)** | **4663 g** | **1543** | |
| **Cooked yield** | **3565 g** | **1543** | |

*Input 4663 g bakes down to **3565 g**, weighed out of the tray — a **23.5%** loss. Energy and nutrients are unchanged, only water leaves, so the cooked dish is denser at **43.3 kcal per 100 g**. 🧀 Parmesan isn't strictly vegetarian; it's Anja's call.*

## Nutrition

*Whole dish (3565 g cooked). **USDA-derived + the Cirio label**; micros are committed best-estimates, **not FoodNoms-verified**. The 🥫 tomato entry carries label macros with micronutrients taken unscaled from USDA `170138`, since the EU panel declares none. **Thiamin is a floor** — it is deliberately absent from that entry, because `170138` and `170051` both declare 0.575 mg/100 g where every comparable record gives 0.037–0.046, a decimal error about 12× high. The 159 g of sugars are the natural sugars of 2 kg 🥫 tomato and 2.1 kg 🍆 aubergine plus 12 g of 🍁 maple syrup, which contributes 9 g of them.*

| Macro | Total | Micro | Total |
|:------|------:|:------|------:|
| Energy | 1543 kcal | Iron | 18.0 mg |
| Protein | 57 g | Calcium | 1309 mg |
| Carbohydrates | 240 g | Zinc | 8.3 mg |
| — of which sugars | 159 g | Magnesium | 533 mg |
| Fat | 41 g | Potassium | 9012 mg |
| — of which saturates | 11 g | Vitamin D | 0.2 µg |
| Fibre | 87 g | Vitamin B12 | 0.6 µg |
| Salt | 2.3 g | Folate | 634 µg |

**FoodNoms file:** `../examples/Aubergine Parmigiana (Anja) [18-12-26].foodnoms`, written by `cli.js build` and read back to confirm it decodes — eight entries, `totalServingSize` 3565, totals matching `compute`.

⚠ **No working download link for this one.** The generated URL is 5600 characters and the endpoint returns **HTTP 400** on the ragged `customNutrientNames` rule — eight ingredient rows with eight different nutrient-name sets. The zero-padding workaround only applies to inline `nutrients` blocks, not to `ref`/`fdcId` rows, so it is unavailable here. A first request returned **532**, an evaluation timeout, which is an outage rather than a refusal; two further attempts both returned 400. Deploying endpoint v8 would remove the constraint (`../tools/js/README.md` → *Endpoint v8*). Until then the local file above is the artifact.

## What changed from v1

**A different formulation, not a repeat.** v1 (2026-06-20) is kept as its own record.

| | v1 | v2 |
|:--|--:|--:|
| 🍆 Aubergine | 1492 g | 2127 g |
| 🥫 Tinned tomato | 1200 g | 2000 g |
| Tomato : aubergine | 0.80 | 0.94 |
| 🧀 Parmesan | 15 g | 40 g |
| 💧 Added water | — | 400 g |
| Input → yield | 2973 → 1896 g | 4663 → 3565 g |
| Loss | 36.2% | **23.5%** |
| Energy density | 59.7 kcal/100 g | 43.3 kcal/100 g |

**Dropped:** 🧅 onion (121 g), 🍅 tomato paste (75 g), ✨ nutritional yeast (12 g), 🍇 balsamic vinegar (23 g), 🌿 dried oregano (2 g).
**Added:** 💧 water (400 g), 🍁 maple syrup (12 g), 🍶 rice vinegar (10 g), 🌿 fresh thyme (4 g).

So the sweet-sour axis moved from balsamic to maple-plus-rice-vinegar, the umami additions came out, and the herb went from dried oregano to fresh thyme.

⚠⚠ **The 13-point loss gap between the two cooks cannot be read.** Three things differ at once — v2 carries 400 g of added water, runs a higher tomato-to-aubergine ratio, and **neither cook's oven temperature or bake time was recorded**. The missing oven settings are the likeliest explanation and the cheapest to fix. **Record temperature and bake time on the next one.** Excluding the added water this cook lost 16.4% of its 4263 g of nutrition-bearing input, which shows the water is most of the difference but is not itself a method figure. Both points are in [`../docs/TECHNIQUES.md`](../docs/TECHNIQUES.md) → Cooking losses.

## Ratings

Pending — see [`../docs/RATINGS.md`](../docs/RATINGS.md).
