# Creamy Corn Soup — Japanese Profile (v2: white miso)

*Hypothesis test: same recipe as v1 with one variable changed — white miso (30g) substituted for red miso (18g). All other amounts held constant. Goal: determine whether red miso was the cause of Jannes's drop to 6.0 in v1. If Jannes recovers to 7+ and adults stay high, hypothesis confirmed (red miso = adult-palate move). If adults drop too, something else is going on.*

*Family of five.*

---

## Ingredients

| Type | Ingredient | Planned | Est. kcal | Actual used | USDA |
|:----:|:-----------|:-------:|--------:|:-----------:|:----:|
| 🟢 | 🌽 Frozen corn (partially thawed) | 1500 g | 1320 | |  |
| 🟤 | 🫘 Dry soybeans (no soak, pot-in-pot) | 200 g | 892 | |  |
| 🔵 | 🍶 Tsuyu concentrate (Clearspring) | 104 ml | 47 | |  |
| 🔵 | 💧 Water | 1800 ml | 0 | |  |
| 🟠 | 🍄 Shiitake powder (use what you have) | 11 g | 33 | |  |
| 🟠 | 🫚 Dried ginger powder | 1.5 g | 5 | |  |
| 🟡 | 🌱 Spring onion | 4-5 stalks | 24 | |  |
| 🟣 | 🫗 Dashi-soy sauce (Emma Basic, taste — very salty) | 10 ml | 5 | |  |
| 🟠 | 🫙 White miso (whisk in off heat, never boil) | 30 g | 57 | |  |
| 🟣 | 🍯 Mirin | 30 ml | 69 | |  |
| 🟢 | 🥬 Bok choi (shredded fine, folded in at end) | 400 g | 52 | |  |
| 🟣 | 🌰 Sesame seeds (garnish) | 1 tbsp | 52 | |  |
| 🟢 | 🌿 Nori flakes (garnish) | generous | 2 | |  |
| 🟣 | 🌻 Sesame oil (garnish drizzle) | 1 tbsp | — | |  |
| | **Total** | **~4.1 kg** | **~2558** | |  |

*Legend: 🟢 Vegetables · 🟡 Aromatics · 🟠 Spices / Pastes · 🔵 Stock · 🟤 Protein · 🟣 Seasoning*

*Totals are approximate — weight includes any water/stock; removed and at-table items excluded from energy. Est. kcal is per planned amount and is summed in the Total row.*

---

## Timeline

```mermaid
gantt
    dateFormat H:mm
    axisFormat %H:%M
    tickInterval 30minute
    section Ninja
    Load corn + soybeans :ninja-load-corn-soybeans, 0:00, 5m
    High pressure 35 min + release :ninja-high-pressure-35-min-release, 0:05, 118m
    Finish - miso + soybeans + bok choi :ninja-finish-miso-soybeans-bok-cho, 2:11, 7m
    section Wok
    Saute spring onion :wok-saute-spring-onion, 1:40, 10m
    section Blender
    Blend corn :blender-blend-corn, 2:05, 6m
    section Milestones
    Ninja done :milestone, sync-ninja-done, 2:03, 0m
    Blend done :milestone, sync-blend-done, 2:11, 0m
    Ready :milestone, sync-ready, 2:18, 0m
```

---

## Method

> **Note:** Allow 🌽 corn to partially thaw before loading. No soaking needed for 🫘 soybeans. Shred 🥬 bok choi finely (chiffonade the leaves, fine julienne the stems) during the long pressure cook — set aside.

1. Place rack in Ninja. Put 🫘 soybeans in steaming basket and set on rack. Add 🌽 corn, 🍶 Tsuyu, 💧 1800 ml water, 🍄 shiitake powder and 🫚 dried ginger powder. Seal — high pressure, 35 min, natural release.

2. At about 100 minutes (during natural release): slice 🌱 spring onion, keeping white and green parts separate. Sauté white parts in 🌻 sesame oil in wok on low heat, 2–3 min until softened. Set aside.

3. At about 123 minutes (Ninja fully released): lift out basket of 🫘 soybeans and set aside. Blend 🌽 corn completely smooth. Adjust consistency with a splash of cooking liquid if needed.

4. Return blended corn to Ninja on lowest heat. Whisk in 🫗 dashi-soy and 🫙 white miso — taste as you go. Tsuyu has loaded plenty of salt, so add the white miso gradually and taste. Add 🍯 mirin. Do not allow to boil after this point. Stir in sautéed 🌱 spring onion white parts and drained 🫘 soybeans. Finally, fold in shredded 🥬 bok choi — residual heat wilts it in 30–60 seconds; stems retain slight crunch.

5. Serve in bowls. Scatter 🌱 spring onion green parts, 🌰 sesame seeds and 🌿 nori flakes. Drizzle 🌻 sesame oil at the table.

---

## Nutrition

*Total values for the whole recipe. Salt slightly lower than v1 (~11g vs ~12g) because white miso has half the salt of red miso. Energy slightly higher (white miso has more carbs). All other values essentially identical to v1.*

| Macro | Total | Micro | Total |
|:------|------:|:------|------:|
| Energy | 2713 kcal | Iron | 46 mg |
| Protein | 141 g | Calcium | 1177 mg |
| Carbohydrates | 415 g | Zinc | 21 mg |
| — of which sugars | 91 g | Magnesium | 1293 mg |
| Fat | 79 g | Potassium | 9357 mg |
| — of which saturates | 12 g | Vitamin D | 0.0 µg |
| Fibre | 70 g | Vitamin B12 | 0.5 µg |
| Salt | 11 g | Folate | 1780 µg |

---

## Experiment design notes

**Single-variable change from v1:** only the miso is different (white 30g vs red 18g). The 30g vs 18g difference is intentional — it's the equivalent amount for "similar miso presence" given white miso is roughly half as concentrated in salt and flavour intensity.

**Predicted outcomes:**

| Outcome | Interpretation |
|:--------|:---------------|
| Jannes ≥ 7, adults ≥ 8 | **Hypothesis confirmed**: red miso was the issue. Default to white miso for family meals; reserve red miso for solo/adult cooks |
| Jannes ≥ 7, adults drop | Mixed signal — red miso may have boosted adults specifically; need a third data point |
| Jannes stays at 6 | Something else is the issue (bok choi? Tsuyu intensity? salt level?). Next experiment should isolate further |
| Everyone improves | The combined v1 changes (red miso + high Tsuyu) overshot — calibration just needed pulling back |

**Sweetness note:** with white miso reintroducing its natural sweetness and mirin still at 30ml, v2 may read as slightly sweeter than v1. If the soup tastes overly sweet, the next iteration could drop mirin back to 22ml.
