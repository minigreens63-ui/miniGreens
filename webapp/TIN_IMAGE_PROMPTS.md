# Tea tin image prompts: new 35-blend range

Prompts for generating the product image of each new Mini Greens tea tin, matched to the
existing Rose Hibiscus Ruby tin (kraft-paper cylinder, gold lid and base, botanical
illustration, brewed cup, four icon badges).

## How to use

- **Model:** `kling-image-v3_0` (or Krea / any image model) · **Aspect:** `1:1` (card/PDP) · **Resolution:** `2k` · **Count:** 1
- Paste the **shared style block** first, then the **blend line**, so all 35 look like one set.
- Generate **one image first** and check it (tin shape, logo, spelling) before the rest.
- AI models often garble small text. If a label comes out wrong, regenerate or fix the label in
  Canva/Photoshop. The tin name and "MINI GREENS COMPANY" are the lines to check.
- Save as `webapp/public/images/tea/blends/<slug>.webp`, then add
  `"<slug>": "/images/tea/blends/<slug>.webp"` to `LOCAL_IMAGE_BY_SLUG` in `lib/productImages.ts`.
  Until then the shop shows a leaf placeholder. Use a **new filename** when re-generating
  (next/image caches by URL).
- Optional second pass for a transparent cutout: run the tin through background removal.

## Claims reminder

Per the workbook's development notes: no cure/treatment wording on packaging (cough, stress,
infection, immunity disorders, digestion). The four badges below are flavour/occasion words only.
Panikoorka and sarvasugandhi identities must be confirmed with a botanist/supplier before
final artwork, since the botanical drawings must show the right plant.

---

## Shared style block (paste before every blend line)

```
Premium e-commerce hero photograph of a single cylindrical tea tin standing upright, centred,
shot at a slight three-quarter angle, 85mm lens, soft warm natural window light from the
upper left with gentle leaf-shadow dapples on the surface. The tin is wrapped in natural
kraft-paper with a subtle fibre texture, with a polished brushed-gold metal lid rim and
base. Top of the label: a small leaf icon above the wordmark "MINI GREENS COMPANY" in dark
green serif capitals. Below it, the blend name in large bold serif lettering. Under the
name, the tagline "A little green. A better ritual." in small dark green script. Around the
label edges: hand-painted botanical illustration of the blend's ingredients and fine
microgreen tendrils framing the artwork. In the lower middle of the label: an illustrated
glass cup of brewed tea with a pyramid tea bag. At the bottom: a row of four small circular
line-icon badges with tiny captions, and a dark-green pill reading "10 TEA BAGS". Styled
surroundings on a warm cream-beige surface: scattered fresh microgreens, a small wooden
bowl of microgreens, a folded linen cloth, and a real glass cup of the brewed tea at the
side, softly out of focus. Rich natural colour, crisp focus on the tin, shallow depth of
field, sunlit, airy, premium organic feel. Spell every word on the label exactly as given.
No people, no hands, no extra logos, no watermark.
```

---

## Blend lines

Each block: **Save as** filename, then the line to paste after the style block.

### 1. Immunity Shield  ·  Immunity & Wellness

**Save as:** `immunity-shield.webp`  ·  **Ingredients:** Mint, Broccoli microgreens, Guava leaves

```
The label name reads "Immunity Shield" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh leaf green with warm gold. The painted botanical illustration around the label shows fresh bright-green mint sprigs, tiny broccoli microgreens with pale stems and deep green leaves and glossy veined guava leaves.
The illustrated cup in the middle of the label holds a clear glass cup of pale golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: everyday wellness and antioxidant-rich ingredients.
```

### 2. Herbal Defence  ·  Immunity & Wellness

**Save as:** `herbal-defence.webp`  ·  **Ingredients:** Panikoorka, Guava leaves

