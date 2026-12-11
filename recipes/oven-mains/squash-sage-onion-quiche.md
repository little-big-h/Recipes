# Squash, Sage & Onion Quiche

*A savoury quiche built entirely from the odd flours in the cupboard — no plain wheat flour, no cheese, no butter. The crust is **pressed, not rolled, and deliberately low-fat**: 🌾 toasted oat flour and 🌱 quinoa flakes for flavour and mechanical grip, 💪 vital wheat gluten for cohesion, and a **pre-gelatinised 🍚 glutinous rice flour paste** doing the binding that fat would normally do — then an 🥚 egg-wash seal in place of fat's waterproofing. The filling is 🎃 roasted squash and deeply 🧅 caramelised onion in an egg custard thickened with more 🍚 glutinous rice flour (which stops a wet squash custard weeping), with 🍶 white miso and a little 🍄 mushroom powder standing in for the gruyère and blended 🧊 cottage cheese carrying the body. 🌿 Dried sage ties it together. No chilli, no smoke, no peppers, no in-pot acid — clears every family flag. **A pantry run-down cook: vital wheat gluten, oat flour, glutinous rice flour, quinoa flakes, onions and sage.***

---

## Ingredients

| Type | Ingredient | Planned | Est. kcal | Actual used | USDA |
|:----:|:-----------|:-------:|--------:|:-----------:|:----:|
| 🟢 | 🌾 Oat flour (dry-toasted first) | 165 g | 667 | **165 g** | [usda](https://fdc.nal.usda.gov/food-details/169741/nutrients) |
| 🟢 | 🌱 Quinoa flakes | 85 g | 313 | **85 g** | [usda](https://fdc.nal.usda.gov/food-details/168874/nutrients) |
| 🟤 | 💪 Vital wheat gluten (BWFO) | 55 g | 204 | **55 g** | label |
| 🟢 | 🍚 Glutinous rice flour (35 g hot paste + 20 g dry in crust + 30 g in custard) | 85 g | 315 | **85 g** | [usda](https://fdc.nal.usda.gov/food-details/168883/nutrients) |
| 🟣 | 🥑 Avocado oil (rubbed into the crust) | 50 g | 442 | **50 g** | local |
| 🟣 | 🧂 Salt (2.5 g crust, 3 g filling) | 5.5 g | 0 | **5.5 g** | |
| 🔵 | 💧 Boiling water (for the rice-flour paste) | ~85 ml | 0 | | |
| 🟢 | 🎃 Butternut squash (diced, roasted) | 760 g | 342 | **760 g** | [usda](https://fdc.nal.usda.gov/food-details/169295/nutrients) |
| 🟡 | 🧅 Onion (caramelised) | 366 g | 139 | **366 g** | [usda](https://fdc.nal.usda.gov/food-details/2709795/nutrients) |
| 🟤 | 🥚 Eggs (5–6 medium; + 1 beaten for the seal — trace) | 275 g | 393 | **275 g** | [usda](https://fdc.nal.usda.gov/food-details/171287/nutrients) |
| 🟣 | 🥛 Milk (semi-skimmed; 350 ml custard + 60 ml crust) | 410 ml | 193 | **410 ml** | local |
| 🟤 | 🧊 Cottage cheese (blended smooth) | 205 g | 148 | **205 g** | [usda](https://fdc.nal.usda.gov/food-details/173417/nutrients) |
| 🟣 | 🍶 White miso (up from 20 g — covers the missing nooch) | 30 g | 57 | **30 g** | local |
| 🟣 | 🍄 Seven-mushroom powder *(replaces 20 g 🧀 nutritional yeast — out of stock)* | 3.5 g | 10 | **3.5 g** | [usda](https://fdc.nal.usda.gov/food-details/168436/nutrients) |
| 🟠 | 🌿 Dried sage | 3 g | 9 | **3 g** | [usda](https://fdc.nal.usda.gov/food-details/170935/nutrients) |
| | **Total** | **~2.6 kg** | **~3231** | **yield 2183 g** | |

*Legend: 🟢 Vegetables · 🟡 Aromatics · 🟠 Spices / Pastes · 🔵 Stock · 🟤 Protein · 🟣 Seasoning*

*Totals are approximate — the planned weight includes the ~85 ml paste water. Est. kcal is per planned amount and summed in the Total row. Baked yield **2183 g** as cooked, cut into **10 slices** (~323 kcal each). Cooked in a **24 cm × 7 cm springform**; a 28 × 4 cm tart tin works equally well (see the tin note in Method). **Scaled ×1.38 from the original 550 g-squash build** to match the 760 g of squash actually on hand; see the cook log. **This is also the low-fat crust revision** — crust oil is 50 g where a butter-style shortcrust this size would take ~110 g, achieved by replacing fat's binding and waterproofing functions rather than just removing it (see design notes).*

---

## Timeline

```mermaid
gantt
dateFormat H:mm
axisFormat %H:%M
tickInterval 30minute
    section Oven
    Preheat 200C :done, oven-preheat-200c, 0:00, 10m
    Roast squash :done, oven-roast-squash, 0:10, 25m
    Blind bake crust 180C :done, oven-blind-bake-crust-180c, 0:40, 18m
    Egg-wash seal :done, oven-egg-wash-seal, 0:58, 3m
    Sealed :milestone, sync-sealed, 1:01, 0m
    Bake quiche 170C - deep tin :done, oven-bake-quiche-170c-deep-tin, 1:05, 60m
    Rest then serve :milestone, sync-rest-then-serve, 2:15, 0m
    section Hob (onion)
    Microwave onion :done, hob-onion-microwave-onion, 0:12, 8m
    Reduce liquor then caramelise :active, hob-onion-reduce-liquor-then-caramelis, 0:20, 14m
    section Prep (crust)
    Toast oat flour :active, prep-crust-toast-oat-flour, 0:00, 8m
    Rice-flour paste - cool :done, prep-crust-rice-flour-paste-cool, 0:08, 4m
    Rub oil in - paste - milk - press - rest :active, prep-crust-rub-oil-in-paste-milk-press, 0:28, 10m
    Crust in :milestone, sync-crust-in, 0:38, 0m
    section Blender
    Blend custard smooth :active, blender-blend-custard-smooth, 0:58, 5m
    Filling in :milestone, sync-filling-in, 1:05, 0m
```

*~135 min including a rest, in the deep springform. The oven does four jobs back to back: roast the 🎃 squash, blind bake the crust, set the 🥚 egg-wash seal, bake the quiche. The 🧅 onion caramelises on the hob in parallel — its liquor reduced to a glaze first — and the 🌾 oat flour gets toasted (plus the 🍚 rice-flour paste made and cooled) at the very start while the oven comes up. In a shallow tart tin the final bake is ~40 min rather than 60, so the whole thing lands nearer 115 min.*

---

## Method

> **Note:** Dice the 🎃 squash ~2 cm (skin off here — unlike the soup, this one isn't blended, so skin would read as tough flecks). Slice the 🧅 onion thin.
>
> ⚠ **Tin: 24 cm × 7 cm springform** (as cooked), or a 28 × 4 cm loose-bottomed tart tin. The filling comes to ~1660 ml once the squash has roasted down and the onion caramelised. A 24 × 7 cm springform holds ~2610 ml — only ~64 % full, no overflow risk. **A 25 × 4 cm tin (~1510 ml) will overflow**, and a 23 cm one badly so. **In the deep springform the filling stands ~4 cm rather than ~2.5 cm, so the bake is longer — see step 7.** Bring the crust up ~5 cm, just proud of the filling line, not the full 7. **Line the springform base with parchment and stand it on a tray**: the base is a press-fit, not a seal, and thin custard finds hairline cracks.

1. **Toast the oat flour, and make the paste.** 🌾 Oat flour in a dry pan over medium, stirring, ~5 min until it smells nutty and darkens a shade. Cool it. Then **whisk 35 g of the 🍚 glutinous rice flour into ~85 ml boiling 💧 water** until it thickens to a stiff, sticky paste, and leave it to cool.

2. **Roast the squash.** 🎃 Squash **spread over two trays** — 760 g crowded onto one steams rather than roasts. **200 °C, ~25 min** until soft with caramelised edges. ⚠ **Do not boil it.**

3. **Caramelise the onion.** 🧅 Onion in a covered bowl with a pinch of 🧂 salt, **microwave 8–10 min**, stirring once, until properly translucent. **Don't drain the liquor away — tip it into the pan on its own and boil it down to a syrup first, then add the onions.** ⚠ Watch the last 30 seconds: the moment the water has gone the concentrated sugars catch fast, so drop the heat as it turns syrupy. Then oil lightly and brown the 🧅 onions in the glaze ~10 min until genuinely dark.

4. **Make the crust — oil first, then paste, then milk.** Combine the toasted 🌾 oat flour, 🌱 quinoa flakes, 💪 vital wheat gluten, the remaining 20 g dry 🍚 glutinous rice flour and 2.5 g 🧂 salt. **Rub the 🥑 oil through the dry mix first**, until it looks like damp sand. Work in the cooled 🍚 rice-flour paste, then add 🥛 milk (~60 ml) a splash at a time until it just comes together. Don't knead.

5. **Press, rest, blind bake with beans, then seal.** Press into the tin, up the sides. **Rest 10 min**, then judge hydration and patch cracks. Prick the base all over with a fork. Line with crumpled parchment and **fill with baking beans, banked right up the sides**. **Blind bake 180 °C, 12 min → lift out beans and parchment → back in 6 min** — ⚠ the beans must come out, or the base steams under them. Then **brush the hot shell with beaten 🥚 egg and return it for 3 min** until the film sets glossy. ⚠ **Beans: this tin needs 900 g–1 kg** and retail packs are 500 g — ceramic ones against the sides, dried chickpeas, butter beans or rice bulking out the middle; jar them for baking afterwards, as they will not cook properly again.

![Blind-baking the shell](img/blind-bake.png)

*Cross-section through the tin at each stage — grey = tin, gold band = crust; panel 4's thin yellow line is the egg seal.*

6. **Blend the custard.** Blend the 🥚 eggs, 🥛 milk, 🧊 cottage cheese, remaining 30 g 🍚 glutinous rice flour, 🍶 white miso, 🍄 mushroom powder, 🌿 sage, 3 g 🧂 salt and plenty of black pepper until completely smooth. **The 🧊 cottage cheese must be blended smooth — never leave visible curds.**

7. **Fill and bake.** Scatter the roasted 🎃 squash and caramelised 🧅 onion over the blind-baked crust, pour the custard over, and bake until just set with a faint wobble at the centre — a 5 cm circle that moves as a unit, not like liquid. **Shallow tart tin (~2.5 cm of filling): 180 °C, ~40 min. Deep 24 cm springform (~4 cm of filling): 170 °C, 55–65 min.** It firms up further as it cools.

8. **Rest 10 min before cutting** — a hot quiche slumps.

---

## Nutrition

*Total values for the whole quiche — **as cooked** (2183 g baked, 10 slices → **~323 kcal / 17.3 g protein / 11.1 g fat / 1.1 g salt per slice**). **USDA-derived + labels, not FoodNoms-verified** — computed via the project's Wolfram endpoint; micros are committed best-estimates. **Scaled ×1.38 from the 550 g-squash build** to the 760 g actually used, and 🧀 nutritional yeast was **out of stock** — replaced by 🍶 miso 20 → 30 g plus 3.5 g 🍄 mushroom powder (glutamate + guanylate, the same synergy the nooch was providing). **Fat ~111 g** is the 50 g crust oil plus the eggs — ~11 g/slice, roughly a third of a butter-shortcrust quiche. Protein ~173 g (~17 g/slice) from 💪 gluten, 🥚 eggs, 🧊 cottage cheese and 🌱 quinoa flakes. Calcium ~1500 mg. **Salt 11 g total** (~1.1 g/slice) — 5.5 g added, the rest from 🧊 cottage cheese, 🍶 miso and 🥚 eggs; the extra 10 g of miso is why it edges up from 10.4 g.*

```wolfram
(* Vector: {kcal, prot, carb, sugar, fat, sat, fibre, salt,
            iron, calcium, zinc, magnesium, potassium, vitD, B12, folate}
   Per 100 g/ml. carb INCLUDES fibre (US convention). Salt in g; sodium = salt*400. *)
n100 = <|
  "oatflour" -> {404, 14.66, 65.7, 0.8, 9.12, 1.607, 6.5, 0.048, 4.0, 55, 3.2, 144, 371, 0, 0, 32}, (* USDA 169741 *)
  "quinoa"   -> {368, 14.12, 64.16, 0, 6.07, 0.706, 7.0, 0.013, 4.57, 47, 3.1, 197, 563, 0, 0, 184}, (* USDA 168874, flakes = rolled *)
  "gluten"   -> {370, 75.0, 15.0, 0, 1.9, 0.3, 0.6, 0, 5.2, 142, 0.85, 25, 100, 0, 0, 0}, (* BWFO label + usda micros *)
  "glutrice" -> {370, 6.81, 81.68, 0, 0.55, 0.111, 2.8, 0.018, 1.6, 11, 1.2, 23, 77, 0, 0, 7}, (* USDA 168883 *)
  "oil"      -> {884, 0, 0, 0, 100, 11.56, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0}, (* avocado *)
  "salt"     -> {0, 0, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 0},
  "squash"   -> {45, 1.0, 11.69, 2.2, 0.1, 0.021, 2.0, 0.01, 0.7, 48, 0.15, 34, 352, 0, 0, 27}, (* USDA 169295 *)
  "onion"    -> {38, 0.86, 8.46, 5.8, 0.08, 0.042, 1.7, 0.003, 0.24, 17, 0.17, 9, 171, 0, 0, 19}, (* USDA 2709795 *)
  "eggs"     -> {143, 12.56, 0.72, 0.37, 9.51, 3.126, 0, 0.355, 1.75, 56, 1.29, 12, 138, 2, 0.89, 47}, (* USDA 171287 *)
  "milk"     -> {47, 3.6, 4.8, 4.8, 1.8, 1.1, 0, 0.1, 0.03, 124, 0.4, 11, 150, 0, 0.4, 9}, (* semi-skimmed, milk.co.uk *)
  "cottage"  -> {72, 12.39, 2.72, 2.72, 1.02, 0.645, 0, 1.015, 0.14, 61, 0.38, 5, 86, 0, 0.63, 12}, (* USDA 173417 *)
  "miso"     -> {190, 11.0, 26.0, 6.3, 6.0, 1.0, 2.5, 6.0, 2.49, 57, 2.56, 48, 210, 0, 0.08, 19}, (* white miso, local *)
  "mushroom" -> {296, 9.58, 75.37, 2.21, 0.99, 0.225, 11.5, 0.0325, 1.72, 11, 7.66, 132, 1534, 0, 0, 163}, (* USDA 168436 dried mushroom powder *)
  "sage"     -> {315, 10.63, 60.73, 1.71, 12.75, 7.03, 40.3, 0.028, 28.12, 1652, 4.7, 428, 1070, 0, 0, 274} (* USDA 170935 *)
|>;
amounts = <| "oatflour" -> 165, "quinoa" -> 85, "gluten" -> 55, "glutrice" -> 85, "oil" -> 50, "salt" -> 5.5,
             "squash" -> 760, "onion" -> 366, "eggs" -> 275, "milk" -> 410, "cottage" -> 205,
             "miso" -> 30, "mushroom" -> 3.5, "sage" -> 3 |>;   (* as cooked: nooch out of stock *)
totals = N[Total[Table[n100[k] * amounts[k] / 100.0, {k, Keys[amounts]}]], 5];
```

*FoodNoms collection: **Squash, Sage & Onion Quiche [27-07-26] ✴️** (as cooked). **⬇ [download `.foodnoms`](https://www.wolframcloud.com/obj/pirk0/BuildFoodNomsRecipe?name=Squash%2c+Sage+%26+Onion+Quiche+%5b27-07-26%5d+%e2%9c%b4%ef%b8%8f&servings=10&totalServingSize=2183&fdcIds=169741%2c168874%2c168883%2c169295%2c2709795%2c171287%2c173417%2c170935%2c168436&grams=165%2c85%2c85%2c760%2c366%2c275%2c205%2c3%2c3.5&customNames=Vital+Wheat+Gluten+%28BWFO%29%3bOil+%28Avocado%29%3bSalt%3bMilk+%28Semi-Skimmed%29%3bWhite+Miso&customFoodIds=local%3aBAA2E5C2-08FC-ECED-501D-4C4933398839%3blocal%3a46D6CFD7-5184-4C62-A572-0F04A6D25009%3blocal%3a5A170000-0000-4000-8000-000000000001%3blocal%3a24C74E7A-6DD7-4CB8-821D-DB3BDCF9CB0D%3blocal%3a0CF95E20-08C5-4FFF-B889-E25F0B144CF9&customQuantities=55%3b50%3b5.5%3b410%3b30&customUnits=gram%3bgram%3bgram%3bmilliliter%3bgram&customNutrientNames=calories%2cprotein%2ccarbs%2csugars%2cfat%2cfatSaturated%2cfiber%2csodium%2ciron%2ccalcium%2czinc%2cmagnesium%2cpotassium%2cvitaminD%2cvitaminB12%2cfolate%3bcalories%2cprotein%2ccarbs%2csugars%2cfat%2cfatSaturated%2cfiber%2csodium%2ciron%2ccalcium%2czinc%2cmagnesium%2cpotassium%2cvitaminD%2cvitaminB12%2cfolate%3bcalories%2cprotein%2ccarbs%2csugars%2cfat%2cfatSaturated%2cfiber%2csodium%2ciron%2ccalcium%2czinc%2cmagnesium%2cpotassium%2cvitaminD%2cvitaminB12%2cfolate%3bcalories%2cprotein%2ccarbs%2csugars%2cfat%2cfatSaturated%2cfiber%2csodium%2ciron%2ccalcium%2czinc%2cmagnesium%2cpotassium%2cvitaminD%2cvitaminB12%2cfolate%3bcalories%2cprotein%2ccarbs%2csugars%2cfat%2cfatSaturated%2cfiber%2csodium%2ciron%2ccalcium%2czinc%2cmagnesium%2cpotassium%2cvitaminD%2cvitaminB12%2cfolate&customNutrientValues=370%2c75%2c15%2c0%2c1.9%2c0.3%2c0.6%2c0%2c5.2%2c142%2c0.85%2c25%2c100%2c0%2c0%2c0%3b884%2c0%2c0%2c0%2c100%2c11.56%2c0%2c0%2c0%2c0%2c0%2c0%2c0%2c0%2c0%2c0%3b0%2c0%2c0%2c0%2c0%2c0%2c0%2c40000%2c0%2c0%2c0%2c0%2c0%2c0%2c0%2c0%3b47%2c3.6%2c4.8%2c4.8%2c1.8%2c1.1%2c0%2c40%2c0.03%2c124%2c0.4%2c11%2c150%2c0%2c0.4%2c9%3b190%2c11%2c26%2c6.3%2c6%2c1%2c2.5%2c2400%2c2.49%2c57%2c2.56%2c48%2c210%2c0%2c0.08%2c19)** — generated only when clicked; totals verified to this table (HTTP 200, 3231 kcal, 14 entries).*

| Macro | Total | Micro | Total |
|:------|------:|:------|------:|
| Energy | 3231 kcal | Iron | 28 mg |
| Protein | 173 g | Calcium | 1500 mg |
| Carbohydrates | 400 g | Zinc | 18 mg |
| — of which sugars | 68 g | Magnesium | 850 mg |
| Fat | 111 g | Potassium | 5832 mg |
| — of which saturates | 25 g | Vitamin D | 5.6 µg |
| Fibre | 43 g | Vitamin B12 | 5.4 µg |
| Salt | 11.0 g | Folate | 700 µg |

---

## Diagram source

*Wolfram source for `img/blind-bake.png` above — regenerate or export to vector with the final line.*

```wolfram
crust = RGBColor["#C08A3E"]; tin = GrayLevel[0.55]; bean = GrayLevel[0.45];
parch = RGBColor["#E8E0CF"]; egg = RGBColor["#E8B33A"]; cust = RGBColor["#F0D48A"];
squash = RGBColor["#D98A3A"]; onionC = RGBColor["#C9B79C"]; heat = RGBColor["#B5544F"];

shell = {crust, Thickness[0.014], JoinForm["Round"], CapForm["Round"],
   Line[{{-0.84, 0.62}, {-0.84, 0.08}, {0.84, 0.08}, {0.84, 0.62}}]};
tinL = {tin, Thickness[0.006], JoinForm["Round"],
   Line[{{-1, 0.68}, {-1, 0}, {1, 0}, {1, 0.68}}]};
pricks = {crust, Thickness[0.004],
   Sequence @@ Table[Line[{{x, 0.05}, {x, 0.14}}], {x, -0.6, 0.6, 0.24}]};
beans = {parch, Thickness[0.005],
   Line[{{-0.79, 0.66}, {-0.72, 0.16}, {0.72, 0.16}, {0.79, 0.66}}], bean,
   Sequence @@ Flatten[Table[Disk[{x, y}, 0.05], {y, 0.24, 0.52, 0.14}, {x, -0.58, 0.58, 0.145}]]};
arrows = {heat, Thickness[0.005],
   Sequence @@ Table[Arrow[{{x, 0.52}, {x, 0.2}}], {x, -0.45, 0.45, 0.45}]};
wash = {egg, Thickness[0.009], JoinForm["Round"], CapForm["Round"],
   Line[{{-0.76, 0.6}, {-0.76, 0.155}, {0.76, 0.155}, {0.76, 0.6}}]};
fill = {cust, Polygon[{{-0.78, 0.155}, {0.78, 0.155}, {0.78, 0.6}, {-0.78, 0.6}}], squash,
   Sequence @@ Table[Disk[{x, y}, 0.07], {y, 0.28, 0.5, 0.22}, {x, -0.5, 0.5, 0.33}], onionC,
   Sequence @@ Table[Disk[{x, 0.39}, 0.045], {x, -0.34, 0.34, 0.34}]};

panels = {{1, "Press + prick", "raw shell - fork the base", pricks},
   {2, "Beans in", "180C, 12 min - sides held", beans},
   {3, "Beans OUT", "180C, 6 min - base dries", arrows},
   {4, "Egg wash", "180C, 3 min - seals it", wash},
   {5, "Fill + bake", "180C, 40 min", fill}};

plot = Graphics[Table[With[{p = panels[[i]], dx = 2.75 (i - 1)},
    Translate[{p[[4]], shell, tinL, Black,
      Text[Style[ToString[p[[1]]] <> ".  " <> p[[2]], 15, Bold, FontFamily -> "Helvetica"], {0, 1.0}],
      GrayLevel[0.35],
      Text[Style[p[[3]], 11.5, FontFamily -> "Helvetica"], {0, -0.3}]}, {dx, 0}]], {i, 5}],
   PlotRange -> {{-1.35, 2.75*4 + 1.35}, {-0.55, 1.25}},
   ImageSize -> 1250, Background -> White, PlotRangePadding -> 0];

Export["blind-bake.pdf", plot]
```

---

## Design notes

- **Designed around three flours that are all wrong for pastry.** There was no plain wheat flour in the house: 🌾 oat flour has **no gluten** (sandy, unrollable), 🍚 "glutinous" rice flour despite the name contains **no gluten either** — it's near-pure amylopectin that goes chewy, never crisp — and 💪 vital wheat gluten is ~75 % pure elastic protein, which is the *opposite* problem. A rolled shortcrust was therefore impossible; a **press-in crust** needs none of the missing properties, so that's the route.
- **Fat before liquid — the technique the crust depends on.** Rubbing the 🥑 oil through the dry mix *first* coats the gluten particles and stops them hydrating into an elastic network. Add liquid to bare gluten and you get a rubber mat. This ordering is what makes a 40 g gluten addition helpful rather than ruinous.
- **Cutting the crust fat 75 g → 35 g: replace the functions, don't just remove the fat.** Fat was doing **four** jobs, and three of them have substitutes: **binding → a pre-gelatinised 🍚 glutinous-rice-flour paste** (25 g whisked into 60 ml boiling water; cooked amylopectin is genuinely adhesive — it has been used as literal mortar — and is far stickier than the raw flour it replaces); **cohesion → more 💪 vital wheat gluten** (30 → 40 g; with less fat suppressing it, the gluten now hydrates properly and forms a real network, so lean into it rather than fighting it — 40 g is the ceiling before it turns rubbery); **waterproofing → the 🥚 egg-wash seal** (the job people forget, and skipping it is what produces a soggy bottom once the fat barrier is gone). The fourth job — **shortening/tenderness — has no substitute**, and that's the real price: the crust reads firmer and more galette-like, less crumbly-short. Acceptable in a quiche; it would not have been in the sweet version. **Don't push below ~30 g oil** — past that it goes dry and chalky no matter how good the binders are, because you've removed mouthfeel rather than structure. Net effect: 120 g → 79 g fat for the quiche, ~15 → ~9.9 g per slice, with protein *rising*.
- **🌱 Quinoa flakes replace 60 g of the oat flour.** Larger, irregular particles interlock mechanically when pressed in a way fine flour can't — useful precisely when there's less fat gluing things together — and they bring more protein, magnesium and folate plus a nuttier bite.
- **Gluten belongs here, unlike in a sweet pie.** A sweet custard pie wants a short, tender crust and gluten wrecks it. A quiche crust has a different job — holding a wet custard for 40 minutes without going soggy — so a slightly firmer, more galette-like base is a feature. This is also the recipe's biggest **run-down win** on the BWFO gluten stock, and the low-fat revision leans on it harder (40 g).
- **🍚 Glutinous rice flour does two different jobs.** In the crust (20 g) it's the binder that stops the oat flour collapsing into sand. In the custard (20 g) it's a **stabiliser against weeping** — squash is wet and squash custards split readily; the amylopectin sets silky rather than rubbery and is freeze–thaw stable. Held to 20 g in the filling: more and you get a faint mochi bounce, which reads wrong in savoury.
- **Toast the oat flour.** Untoasted it tastes of wallpaper paste; toasted it's nutty and is the crust's main flavour. Its earthiness is a liability under a delicate sweet filling but an asset under roasted squash and onion — part of why savoury was the better call.
- **No cheese, by necessity and design.** The house stocks no melting cheese, so the gruyère role is split three ways: 🍶 white miso for savoury depth, a cheesy top note (🧀 nutritional yeast by design — **3.5 g 🍄 mushroom powder as cooked**, the nooch having run out), and blended 🧊 cottage cheese for body and protein. **The cottage cheese must be blended smooth** — the standing family rule (visible curds are a Lara problem, same as silken tofu).
- **Roast the squash, never boil it.** Same rule as the chickpea–butternut soup: roasting concentrates the sugar and, critically here, keeps water out of a custard that would otherwise weep. Skin comes off for this one (unlike the soup) since nothing is blended and skin would read as tough flecks.
- **Salt restrained on purpose.** Only 4 g is added; 🧊 cottage cheese (~1.5 g), 🍶 miso and 🥚 eggs bring the total to 7.6 g (~1.0 g/slice). Season the custard by taste before it goes in — you can't adjust once it's baked.
- **Clears every family flag.** No chilli, no smoke, no cooked peppers, no in-pot acid; creamy, mild and sweet-leaning from the squash and caramelised onion — the register that put Jannes at the top of his range on the chickpea–butternut soup. 🌿 Sage + squash + onion is the same autumnal trio as the white bean soup.

### Why the method says what it says

- **Toasting the 🌾 oat flour is the single biggest flavour step** — untoasted oat flour tastes pasty.
- **Pre-gelatinising the 🍚 rice-flour paste is what makes it adhesive**, and that paste is the crust's main binder, doing the job the missing fat would have done.
- **Two trays for the 🎃 squash, and never boiled.** A crowded tray steams instead of browning, and the browned edges are wanted; boiled squash carries water into the custard and makes it weep.
- **🧅 The onion liquor is reduced rather than drained.** That liquid is dissolved onion sugars and flavour, and reducing it concentrates them into a glaze instead of binning them, while still driving off the water that would otherwise steam the onions. ⚠ While water remains the pan sits near 100 °C, which is why the sugars only catch in the last 30 seconds. **Microwave softens, pan browns** — the split that makes this fast.
- **🥑 Oil through the dry mix before any liquid.** Coating the gluten in fat still matters, there is just less of it to go round.
- **The 10-minute rest before pressing** is because oat flour and 🌱 quinoa flakes both keep absorbing, and with less oil the dough is stiffer — so hydration is judged *after* the rest.
- **The beans are banked up the sides** because with 55 g of 💪 gluten in the dough the crust otherwise **shrinks down the walls** as the protein sets. Ceramic beans have no magic — they are just dense, dry weight — so the ceramic ones go where the shrinkage is and cheap pulses fill the middle. A shallow 25 cm tart tin wants ~700 g; the 24 × 7 cm springform with the crust up 5 cm needs nearer 900 g–1 kg.
- **The 🥚 egg-wash seal is not optional in the low-fat version** — fat was the waterproofing, and without it the wet custard soaks straight into the crust. In the diagram, panels 2→3 are the pair that matter: the beans hold the walls, then come **out** so the base can dry.
- **Why a deep tin bakes longer and cooler.** Custard sets outside-in, so a deeper one needs longer, and the lower temperature stops the top colouring before the middle is done.
- **The 10-minute rest before cutting** is because a hot quiche slumps.

---

## Cook log

- **Designed 2026-07-26 — untested.** Built to use up the odd cupboard flours (1 kg oat flour, 1 kg glutinous rice flour, a large stock of BWFO vital wheat gluten) plus a squash, with no plain flour and no cheese in the house. Started as a sweet squash-custard pie; switched to savoury, which suited the ingredients better — the oat flour's earthiness became an asset and the vital wheat gluten went from unusable to genuinely helpful.
- **Revised same day to the low-fat crust.** First draft carried 75 g of oil in the crust; cut to **35 g** (at the original scale) by substituting for fat's functions — pre-gelatinised rice-flour paste for binding, more gluten for cohesion, an egg-wash seal for waterproofing — plus quinoa flakes displacing oat flour for mechanical grip and protein. At the original 550 g-squash scale that took the quiche **2609 → 2366 kcal**, fat **120 → 79 g** (~15 → ~9.9 g/slice), protein **121 → 132 g**. The accepted cost is a firmer, less short crust.
- **Cooked 2026-07-27 — scaled ×1.38 on the day** (this version). The squash on hand came to **760 g** against the 550 g planned, so everything except the already-measured 🧅 onion (**366 g** actual) was scaled to match. **The tin changed with it:** the filling reaches ~1660 ml, which overflows the 25 × 4 cm tin the previous version specced — cooked instead in a **24 × 7 cm springform** (~64 % full), which made it a *deep* quiche (~4 cm of filling rather than ~2.5) and pushed the final bake to 170 °C for ~60 min. **🧀 Nutritional yeast ran out mid-build** and was replaced by taking 🍶 miso 20 → 30 g plus **3.5 g 🍄 seven-mushroom powder** — glutamate plus guanylate, reconstructing both halves of what the nooch was doing, at the cost of a slightly more fermented-and-earthy character than cheesy (arguably a better fit for sage and squash anyway). **Baked yield 2183 g** against ~2250 g estimated. As-cooked totals: **~3231 kcal / 400 g carb / 173 g protein / 111 g fat / 43 g fibre / salt 11 g**, cut into **10 slices** at ~323 kcal each. All ingredient actuals logged. USDA-derived + labels, not FoodNoms-verified.
- **Rated 2026-07-27 — family avg 8.22, spread 1.6** (Julina 9.1, Anja 8.5, Holger 8.5, Jannes 7.5, Lara 7.5). **The best-scoring dish of the recent run** and a tighter spread than any of them. **Julina 9.1** is exceptional territory and her best recorded score; **Holger 8.5** his best recent. **Anja 8.5 is the signal**: she had sat at 7.5 for both the white-bean sage soup and the chickpea–butternut soup — both sweet, gentle, blended purées — and came back up for something savoury with structure (crust, caramelised onion, squash pieces). Working hypothesis: she rewards savoury and texturally varied dishes over sweet one-note ones. **Jannes 7.5** mid-range, helped by there being no potato. **Lara 7.5** for the third dish running, every flag cleared. The crust technique is now proven rather than theoretical. See `../../docs/RATINGS.md` remark 66.
