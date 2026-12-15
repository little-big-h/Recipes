# Chili con Hongos v2, low effort [15-12-26] ✴️

*A stripped-back rebuild of [Chili con Hongos](chili-con-hongos.md), which scored **8.68** — the highest full-family average in the project. **The mushrooms leave the pot and become a side**, wok-fried, which is where most of the effort went. **The charred-and-peeled peppers go entirely**, which is where the rest went. What stays is the part that worked: a 60 °C shiitake steep for the guanylate, a real bhuna on the tomato paste, beans with bite, and no heat in the pot.*

**⚠ Designed 2026-12-15 from Holger's brief. NOT YET COOKED.** ✅✅ **Hands-on is 69 minutes, against v1’s 73 for the chili alone.** The 60 °C steep adds 5 minutes of hands-on and about 15 of elapsed time. **Every saving comes from the same move: the water phase goes to an unattended appliance and the hot tool only browns.**

---

## Ingredients

| Type | Ingredient | Planned | Est. kcal | Actual used |
|:----:|:-----------|--------:|----------:|:------------|
| 🟤 | 🫘 Kidney beans, dried *(go in dry)* | 400 g | 1348 | **400 g** |
| 🔵 | 🪵 Frozen shiitake stems *(60 °C steep, **strained out and removed before serving**)* | 150 g | — | |
| 🟡 | 🧅 Onion *(rough-chopped for the bhuna, plus one whole in the bean pot)* | 500 g planned | 190 | **721 g** — 505 g bhuna + 216 g whole |
| 🟡 | 🧄 Garlic *(whole cloves in the bean pot, the rest crushed)* | 40 g planned | 57 | **16 g whole in the beans**; crushed pending |
| 🟣 | 🫒 Olive oil | 15 g planned | 133 | **2 g** |
| 🟠 | 🫛 Brown mustard seed *(popped in the oil first)* 🛒 | 10 g | 51 | **none — absent 2026-12-15** |
| 🟠 | 🌰 Cumin seed *(toasted whole, then ground)* ✅ | 8 g | 30 | **8 g** |
| 🟠 | 🌶️ Paprika *(bloomed in fat)* | 25 g planned | 80 | **15 g** |
| 🟠 | 🥫 Tomato paste | 60 g | 63 | **61 g** |
| 🟢 | 🍅 Whole peeled tomatoes, canned *(hand-crushed)* | 800 g | 200 | **800 g** |
| 🟠 | 🍃 Bay leaf *(ONE, removed before serving)* ❓ | 1 leaf | — | |
| 🟣 | 🍶 White miso *(whisked in off the heat)* ✅ | 40 g | 76 | **40 g** |
| 🟣 | 🧂 Salt | 4 g planned | 0 | **7 g** |
| 🟣 | 🥔 Potato starch *(slaked, stirred in at the end)* | — | 19 | **5 g** |
| 🔵 | 💧 Water *(the 60 °C steep)* | 1000 g | — | |
| | **Pot total** | **~2.9 kg in** | **~2227** | |

### At the table

| Type | Ingredient | Planned | Est. kcal | Actual used |
|:----:|:-----------|--------:|----------:|:------------|
| 🟢 | 🍄 King oyster mushroom *(microwaved, then wok-fried)* | 250 g | 116 | |
| 🟢 | 🍄‍🟫 Fresh shiitake, caps sliced *(microwaved, then wok-fried)* | 250 g | 86 | |
| 🟢 | 🥦 Broccoli *(wok-fried with yellow mustard seed)* | 500 g | 195 | |
| 🟢 | 🍠 Sweet potato *(**peeled**, oiled, baked)* | 800 g planned | 882 | **1653 g raw → 1300 g baked** |
| 🟠 | 🌼 Yellow mustard seed *(popped with the broccoli)* ✅ | 5 g | 25 | |
| 🟣 | 🫗 Soy sauce *(on the mushrooms)* | 20 g | 11 | |
| 🟣 | 🫒 Olive oil *(25 g on the 🍠 as weighed, 10 g for the two wok runs)* | 18 g planned | 159 | **35 g** |
| ⚪ | 🍋 Lime *(squeezed per plate)* | — | — | |
| 🟢 | 🌱 Coriander *(garnish)* | — | — | |
| | **Table total** | **~2.7 kg** | **~2824** | |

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
    Rough-chop onion and garlic :active, prep-rough-chop-onion-and-garlic, 0:45, 10m
    Scrub and oil sweet potatoes :active, prep-scrub-sweet-potatoes, 0:55, 6m
    Blend onion :active, prep-blend-onion, 1:09, 3m
    Cut mushrooms and broccoli :active, prep-cut-mushrooms-and-broccoli, 1:32, 15m