```
The label name reads "Herbal Defence" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh leaf green with warm gold. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and glossy veined guava leaves.
The illustrated cup in the middle of the label holds a clear glass cup of pale golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: traditional herbal infusion.
```

### 3. Daily Immunity Glow  ·  Immunity & Wellness

**Save as:** `daily-immunity-glow.webp`  ·  **Ingredients:** Mint, Lemon leaves, Broccoli microgreens

```
The label name reads "Daily Immunity Glow" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh leaf green with warm gold. The painted botanical illustration around the label shows fresh bright-green mint sprigs, glossy dark-green lemon leaves with a couple of lemon slices and tiny broccoli microgreens with pale stems and deep green leaves.
The illustrated cup in the middle of the label holds a clear glass cup of pale golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: daily wellness ritual.
```

### 4. Green Vitality  ·  Immunity & Wellness

**Save as:** `green-vitality.webp`  ·  **Ingredients:** Sarvasugandhi, Sunflower microgreens

```
The label name reads "Green Vitality" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh leaf green with warm gold. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of pale golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: green nutrition-inspired infusion.
```

### 5. Nature's Wellness  ·  Immunity & Wellness

**Save as:** `natures-wellness.webp`  ·  **Ingredients:** Panikoorka, Lemon leaves, Guava leaves

```
The label name reads "Nature's Wellness" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh leaf green with warm gold. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves, glossy dark-green lemon leaves with a couple of lemon slices and glossy veined guava leaves.
The illustrated cup in the middle of the label holds a clear glass cup of pale golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: traditional botanical blend.
```

### 6. Green Defence Plus  ·  Immunity & Wellness

**Save as:** `green-defence-plus.webp`  ·  **Ingredients:** Mint, Broccoli microgreens

```
The label name reads "Green Defence Plus" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh leaf green with warm gold. The painted botanical illustration around the label shows fresh bright-green mint sprigs and tiny broccoli microgreens with pale stems and deep green leaves.
The illustrated cup in the middle of the label holds a clear glass cup of pale golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: simple green wellness infusion.
```

### 7. Throat Comfort  ·  Cough & Throat Comfort

**Save as:** `throat-comfort.webp`  ·  **Ingredients:** Panikoorka, Mint

```
The label name reads "Throat Comfort" in large bold serif lettering, set over two lines if needed.
Label colour accents: soft amber and sage green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and fresh bright-green mint sprigs.
The illustrated cup in the middle of the label holds a clear glass cup of warm amber-green brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: traditional herbal drink for throat comfort.
```

### 8. Herbal Breathe  ·  Cough & Throat Comfort

**Save as:** `herbal-breathe.webp`  ·  **Ingredients:** Sarvasugandhi, Lemon leaves

```
The label name reads "Herbal Breathe" in large bold serif lettering, set over two lines if needed.
Label colour accents: soft amber and sage green. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of warm amber-green brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: aromatic herbal infusion.
```

### 9. Fresh Throat  ·  Cough & Throat Comfort

**Save as:** `fresh-throat.webp`  ·  **Ingredients:** Mint, Guava leaves

```
The label name reads "Fresh Throat" in large bold serif lettering, set over two lines if needed.
Label colour accents: soft amber and sage green. The painted botanical illustration around the label shows fresh bright-green mint sprigs and glossy veined guava leaves.
The illustrated cup in the middle of the label holds a clear glass cup of warm amber-green brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: refreshing botanical drink.
```

### 10. Seasonal Comfort  ·  Cough & Throat Comfort

**Save as:** `seasonal-comfort.webp`  ·  **Ingredients:** Panikoorka, Guava leaves, Mint

```
The label name reads "Seasonal Comfort" in large bold serif lettering, set over two lines if needed.
Label colour accents: soft amber and sage green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves, glossy veined guava leaves and fresh bright-green mint sprigs.
The illustrated cup in the middle of the label holds a clear glass cup of warm amber-green brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: traditional seasonal wellness blend.
```

