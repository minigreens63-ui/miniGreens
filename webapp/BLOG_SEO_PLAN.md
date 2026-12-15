# Blog SEO plan v2: microgreen tea (2026-12-14)

Positioning: B2Greens sells **caffeine-free microgreen tea blends** (microgreens + Kerala herbs/leaves), delivered within ~25 km of the Bangalore farm. The journal used to target raw-microgreens queries the shop no longer sells; it now targets tea.

## Method
- 374 Google autocomplete queries (India locale) scraped with Scrapling from ~60 tea seeds plus a-z expansion on 12 core seeds: 2,443 unique suggestions (raw data in the session scratchpad, not committed). No volume data (Semrush unpaid), so ranking is by suggestion frequency, intent and product fit.
- Facts checked against NIH/PubMed, WebMD, Drugs.com, NHS-type guidance and the 2019 McGill microplastics study. Health copy is "traditionally / may", never cure claims, and every health post carries a "check with your doctor" line.

## Keyword clusters -> posts
| Cluster | Evidence in suggestions | Post(s) |
|---|---|---|
| Microgreen tea (the brand term) | "microgreen tea", "green tea microgreens", broccoli/sunflower/arugula tea | microgreen-tea-benefits-when-to-drink (pillar), can-you-make-tea-from-microgreens, best-microgreens-for-tea, broccoli-/sunflower-/arugula-microgreen-tea |
| Kerala herbs (low competition, brand-owned) | panikoorka (benefits, in english, uses), sarvasugandhi (uses, leaf), indian borage tea | panikoorka-benefits-and-uses, sarvasugandhi-leaf-tea-benefits, kerala-herbal-tea-traditions |
| Leaf teas | guava leaf tea (benefits, side effects, price), lemon leaf tea, bay leaf tea, mint tea, tulsi tea, moringa tea | one post each |
| Comparison | herbal tea vs green tea (many variants) | herbal-tea-vs-green-tea |
| Safety / side effects | herbal tea side effects, pregnancy safe/avoid, "tea for kids" | herbal-tea-side-effects-and-safety, herbal-tea-during-pregnancy, herbal-tea-for-kids |
| Use-case intent | tea for immunity/cold & cough, stress/sleep, weight loss, digestion, after meal, empty stomach, caffeine free | herbal-tea-for-cold-and-cough, -for-stress-and-sleep, -for-weight-loss, best-time-to-drink-herbal-tea, caffeine-free-tea-india |
| How-to | how to brew/make herbal tea, recipes, kadha | how-to-brew-herbal-tea, herbal-tea-recipes-hot-iced-and-masala, how-to-store-herbal-tea |
| Tea bags / sachets | tea bags online india, tea sachets vs loose leaf, tea sachets microplastics, herbal tea bags india | microgreen-tea-bags, tea-bags-vs-loose-leaf-tea, are-tea-bags-plastic, herbal-tea-bags-online-india |
| Commercial / local | best herbal tea in india, herbal tea bangalore, tea gift set india, corporate gift, tea subscription | how-to-choose-best-herbal-tea-in-india, buy-herbal-tea-in-bangalore, herbal-tea-gift-box-india |

## SEO levers implemented
1. 35 tea posts (every old raw-microgreens post re-angled; 16 retired URLs 301 to their tea replacement in `next.config.ts`).
2. Question-style H2s that mirror autocomplete phrasing, direct answer in the first paragraph (featured-snippet shape).
3. Entity coverage: botanical names + English/Malayalam/Hindi/Tamil names for panikoorka and sarvasugandhi.
4. "Blends mentioned" block on each post: internal links to real `/shop/<slug>` products (post -> product link equity + conversion).
5. Contextual internal links (`lib/journal-links.tsx`): ingredient posts, brewing posts, shipping policy, shop, subscriptions; max 8 per post.
6. Per-post `keywords` in meta + Article JSON-LD (`keywords`, `about`); sitemap now includes the hero image per post, priority 0.7.
7. Journal index retitled to "Microgreen Tea & Herbal Tea Guides", new categories (Ingredients, Wellness, Brewing, Tea Guide, Farm).
8. Trust/E-E-A-T: honest "what research does and doesn't show" sections, doctor caveats, no fabricated prices or delivery claims.

## Not done (needs you)
- Hero images: prompts in `BLOG_IMAGE_PROMPTS.md`; placeholders are live until replaced.
- Off-page: Google Business Profile (Bangalore), Pinterest pins from the vertical image exports, backlinks (food/Kerala blogs, Bangalore directories), reviews on product pages.
- Product pages: add a "read about the ingredients" link row pointing at the ingredient posts (strong internal-link win, small code change).
- Measure: connect Search Console, then check impressions per post after ~4 weeks and double down on what ranks.