section Microwave
    Soften onion :microwave-soften-onion, 0:55, 14m
    Dry mushrooms :microwave-dry-mushrooms, 2:08, 5m
    Stand uncovered :microwave-stand-uncovered, 2:13, 2m
    Steam broccoli :microwave-steam-broccoli, 2:23, 4m
section Oven
    Bake sweet potatoes 160 C :oven-bake-sweet-potatoes-160, 1:01, 75m
    Finish hot 220 C :oven-finish-hot-220, 2:16, 15m
    Sweet potatoes out :milestone, sync-sweet-potatoes-out, 2:31, 0m
section Instant Pot
    Heat bath to 60 C :instant-pot-heat-bath, 0:00, 10m
    Steep frozen stems 60 C :instant-pot-steep-stems, 0:10, 30m
    Strain and keep liquor :active, instant-pot-strain-liquor, 0:40, 5m
    Beans 6 min HP :instant-pot-beans-6-min-hp, 0:45, 32m
    Beans done :milestone, sync-beans-done, 1:17, 0m
    Simmer lid off :instant-pot-simmer-lid-off, 1:32, 48m
section Stainless wok
    Bhuna onion puree :active, wok-bhuna-onion-puree, 1:12, 12m
    Bhuna paste - 3 deglaze cycles :active, wok-bhuna-paste, 1:24, 8m
    Deglaze into pot :milestone, sync-deglaze-into-pot, 1:32, 0m
section Carbon wok
    Fry mushrooms :active, carbon-wok-fry-mushrooms, 2:15, 8m
    Fry broccoli :active, carbon-wok-fry-broccoli, 2:29, 2m