### 11. Winter Wellness  ·  Cough & Throat Comfort

**Save as:** `winter-wellness.webp`  ·  **Ingredients:** Sarvasugandhi, Bay leaves

```
The label name reads "Winter Wellness" in large bold serif lettering, set over two lines if needed.
Label colour accents: soft amber and sage green. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and long olive-green bay leaves.
The illustrated cup in the middle of the label holds a clear glass cup of warm amber-green brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: warming, aromatic herbal infusion.
```

### 12. Stress Less  ·  Stress & Relaxation

**Save as:** `stress-less.webp`  ·  **Ingredients:** Mint, Sunflower microgreens

```
The label name reads "Stress Less" in large bold serif lettering, set over two lines if needed.
Label colour accents: calm teal-sage and cream. The painted botanical illustration around the label shows fresh bright-green mint sprigs and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of soft green-gold brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: refreshing break from a busy day.
```

### 13. Mindful Moments  ·  Stress & Relaxation

**Save as:** `mindful-moments.webp`  ·  **Ingredients:** Sarvasugandhi, Lemon leaves

```
The label name reads "Mindful Moments" in large bold serif lettering, set over two lines if needed.
Label colour accents: calm teal-sage and cream. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of soft green-gold brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: aromatic relaxation ritual.
```

### 14. Calm & Fresh  ·  Stress & Relaxation

**Save as:** `calm-and-fresh.webp`  ·  **Ingredients:** Mint, Guava leaves, Sunflower microgreens

```
The label name reads "Calm & Fresh" in large bold serif lettering, set over two lines if needed.
Label colour accents: calm teal-sage and cream. The painted botanical illustration around the label shows fresh bright-green mint sprigs, glossy veined guava leaves and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of soft green-gold brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: gentle daily refreshment.
```

### 15. Peaceful Pause  ·  Stress & Relaxation

**Save as:** `peaceful-pause.webp`  ·  **Ingredients:** Panikoorka, Mint, Lemon leaves

```
The label name reads "Peaceful Pause" in large bold serif lettering, set over two lines if needed.
Label colour accents: calm teal-sage and cream. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves, fresh bright-green mint sprigs and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of soft green-gold brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: refreshing evening ritual.
```

### 16. Evening Harmony  ·  Stress & Relaxation

**Save as:** `evening-harmony.webp`  ·  **Ingredients:** Sarvasugandhi, Bay leaves

```
The label name reads "Evening Harmony" in large bold serif lettering, set over two lines if needed.
Label colour accents: calm teal-sage and cream. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and long olive-green bay leaves.
The illustrated cup in the middle of the label holds a clear glass cup of soft green-gold brewed tea with gentle steam with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: aromatic evening infusion.
```

### 17. Daily Green Nutrition  ·  Daily Nutrition

**Save as:** `daily-green-nutrition.webp`  ·  **Ingredients:** Mint, Broccoli microgreens, Sunflower microgreens

```
The label name reads "Daily Green Nutrition" in large bold serif lettering, set over two lines if needed.
Label colour accents: vivid spring green. The painted botanical illustration around the label shows fresh bright-green mint sprigs, tiny broccoli microgreens with pale stems and deep green leaves and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of bright green-gold brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: signature microgreens blend.
```

### 18. Green Energy  ·  Daily Nutrition

**Save as:** `green-energy.webp`  ·  **Ingredients:** Panikoorka, Arugula microgreens

```
The label name reads "Green Energy" in large bold serif lettering, set over two lines if needed.
Label colour accents: vivid spring green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and arugula microgreens with slender stems and lobed leaves.
The illustrated cup in the middle of the label holds a clear glass cup of bright green-gold brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: green botanical infusion.
```

### 19. Everyday Greens  ·  Daily Nutrition

**Save as:** `everyday-greens.webp`  ·  **Ingredients:** Mint, Sunflower microgreens, Guava leaves

