import type { JournalBlock, JournalPost } from "./journal";

const p = (text: string): JournalBlock => ({ type: "p", text });
const h = (text: string): JournalBlock => ({ type: "h2", text });
const l = (...items: string[]): JournalBlock => ({ type: "list", items });

const img = (slug: string) => `/images/journal/${slug}.webp`;

// Partner / business posts (grower programme). Tea content lives in journal-tea-*.ts.
// Search-driven posts (see BLOG_SEO_PLAN.md). Health copy is deliberately general:
// no cure/treatment claims, and readers with medical conditions are pointed to a doctor.
export const SEO_JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "how-to-start-a-microgreens-business-in-india",
    title: "How To Start A Microgreens Business In India",
    date: "16 September 2026",
    readTime: "6 min read",
    category: "Farm",
    excerpt:
      "What it really takes to grow and sell microgreens in India: setup, costs to plan for, customers and the mistakes to avoid.",
    image: img("how-to-start-a-microgreens-business-in-india"),
    imageAlt: "An indoor microgreens farm with white shelving racks, grow lights and rows of trays",
    body: [
      p("Microgreens are a low-space, fast-cycle crop, which is why so many people in Indian cities are exploring them as a small business. It can work, but it is a farming and delivery business first, and margins depend on selling steadily."),
      h("What you need to get started"),
      l(
        "A clean, ventilated indoor space, even a spare room or terrace corner.",
        "Racks, trays, cocopeat or grow mats, and good-quality seed.",
        "Reliable light. Natural light with grow lights as backup keeps output consistent.",
        "Clean water and a simple washing and packing area.",
        "Food-safe packaging and, when you sell, the required FSSAI registration.",
      ),
      h("Who buys microgreens?"),
      l(
        "Cafés, restaurants and hotels looking for garnish and salad ingredients.",
        "Health-conscious households on weekly subscriptions.",
        "Organic and specialty stores.",
        "Quick-commerce and e-commerce platforms.",
      ),
      h("What to plan for"),
      p("Your costs are seed, growing medium, packaging, labour, electricity and delivery. Your income depends on how many trays you can grow, harvest and actually sell before they age. Start small, measure waste and pricing carefully, and grow varieties that customers reorder."),
      h("Common mistakes"),
      l(
        "Growing before you have buyers.",
        "Ignoring hygiene and food safety.",
        "Overpromising health claims.",
        "Underpricing and forgetting delivery cost.",
      ),
      h("Partner with B2Greens"),
      p("If you would rather focus on growing, or you own a café or store and want a dependable supply, our partner programme is built for you. Apply on our partner page and we will get in touch."),
    ],
  },
  {
    slug: "how-women-can-start-a-microgreens-business-from-home",
    title: "How Women Can Start A Microgreens Business From Home",
    date: "6 October 2026",
    readTime: "5 min read",
    category: "Farm",
    excerpt:
      "How a woman can start a home microgreens business in India: what to learn, what to grow, how to sell, and where B2Greens fits in.",
    image: "/images/women-who-grow/hero.webp",
    imageAlt: "A woman tending trays of fresh microgreens on a wooden shelf at home",
    body: [
      p("Many women in India want an income that fits around their family and their home. Microgreens can be a good place to start. They grow in a small space, need no land, and are ready to sell in about a week or two. This guide explains how to begin, and what to learn along the way."),
      h("Why microgreens suit a home business"),
      l(
        "Small space: a window sill, a balcony or a shelf is enough to start.",
        "Quick cycle: most varieties are ready to harvest in 7 to 10 days, so you see results early.",
        "Low cost to begin: a few trays, cocopeat and seeds cover the first batch.",
        "Flexible hours: you can water and check trays in short sessions through the day.",
      ),
      h("What you will need to learn"),
      p("You do not need a farming background. You do need to learn three things well: how to grow clean, healthy trays, how to pack and keep them fresh, and how to talk about what you grow with the people who buy it."),
      l(
        "Growing: how to sow, water and harvest, and how to avoid common problems such as mould and leggy stems.",
        "Hygiene: clean trays, clean hands and clean scissors, so every harvest is safe to eat.",
        "Selling: who your first customers are, how to package a tray, and how to price a small batch.",
      ),
      h("Start small and test"),
      p("Begin with two or three varieties that grow quickly and are popular with buyers, such as radish, mustard and sunflower. Grow one small batch, sell it to family and neighbours, and note what they ask for again. Adjust the mix before you scale up."),
      h("Where B2Greens fits in"),
      p("B2Greens supports women who want to grow and sell microgreens. We provide a starter kit with seeds, training on growing and selling, and a platform to sell your harvest. Partner women keep their earnings, because there is no platform fee. You bring the care and the commitment."),
      p("If you want to explore the program, read about it on our Women Who Grow page and start with a partner application."),
      h("Keep it safe and simple"),
      p("Wash microgreens well before selling or serving, keep trays clean and dry between batches, and label what you pack with the harvest date. If you are unsure about food safety rules for selling in your area, check with your local authority before you scale up."),
    ],
  },
];