```

---

## Method

1. **🪵 Shiitake stems — Instant Pot, Sous Vide → Chicken, 60 °C.** **1 L 💧 water, lid on and locked.** ⚠ **Drop the frozen stems in once the bath has reached temperature**, straight from the freezer. Hold **30 min**, stirring at the start and once midway. **Strain, keep the liquor, and the stems are done** — they stay woody through any cook.
2. **🍠 Sweet potatoes — oven, peeled and oiled.** **Spray with ~8 g of 🫒 oil**, dosed by weighing the bottle before and after. Straight onto a bare tray. **160 °C for 75 min, then 220 °C for the last 10–15 min** for colour.
3. **🫘 Beans — Instant Pot.** Beans **straight from the packet, dry**, the strained 🪵 steep liquor, a **whole peeled 🧅 onion**, **2 whole 🧄 garlic cloves**, **1 🍃 bay leaf**. **6 min high pressure, natural release.** ⚠ **Stir before sealing** — solids settle on the base and scorch.
4. **🧅 Onion — microwave first.** Rough-chop the onion (it is going in the blender), into a covered bowl with a pinch of 🧂 salt, **microwave 11–14 min for 505 g**, stirring once, until properly translucent. **Blend to a purée with all its liquor.**
5. **Base — small STAINLESS wok.** 🫒 Oil in, **🧅 onion purée in, bhuna'd to deep gold** — fry → it catches → splash water → scrape the fond up → repeat, **about 8 min**. 🧄 Garlic the last minute only.
6. **Spices.** 🌰 Ground toasted cumin, then **🌶️ paprika 20–30 seconds on lowered heat** — ⚠ **have the 🍅 tomatoes open first, it scorches fast**. 🥫 Tomato paste in, fried until **a brown film forms on the wok**. **Splash in a spoon of the 🍅 crushed tomatoes, scrape the film up, let it catch again — 3 cycles, ~6 min.** **Deglaze and tip the lot into the Instant Pot.**
7. **Simmer — Instant Pot, Sauté, lid off.** ⚠ **Reserve ~200 ml of bean liquid first.** Fish the boiled 🧅 onion out, blend it with a ladle of bean liquid, stir back in. Then 🍅 hand-crushed tomatoes and the 🫘 beans **with all their liquid**. **Simmer until no free water pools on the surface — about 45 min.**
8. **🍄 Mushrooms — microwave first, then the big CARBON STEEL wok.** 🍄 King oyster and 🍄‍🟫 fresh shiitake caps, **covered, 100%, about 5 min for 500 g.** **Drain and keep the liquid.** Spread on a rack **1–2 min uncovered** to dry the cut faces. Then oil the wok, mushrooms in, **toss once to redistribute and then leave them still** — the water phase is already done, so the wok is browning only. **🫗 Soy sauce goes in the small wok**, with the drained liquid reduced back into it; transfer the browned mushrooms across at the end.
9. **🥦 Broccoli — microwave, then the same wok.** Covered with **one tablespoon of water**, about 4 min. **🌼 Yellow mustard seed popped in the wok**, broccoli through for **2 min**, still bright and squeaky.
10. **Finish.** 🍶 Miso and 🧂 salt **off the heat**. Rest 5 min.
11. **Table.** 🍠 Sweet potatoes split open, 🍄 mushrooms and 🥦 broccoli in their own bowls. 🍋 Lime, 🌱 coriander, chilli for the adults.

---

## Nutrition

| Macro | Pot | Micro | Pot |
|:------|----:|:------|----:|
| Energy | 2132 kcal | Iron | 42.4 mg |
| Protein | 120 g | Calcium | 809 mg |
| Carbohydrates | 402 g | Zinc | 16.2 mg |
| — of which sugars | 89.3 g | Magnesium | 843 mg |
| Fat | 15.0 g | Potassium | 9586 mg |
| — of which saturates | 1.7 g | Vitamin D | 0.0 µg |
| Fibre | 96.5 g | Vitamin B12 | 0.0 µg |
| Salt | 12.4 g | Folate | 1770 µg |

*⚠⚠ **AS COOKED 2026-12-15.** `totalServingSize` is **2615 g** — **3480 g gross in inner pot B, the heavier one at 865 g.** Per 100 g of finished chili that is **81.5 kcal**, and a sixth of the pot is **436 g at 355 kcal**. ⚠ **The ingredient rows sum to 2098 g, which is NOT comparable**: the ~1 L shiitake steep liquor is not a row, the beans are counted dry, and ~200 ml of bean liquid was reserved out. ⚠ **One row is still unweighed** — the crushed 🧄 garlic for the wok, carried at the planned 30 g beside the 16 g weighed into the beans. Computed locally by `tools/js`; **nothing independent confirms it.** **USDA-derived, not FoodNoms-verified.***

*FoodNoms collections: **Chili con Hongos v2, low effort [15-12-26] ✴️** (the pot) and **Chili con Hongos v2 sides [15-12-26] ✴️**, both in `examples/`, written by `cli.js build` and read back to confirm they decode. ⚠⚠ **Neither has a `BuildFoodNomsRecipe` link: both were requested with `Accept: application/json` on 2026-12-15 and both returned HTTP 400** — the sparse-column rule, where rows declaring different nutrient-name sets are rejected, which v1 of this dish hits too. **The local files are the artifacts.** ⚠ The sides’ `totalServingSize` of 2250 g is an **estimate**: only the 🍠 sweet potato’s cooked mass is measured, at 1300 g, and the mushrooms and 🥦 broccoli are carried at raw weights.*

### At the table, whole batch

| Component | Planned | Energy | Protein | Carb | Fibre |
|:----------|--------:|-------:|--------:|-----:|------:|
| 🍄 King oyster | 250 g | 116 kcal | 7.5 g | 22.0 g | 6.3 g |
| 🍄‍🟫 Fresh shiitake | 250 g | 86 kcal | 5.7 g | 17.0 g | 6.3 g |
| 🥦 Broccoli | 500 g | 195 kcal | 16.6 g | 32.9 g | 13.0 g |
| 🍠 Sweet potato, peeled | **1653 g raw** | 2083 kcal | 19.8 g | 521 g | 36.4 g |
| 🌼 Yellow mustard seed + 🫗 soy + 🫒 oil | 35 g | 124 kcal | 1.2 g | 1.9 g | 0.9 g |
| **Table total** | **2713 g raw** | **2824 kcal** | **47.2 g** | **593 g** | **62.9 g** |

*⚠⚠ **The peeled and unpeeled satsumaimo rows in `../../tools/ingredient-map.json` are NOT a clean pair, and their micronutrients should not be differenced.** Energy and carbohydrate track as you would expect — 127 against 126 kcal, 33.1 against 31.5 g — but **vitamin C reads 25 mg unpeeled against 3.6 peeled**, an 85% collapse that peeling cannot cause, since the vitamin is through the flesh rather than in the skin, and **potassium goes UP on peeling, 380 to 510**. Two rows from different sources, not one measurement taken twice. **Macros from the difference are usable; micros are not.** Flagged 2026-12-15, in the same spirit as the `baseAmount` and FNDDS-kidney-bean defects already on file.*

*⚠ **Losing the dried caps took the pot’s only vitamin D with them** — 1.2 µg to zero. Dried shiitake is UV-exposed and carries it; fresh is not, in any meaningful quantity. At 1.2 µg it was never a source worth defending, but the row moves and the file should say why.*

*⚠⚠ **Pot and table together come to 159 g of fibre**, which would be **the project record** — v1 held it at 133 g and the mushroom bowls at 130 g. That is **25 g a serving over six**. Worth knowing before anyone has a second plate.*

*✅ **The table components are costed separately on purpose.** Each plate takes a different combination, so folding 800 g of sweet potato into the chili collection would make a bowl of chili impossible to log on its own.*

---

## Design notes

**🌊 The kombu is dropped rather than bought, and the miso replaces it.** Holger's plan opened with a kombu-and-shiitake soak. ⚠⚠ **`../../docs/PANTRY.md` has kombu as 🛒 absent, confirmed 2026-10-01** — never restocked after the move. ✅ **The entry also says what kombu is uniquely for: it is "the only salt-free glutamate source in this kitchen's repertoire".** That property matters when salt is the binding constraint, and here it is not. **40 g of white miso supplies the same glutamate**, is confirmed in stock, and was in the 8.68 cook already. The 🪵 shiitake carries the guanylate either way, which is the half that multiplies.

**🥦 The broccoli on the side reverses a call made on 2026-12-08, and that is recorded here so it is a choice rather than a drift.** [`corn-kidney-bean-roasted-broccoli-soup.md`](../soups/corn-kidney-bean-roasted-broccoli-soup.md) states: *"THE BROCCOLI GOES IN THE POT, AND THE REASON OVERRIDES THE COOKING ARGUMENT: in the bowls, the children can leave it."* ✅ **The cooking evidence favours this version** — separate cooking runs ~1.4% loss against ~20%, and simmered broccoli greys and turns sulfurous. ⚠ **The compliance argument has not gone away**, and this design answers it from the other side: **the broccoli is seasoned to be worth eating** rather than relied on to be unavoidable.

**🫛 The brown mustard is out of the pot, because there is none in the kitchen (2026-12-15).** ⚠⚠ **Yellow is a poor stand-in for THIS job, which is why it was dropped rather than swapped.** The pot's mustard was there to be **popped in oil and then simmered for 45 minutes**, so that the pungency is destroyed and a **nutty, faintly bitter depth** is what survives. ✅ **Brown and black seed do that; yellow does not.** Their heat chemistries differ: brown carries **sinigrin**, whose product is volatile allyl isothiocyanate — sharp, nasal, and gone with heat — while yellow carries **sinalbin**, whose product is **non-volatile**, so it gives a flatter, more persistent mouth-bitterness that a long simmer does **not** cook away. ⚠ **And the texture is against it**: yellow seeds are larger and harder, pop far less, and stay as discrete firm specks through 45 minutes of simmering. **In a pot for five, two of whom are texture-sensitive, that is a real objection rather than a theoretical one.** ✅✅ **Yellow stays where it was always right — on the 🥦 broccoli**, popped seconds before the florets, where the job is to be aromatic rather than to be cooked out, and where mustard and brassica share the glucosinolate chemistry. ⚠ **Nothing load-bearing is lost.** The depth in this pot is the onion bhuna, the paste bhuna, the 🍶 miso and the 🪵 steep liquor; the mustard was an addition, not a foundation. **Put 10 g of brown back when there is some, in the same place.**

**🌼🫛 Two mustards, two jobs, and the timing decides which.** Mustard pungency comes from glucosinolates meeting **myrosinase**, which needs water and is **destroyed by heat**. ✅ **In the pot, brown seed popped in oil at the very start and then simmered for 45 minutes keeps none of its bite** — what survives is a nutty, faintly bitter depth. **That is the point: flavour without heat**, which is what a pot shared with Jannes and Lara needs. ✅ **On the broccoli it does the opposite job**: popped in the wok seconds before the florets, it stays aromatic. ✅✅ **Mustard and broccoli are the same botanical family and share the glucosinolate chemistry, so it reinforces rather than clashes.** ⚠ **10 g in a ~2.5 kg pot is restrained on purpose** — Lara's cauliflower curry used 29 g, and here mustard is a supporting note rather than the theme.

**🧅 The onion is microwaved and blended rather than sautéed, and that is the project's own shortcut rather than a new one.** Holger's call, 2026-12-15: the 15-minute sauté was the most labour-intensive step in v1. ✅ `../../docs/TECHNIQUES.md` records the route under *Microwave-and-blend onion shortcut* — microwave to soften and drive off water, blend to a purée, and **the purée then browns much faster because it is pre-softened, partly dehydrated and all surface area.** ✅✅ **It keeps the Maillard, which is the point.** The alternative considered was roasting the onion on a tray at 160 °C beside the sweet potatoes, which saves twice as much hands-on and costs nothing in oven time — **but that is the *caramelise* route, not the *bhuna* route**, and the same file draws the distinction: low-and-slow gives sweet and jammy where frying gives savoury and roasty. **In a pot carrying 800 g of tomatoes and no chilli, the browned onion and the paste are the only two Maillard sources**, so the sweeter base was judged the riskier change. ✅ **A second saving falls out of it: the chop can be rough**, since everything goes through the blender. ⚠ **Keep the liquor** — it blends in, and nothing is discarded. ⚠ The oven-tray version remains a reasonable experiment if the brief ever becomes least-work-wins, and it is cheap to try.

**📻 Both sides are microwaved before they are fried, and the lid is on for both — for different reasons.** Holger's call, 2026-12-15. ✅ **For the 🥦 broccoli it is the cooking**: `../../docs/TECHNIQUES.md` measures **microwaved, covered, one tablespoon of water at 1.4% loss**, the lowest of any method on file, and the wok afterwards only carries the popped mustard seed. ⚠ **A tablespoon, not more** — past that it boils rather than steams, which leaches minerals and softens the surface. ✅✅ **For the 🍄 king oyster it is phase 1 of two**: the microwave does the water and the wok does nothing but brown. ⚠⚠ **Covered, counter-intuitively, even though the goal is a dry surface.** A microwave heats volumetrically and drives moisture from the centre outward, so uncovered it dehydrates the body of the piece and gives something leathery throughout, and it is slower — every gram evaporated costs 2.26 kJ. **The surface drying belongs in a 1–2 minute uncovered stand on a rack afterwards**, where only the exposed face loses water. ⚠⚠ **A covered microwave loses only 1–2%, so the water is all still in there, hot and mobile — drain it, and keep what you drain.** Pouring it away is the mushroom-drippings mistake in another form, and the file records it being missed once already, on 2026-11-26. ⚠⚠⚠ **The pre-dry changes how the wok is worked**: it skips the water phase, so the cook starts **at** the browning phase, which is the one where tossing is wrong. **Toss once to redistribute, then let them sit still against the metal** — the surface only reaches 140–150 °C while it is touching the base.

**🪵 The shiitake changed source mid-design, and it brings the 60 °C steep back with it.** The dried caps this recipe was built on **were infested with storage mites and thrown out (2026-12-15)**, leaving frozen stems and fresh caps. ⚠⚠ **Those are not interchangeable with dried, and the difference is enzymatic.** **Drying IS the enzymatic step** — the mushroom's own ribonuclease converts RNA to 5′-GMP as it dries, which is why dried shiitake is so much more savoury than fresh rather than merely more concentrated. **Dried therefore needs no hold and can go straight into a cold pot.** ⚠⚠⚠ **Frozen stems carry no such stock, and a pot climbing from cold actively destroys what little there is**: phosphomonoesterase breaks 5′-GMP down at **40–50 °C** and ribonuclease builds it at **60–70 °C**, so the climb is spent in the destructive band before pressure overshoots to ~115 °C. **Holding at 60 °C for 30 minutes is what makes the guanylate**, and it is the same method as the three-mushroom dashi. ⚠ **Two real costs.** The Instant Pot does the steep and then the beans, so the whole schedule moves back about **15 minutes**, and the stems are **strained out and discarded** — reversing the one thing the dried-cap version was best at, which was that nothing was thrown away. **They stay woody through any cook and will not blend smooth**, so there is no way to eat them. ✅ **The liquor carries the guanylate, which is the part that matters**, and observation 62's glutamate pairing is intact through the 🍅 tomatoes and the 🍶 miso. ⚠ **The 🍄‍🟫 fresh caps are for the side, not the pot** — fresh shiitake has little GMP for the same reason, so it is there for flavour and texture rather than as the umami lever.

**🐛 Why the dried caps were thrown out: almost certainly MOULD MITES, and the fix is humidity rather than packaging.** ⚠⚠ **An earlier version of this note proposed cigarette beetle (*Lasioderma serricorne*) or *Dacne picta*, and both are RETRACTED on one measurement: Holger put the insects at about 0.5 mm, and both of those beetles are 2–3 mm.** At half a millimetre the realistic identification is an astigmatid storage mite — **mould mite (*Tyrophagus putrescentiae*)** or grain mite (*Acarus siro*), which run 0.3–0.7 mm, look like pale dust that moves, and have **dried mushrooms as a documented host**. ✅✅ **That inverts the remedy.** Beetles bore through packaging, so a better seal buys nothing against them; **mites are a moisture problem** — they feed on fungal growth and need the air around them above roughly 60% relative humidity. **Their presence is itself evidence the caps had taken up water.** ✅ **So the controls are: tight screw-lid containers, relative humidity held under 60%, and the fridge or freezer for dried fungi in this climate** — Singapore makes a cupboard a plausible 70%+ even with the flat climate-controlled. ⚠ **Freezing kills them but does not prevent recurrence** if the humidity stays up. ⚠⚠ **The cupboard is still worth checking, but for a different reason than the beetle theory gave**: not because something burrowed from pack to pack, but because everything in there shares the same damp air. ✅ **Throwing them out was right** — mite-contaminated food is a documented cause of allergic reaction, and washing does not undo it.

**⚠⚠ 1068 g WENT ON ONE TRAY, WHICH IS WELL PAST THIS PROJECT’S CROWDING FIGURE — AND WHETHER THAT MATTERS DEPENDS ENTIRELY ON WHETHER THEY ARE CUT.** The quiche records **760 g of squash crowded onto one tray steaming rather than roasting**, and 1068 g is a third more again. ✅ **But the squash soup already settled the principle: the 700–800 g single-layer figure is a proxy for FOOTPRINT, and it holds only because dice lying flat take tray area in proportion to mass.** **Whole or halved sweet potatoes are discrete objects with air around them, and 1068 g of those is fine.** ⚠ **Cut into pieces that touch, it is not** — and the trapped steam would cost exactly the browning the oil was added to buy. **The test is whether anything is touching.** ⚠ **Oil as weighed was 25 g** — see the note below.

**🫒 25 g of oil on the sweet potatoes is 1.51 g per 100 g — and an earlier version of this note said 2.34, which was wrong.** The error was arithmetic: 25 g was divided by **1068 g**, a mistaken net reading of the tray weighing, rather than the **1653 g** of peeled potato that actually went in. ✅✅ **It changes the verdict.** At 2.34 g/100 g this bake was called confounded past use as a measurement; **at 1.51 it is only half again the roasting row’s calibration**, and the two effects pull in opposite directions — **peeling raises the loss, extra oil lowers it by forming the crust sooner.** **So the 4.4-point gap over the formula is a conservative floor rather than an uninterpretable number**, and it went into `../../docs/TECHNIQUES.md` as the project’s first peeled roasting figure.

**🍠 Peeled, so the bake changes shape: oiled, and finished hot.** ⚠ **The peeling happened before this file caught up**, so the skin is no longer available to hold the moisture in. ✅ **Oiling is the right response, and the mechanism is worth stating correctly**: a thin oil film does slow evaporation a little, but **its larger contribution is heat transfer** — it lets the surface reach browning temperature and form a crust, and **the crust is the actual moisture barrier.** The oil buys the barrier rather than being one. ⚠⚠ **Which is why 160 °C alone will not deliver the browning.** A moist surface sits near 140–150 °C at best in a 160 °C oven, and caramelising the maltose the slow bake is making needs more than that. **So: 160 °C for 75 minutes for the beta-amylase, then 220 °C for the last 10–15 for colour.** ✅ **That two-stage shape is the project's own**, recorded against fennel: *"For deeper colour give it 220 °C for the last 5–10 min rather than running hot throughout, which chars the edges before the core softens."* ✅ **Dose is ~1 g of oil per 100 g**, the figure the roasting row uses, so **8 g on 800 g** — sprayed and weighed before and after on the 0.1 g scale, which is this kitchen's method and qualifies for uncertainty tier 0. ⚠⚠ **This produces the project’s first PEELED roasting figure, and the roasting row covers skin-on roots only.** They go on **ceramic tray B**, the designated 🍠 tray, weighed today at **585 g** against the stored 584 — **use the fresh reading**, per the stored-tare rule. **As weighed it is 1068 g, not the 800 g planned** — 1653 g gross less the 585 g tare. **At that load the formula predicts 19.7%, so 858 g out, and a peeled root should beat that**, since the skin is the barrier every measurement behind the formula had. ⚠ **The last prediction of this shape was wrong in the opposite direction** — beetroot was forecast at high-teens and came in at **33.0%** — so that is a direction, not a number. ✅✅ **Settled: 1653 g raw peeled → 1300 g baked, a 21.4% loss against the formula’s 17.0%.** The prediction held — peeled lost more — and by 4.4 points.

**🥔 5 g of potato starch went in, and this project has a recorded rule against that starch in this exact situation.** The Zwiebelkuchen note states it plainly: potato starch **"peaks fast and then thins under prolonged heat, where corn starch holds… In a stovetop sauce held at a simmer it would matter a great deal."** The beetroot soup says the same from the other side — *"cornflour, not potato starch"*. ⚠⚠ **This pot is a stovetop sauce held at a simmer AND it is acidic**, carrying 800 g of tomatoes, and acid accelerates starch breakdown independently of heat. **Both failure conditions are present at once.** ✅ **The fix costs nothing and is about ordering rather than ingredient**: thicken at the very end and stop simmering once it is in. Held at a simmer afterwards it will thicken, peak, and thin back out, and the second pass cannot be undone by adding more. ⚠ **Dose is light in any case** — 5 g in roughly 2.5 kg is 0.2%, and potato starch thickens about **1.3× as hard per gram as cornflour**, so it is worth about 6.5 g of cornflour: a nudge to the body, not a thickening. ⚠ **Slake it in cold water first**; dropped in dry it lumps. ✅ Costed against SR Legacy **cornstarch**, as the Zwiebelkuchen does, since no USDA potato starch record exists.

**🫒 2 g of oil for the whole bhuna, which is below even this project's lean figure — and the deglaze method is what makes it work.** `../../docs/TECHNIQUES.md` → Bhuna is written for exactly this: *"at the project's ~3 g oil you never get that clean oil-release — so the masala sticks, and the temptation is to pull it early (→ raw, flat). Instead, reach the same depth by deglazing."* ⚠⚠ **Two consequences follow, and both are about reading the pan rather than timing it.** **The "fat separates" done-signal will never appear**, so waiting for it means overcooking; and **the purée WILL stick**, which is the method working rather than failing. ✅ **The rhythm is the technique: fry → it catches → splash in water → scrape the fond up → let it catch again, three to five times.** Each cycle deposits and redissolves a layer of browning, and it is burn-proof, because the fond never sits dry and dark long enough to scorch. ⚠ **505 g of purée in 2 g of oil will catch fast and often** — keep water to hand and expect more cycles than the eight-minute bar suggests. ✅✅ **This is also why the pot lands at 15 g of fat across 2.9 kg**, which is the leanest main in the project by some distance.

**⚠⚠ As cooked the pot is MUCH more lightly spiced than designed: 15 g of paprika against 25, and no mustard at all.** Spice in the pot is now **8 g of cumin and 15 g of paprika in roughly 2.9 kg**. ✅ **The depth is unaffected** — it comes from the onion bhuna, the paste bhuna, the 🍶 miso and the 🪵 steep liquor, all intact. ⚠⚠ **What is affected is the colour and the sweet-pepper body**, since paprika is the stand-in for the Mexican chiles this kitchen cannot get and is the only thing supplying that. **At 60% of the planned dose, expect a browner, more tomato-led pot than the design intended.** ⚠ **Taste it before the 🍶 miso goes in**, which is the last point where more paprika can still be bloomed into a spoonful of hot fat and stirred through rather than going in raw.

**🌶️ Paprika carries the colour and no heat, which is deliberate.** No Mexican dried chiles exist in this kitchen and nothing in the pantry substitutes for the sweet, raisiny depth of ancho or guajillo. ⚠⚠ **The v1 cook came in near heatless — 26 g of gochujang carried about 2 g of chilli powder — and scored the highest full-family average in the project.** ✅ So mildness in the pot is now an argued position rather than an accident. **Heat goes on the table.** ⚠ **Bloom paprika in fat and get the tomatoes in quickly**: the red is **capsanthin**, a carotenoid that dry heat degrades to brown, so dry-toasting destroys the one thing it is there for.

**❌ Smoked paprika, cocoa and cinnamon stay out.** All three would supply the missing chile depth, and all three were cut from Lara's dislike list when v1 was designed. `PANTRY.md` still carries smoked paprika with a standing Lara flag.

**🍠 Slow-baking the sweet potatoes is sweeter, not just softer.** **Beta-amylase converts starch to maltose and works at roughly 50–75 °C**, so a long bake holds the flesh inside that band far longer than a hot one does. **160 °C for 90 minutes rather than 220 °C for 45.** ⚠ It is hands-off either way, so the slow version costs oven time and nothing else. ⚠ **Nothing on file about this yet** — it is a mechanism, not a measurement, and the first cook should say whether it reads as sweeter.

**🍄 The mushrooms are the effort saving, and the sear rules come from the wok work.** ✅ **Oil the pan early and the mushrooms late** — dry mushroom drinks oil like a sponge, and the fat is gone before browning needs it. ✅ **Leave them still until the crust forms**; stuck mushroom releases itself once it browns, and pulling early tears the face off and leaves it to burn. ⚠⚠ **Soy sauce goes in the small stainless wok, never the big seasoned one** — it clings to the seasoning and burns, which is why the browned mushrooms transfer across rather than the sauce coming to them.

**🫘 Beans at 6 minutes, for bite.** Below Nussinow's 12–15 unsoaked band, and chosen deliberately: the v1 cook at this setting produced the project's best-scoring dish. ✅ **The acid holds the texture where the release leaves it** — the beans then simmer in 800 g of tomatoes, and acid stalls pectin solubilising, so they will not soften further.

**⏱ THE EFFORT FIGURES ARE SUMMED FROM THE CHART, NOT ASSERTED — AND THEY MOVED THREE TIMES WHILE THIS FILE WAS WRITTEN.** The first draft claimed 45 minutes against v1's 73; summing the `:active` bars gave **84**. Microwaving and blending the onion brought it to **75**. Microwaving both sides before frying them brought it to **62**, and returning the 60 °C shiitake steep to **64**. **As actually weighed on the night it is 69**, because 721 g of onion is 44% more than planned and both the microwave and the bhuna scale with it. ✅✅ **The chili is 33 minutes and the three sides 31**, against v1's 73 for the chili alone. ✅ **The pattern behind all of it is the same**: give the water phase to an unattended appliance and leave the hot tool doing only what needs a cook standing there. The onion softens in the microwave and is blended; the 🍄 king oyster gives up its water in the microwave so the wok only browns; the 🥦 broccoli cooks in the microwave so the wok only carries the mustard seed. ⚠ v1 spent roughly **8 minutes of hands-on peeling peppers** (43 elapsed) and **19 cutting mushroom batons**; both are gone. ⚠ **What is left is mostly knife work** — 15 minutes cutting the mushrooms and broccoli and 8 on the aromatics — which is the floor for this many components.

---

## Cook log

**Cooked 2026-12-15.** Every ingredient weighed except the crushed 🧄 garlic for the wok.

**Ratings so far — Anja 8.5, Julina 9.2, Holger 8.7.** ⚠ **Lara and Jannes have not rated**, so there is no family average yet.

✅✅ **Like-for-like against v1 on the three who have rated both: 9.07 → 8.80, down 0.27.** ⚠⚠ **Almost all of it is Anja, down a full point from 9.5 to 8.5**; Julina rose 0.2 and Holger was identical. ⚠ Her v1 9.5 was an **adjusted plate**, scored after salt and lime, which softens the gap slightly.

⚠⚠ **What this pot lost between versions is large, and it is not the technique.** Gone: **450 g of charred and peeled red pepper**, **696 g of king oyster** (both now sides), **gochugaru down to 15 g of paprika**, **the brown mustard entirely**, and **oil down to 2 g in the whole bhuna**. What is left in the pot is beans, tomatoes, onion and the steep liquor. ✅ **The onion bhuna, the paste bhuna and the 🍶 miso survived and the 60 °C steep came back**, so the depth held — what went is the **sweetness, smoke and body** the peppers and mushrooms were supplying.

⚠ **Too many changes at once to attribute the drop.** **If there is a v3, the charred peppers are the cheapest thing to put back** — about 8 minutes of hands-on, and the largest deletion by mass.

**Departures from plan, all weighed:** onion **721 g** against 500 · paprika **15 g** against 25 · oil **2 g** against 15 · **no brown mustard** · salt **7 g** against 4 · **5 g potato starch** added · sweet potato **1653 g** against 800.