```
The label name reads "Everyday Greens" in large bold serif lettering, set over two lines if needed.
Label colour accents: vivid spring green. The painted botanical illustration around the label shows fresh bright-green mint sprigs, sunflower microgreens with fat green stems and round leaves, a few sunflower seeds and glossy veined guava leaves.
The illustrated cup in the middle of the label holds a clear glass cup of bright green-gold brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: everyday green lifestyle.
```

### 20. Super Green Fusion  ·  Daily Nutrition

**Save as:** `super-green-fusion.webp`  ·  **Ingredients:** Sarvasugandhi, Broccoli microgreens, Lemon leaves

```
The label name reads "Super Green Fusion" in large bold serif lettering, set over two lines if needed.
Label colour accents: vivid spring green. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces, tiny broccoli microgreens with pale stems and deep green leaves and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of bright green-gold brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: microgreens meets traditional herbs.
```

### 21. Green Balance  ·  Daily Nutrition

**Save as:** `green-balance.webp`  ·  **Ingredients:** Mint, Arugula microgreens, Sunflower microgreens

```
The label name reads "Green Balance" in large bold serif lettering, set over two lines if needed.
Label colour accents: vivid spring green. The painted botanical illustration around the label shows fresh bright-green mint sprigs, arugula microgreens with slender stems and lobed leaves and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of bright green-gold brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: distinctive green infusion.
```

### 22. Techies Favourite  ·  Lifestyle Specials

**Save as:** `techies-favourite.webp`  ·  **Ingredients:** Mint, Broccoli microgreens, Lemon leaves

```
The label name reads "Techies Favourite" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows fresh bright-green mint sprigs, tiny broccoli microgreens with pale stems and deep green leaves and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: refreshing office break.
```

### 23. Senior Wellness  ·  Lifestyle Specials

**Save as:** `senior-wellness.webp`  ·  **Ingredients:** Panikoorka, Sunflower microgreens

```
The label name reads "Senior Wellness" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: simple, mild herbal infusion concept.
```

### 24. Travel Buddy  ·  Lifestyle Specials

**Save as:** `travel-buddy.webp`  ·  **Ingredients:** Mint, Lemon leaves

```
The label name reads "Travel Buddy" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows fresh bright-green mint sprigs and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: refreshment on the go.
```

### 25. Women's Wellness  ·  Lifestyle Specials

**Save as:** `womens-wellness.webp`  ·  **Ingredients:** Sarvasugandhi, Guava leaves, Mint

```
The label name reads "Women's Wellness" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces, glossy veined guava leaves and fresh bright-green mint sprigs.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: daily botanical wellness ritual.
```

### 26. After Meal Refresh  ·  Lifestyle Specials

**Save as:** `after-meal-refresh.webp`  ·  **Ingredients:** Mint, Bay leaves

```
The label name reads "After Meal Refresh" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows fresh bright-green mint sprigs and long olive-green bay leaves.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: refreshing after-meal drink.
```

### 27. Morning Awakening  ·  Lifestyle Specials

**Save as:** `morning-awakening.webp`  ·  **Ingredients:** Panikoorka, Lemon leaves, Mint

```
The label name reads "Morning Awakening" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves, glossy dark-green lemon leaves with a couple of lemon slices and fresh bright-green mint sprigs.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: fresh start to the day.
```

### 28. Active Lifestyle  ·  Lifestyle Specials

**Save as:** `active-lifestyle.webp`  ·  **Ingredients:** Sarvasugandhi, Arugula microgreens

```
The label name reads "Active Lifestyle" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and arugula microgreens with slender stems and lobed leaves.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: green infusion for active lifestyles.
```

### 29. Digestive Freshness  ·  Lifestyle Specials

**Save as:** `digestive-freshness.webp`  ·  **Ingredients:** Mint, Lemon leaves, Bay leaves

