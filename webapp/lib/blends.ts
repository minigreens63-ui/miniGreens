// Microgreen tea blend profiles from the Mini Greens "30 Tea Blends" workbook. Keyed by
// product slug; the DB holds price, this holds the positioning + ingredients the homepage
// uses to help people choose. Blends are concepts: keep copy free of cure/treatment claims.

export type BlendProfile = { taste: string; notes: string };

export const BLEND_PROFILE: Record<string, BlendProfile> = {
  "immunity-shield": { taste: "Everyday wellness and antioxidant-rich ingredients", notes: "Mint, Broccoli microgreens & Guava leaves" },
  "herbal-defence": { taste: "Traditional herbal infusion", notes: "Panikoorka & Guava leaves" },
  "daily-immunity-glow": { taste: "Daily wellness ritual", notes: "Mint, Lemon leaves & Broccoli microgreens" },
  "green-vitality": { taste: "Green nutrition-inspired infusion", notes: "Sarvasugandhi & Sunflower microgreens" },
  "natures-wellness": { taste: "Traditional botanical blend", notes: "Panikoorka, Lemon leaves & Guava leaves" },
  "green-defence-plus": { taste: "Simple green wellness infusion", notes: "Mint & Broccoli microgreens" },
  "throat-comfort": { taste: "Traditional herbal drink for throat comfort", notes: "Panikoorka & Mint" },
  "herbal-breathe": { taste: "Aromatic herbal infusion", notes: "Sarvasugandhi & Lemon leaves" },
  "fresh-throat": { taste: "Refreshing botanical drink", notes: "Mint & Guava leaves" },
  "seasonal-comfort": { taste: "Traditional seasonal wellness blend", notes: "Panikoorka, Guava leaves & Mint" },
  "winter-wellness": { taste: "Warming, aromatic herbal infusion", notes: "Sarvasugandhi & Bay leaves" },
  "stress-less": { taste: "Refreshing break from a busy day", notes: "Mint & Sunflower microgreens" },
  "mindful-moments": { taste: "Aromatic relaxation ritual", notes: "Sarvasugandhi & Lemon leaves" },
  "calm-and-fresh": { taste: "Gentle daily refreshment", notes: "Mint, Guava leaves & Sunflower microgreens" },
  "peaceful-pause": { taste: "Refreshing evening ritual", notes: "Panikoorka, Mint & Lemon leaves" },
  "evening-harmony": { taste: "Aromatic evening infusion", notes: "Sarvasugandhi & Bay leaves" },
  "daily-green-nutrition": { taste: "Signature microgreens blend", notes: "Mint, Broccoli microgreens & Sunflower microgreens" },
  "green-energy": { taste: "Green botanical infusion", notes: "Panikoorka & Arugula microgreens" },
  "everyday-greens": { taste: "Everyday green lifestyle", notes: "Mint, Sunflower microgreens & Guava leaves" },
  "super-green-fusion": { taste: "Microgreens meets traditional herbs", notes: "Sarvasugandhi, Broccoli microgreens & Lemon leaves" },
  "green-balance": { taste: "Distinctive green infusion", notes: "Mint, Arugula microgreens & Sunflower microgreens" },
  "techies-favourite": { taste: "Refreshing office break", notes: "Mint, Broccoli microgreens & Lemon leaves" },
  "senior-wellness": { taste: "Simple, mild herbal infusion concept", notes: "Panikoorka & Sunflower microgreens" },
  "travel-buddy": { taste: "Refreshment on the go", notes: "Mint & Lemon leaves" },
  "womens-wellness": { taste: "Daily botanical wellness ritual", notes: "Sarvasugandhi, Guava leaves & Mint" },
  "after-meal-refresh": { taste: "Refreshing after-meal drink", notes: "Mint & Bay leaves" },
  "morning-awakening": { taste: "Fresh start to the day", notes: "Panikoorka, Lemon leaves & Mint" },
  "active-lifestyle": { taste: "Green infusion for active lifestyles", notes: "Sarvasugandhi & Arugula microgreens" },
  "digestive-freshness": { taste: "Refreshing botanical blend", notes: "Mint, Lemon leaves & Bay leaves" },
  "family-green-care": { taste: "Family-oriented green infusion", notes: "Panikoorka, Broccoli microgreens & Sunflower microgreens" },
  "workout-refresh": { taste: "Crisp, refreshing infusion for an active-day routine", notes: "Mint, Arugula microgreens & Lemon leaves" },
  "active-greens": { taste: "Microgreens-led green infusion for everyday wellness", notes: "Panikoorka, Broccoli microgreens & Sunflower microgreens" },
  "pre-workout-freshness": { taste: "Light, aromatic refreshment; not a stimulant or performance enhancer", notes: "Mint & Lemon leaves" },
  "post-workout-green-reset": { taste: "A green botanical infusion to enjoy after activity", notes: "Sarvasugandhi, Broccoli microgreens & Sunflower microgreens" },
  "daily-fitness-balance": { taste: "Herbal and green blend for an active lifestyle", notes: "Panikoorka, Arugula microgreens & Mint" },
};

// DB slugs that differ from the workbook-style keys above.
BLEND_PROFILE["calm-fresh"] = BLEND_PROFILE["calm-and-fresh"];
BLEND_PROFILE["active-green"] = BLEND_PROFILE["active-greens"];
BLEND_PROFILE["herbal-breath"] = BLEND_PROFILE["herbal-breathe"];
BLEND_PROFILE["green-vitality-bag"] = BLEND_PROFILE["green-vitality"];

export type BlendMoment = {
  id: "morning" | "detox" | "warm" | "cool";
  title: string;
  blurb: string;
  slugs: [string, string];
};

export const BLEND_MOMENTS: BlendMoment[] = [
  { id: "morning", title: "Morning Fresh Start", blurb: "Bright, fresh starts.", slugs: ["morning-awakening", "pre-workout-freshness"] },
  { id: "detox", title: "Daily Greens", blurb: "Microgreens, every day.", slugs: ["daily-green-nutrition", "green-balance"] },
  { id: "warm", title: "Warm & Comforting", blurb: "Cosy, aromatic cups.", slugs: ["winter-wellness", "evening-harmony"] },
  { id: "cool", title: "Cool & Light", blurb: "Easy after-meal sips.", slugs: ["after-meal-refresh", "travel-buddy"] },
];