```
The label name reads "Digestive Freshness" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows fresh bright-green mint sprigs, glossy dark-green lemon leaves with a couple of lemon slices and long olive-green bay leaves.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: refreshing botanical blend.
```

### 30. Family Green Care  ·  Lifestyle Specials

**Save as:** `family-green-care.webp`  ·  **Ingredients:** Panikoorka, Broccoli microgreens, Sunflower microgreens

```
The label name reads "Family Green Care" in large bold serif lettering, set over two lines if needed.
Label colour accents: warm terracotta and olive green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves, tiny broccoli microgreens with pale stems and deep green leaves and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of golden-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: family-oriented green infusion.
```

### 31. Workout Refresh  ·  Fitness & Active Lifestyle

**Save as:** `workout-refresh.webp`  ·  **Ingredients:** Mint, Arugula microgreens, Lemon leaves

```
The label name reads "Workout Refresh" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh lime green and deep forest green. The painted botanical illustration around the label shows fresh bright-green mint sprigs, arugula microgreens with slender stems and lobed leaves and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of fresh light-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: crisp, refreshing infusion for an active-day routine.
```

### 32. Active Greens  ·  Fitness & Active Lifestyle

**Save as:** `active-greens.webp`  ·  **Ingredients:** Panikoorka, Broccoli microgreens, Sunflower microgreens

```
The label name reads "Active Greens" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh lime green and deep forest green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves, tiny broccoli microgreens with pale stems and deep green leaves and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of fresh light-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: microgreens-led green infusion for everyday wellness.
```

### 33. Pre-Workout Freshness  ·  Fitness & Active Lifestyle

**Save as:** `pre-workout-freshness.webp`  ·  **Ingredients:** Mint, Lemon leaves

```
The label name reads "Pre-Workout Freshness" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh lime green and deep forest green. The painted botanical illustration around the label shows fresh bright-green mint sprigs and glossy dark-green lemon leaves with a couple of lemon slices.
The illustrated cup in the middle of the label holds a clear glass cup of fresh light-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place fresh bright-green mint sprigs and a glass cup of the brewed tea.
Mood: light, aromatic refreshment; not a stimulant or performance enhancer.
```

### 34. Post-Workout Green Reset  ·  Fitness & Active Lifestyle

**Save as:** `post-workout-green-reset.webp`  ·  **Ingredients:** Sarvasugandhi, Broccoli microgreens, Sunflower microgreens

```
The label name reads "Post-Workout Green Reset" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh lime green and deep forest green. The painted botanical illustration around the label shows sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces, tiny broccoli microgreens with pale stems and deep green leaves and sunflower microgreens with fat green stems and round leaves, a few sunflower seeds.
The illustrated cup in the middle of the label holds a clear glass cup of fresh light-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place sarvasugandhi (Indian sarsaparilla, Hemidesmus indicus) slender vines with narrow pointed leaves and a few dried root pieces and a glass cup of the brewed tea.
Mood: a green botanical infusion to enjoy after activity.
```

### 35. Daily Fitness Balance  ·  Fitness & Active Lifestyle

**Save as:** `daily-fitness-balance.webp`  ·  **Ingredients:** Panikoorka, Arugula microgreens, Mint

```
The label name reads "Daily Fitness Balance" in large bold serif lettering, set over two lines if needed.
Label colour accents: fresh lime green and deep forest green. The painted botanical illustration around the label shows panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves, arugula microgreens with slender stems and lobed leaves and fresh bright-green mint sprigs.
The illustrated cup in the middle of the label holds a clear glass cup of fresh light-green brewed tea with a pyramid tea bag.
The four badge captions read: "Fresh aroma", "Caffeine-free", "Naturally green", "Daily ritual".
Beside the tin on the table, place panikoorka (Indian borage / Coleus amboinicus) leaves, thick scalloped fuzzy silver-green leaves and a glass cup of the brewed tea.
Mood: herbal and green blend for an active lifestyle.
```

