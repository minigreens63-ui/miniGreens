import { SEO_JOURNAL_POSTS } from "./journal-seo-posts";
import { TEA_INGREDIENT_POSTS } from "./journal-tea-ingredients";
import { TEA_GUIDE_POSTS } from "./journal-tea-guides";
import { TEA_BAG_POSTS } from "./journal-tea-bags";

export type JournalCategory = "Ingredients" | "Wellness" | "Brewing" | "Tea Guide" | "Farm";

export type JournalBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] };

export type JournalPost = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: JournalCategory;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: JournalBlock[];
  /** Target search phrases; used for meta keywords and Article JSON-LD. */
  keywords?: string[];
  /** Shop product slugs (see journal-products.ts) shown as "Blends mentioned" links. */
  products?: string[];
};

export const JOURNAL_CATEGORIES: JournalCategory[] = ["Ingredients", "Wellness", "Brewing", "Tea Guide", "Farm"];

// Newest first; the first post is featured at the top of the journal page.
const BRAND_POSTS: JournalPost[] = [
  {
    slug: "why-we-set-out-to-build-indias-first-microgreens-brand",
    title: "Why We Set Out To Build India's First Microgreens Brand",
    date: "29 September 2026",
    readTime: "4 min read",
    category: "Farm",
    excerpt:
      "B2Greens started with a personal search for real, fresh nutrition in a busy city. Here is how it grew into India's first microgreens brand, now brewing microgreen teas.",
    image: "/images/journal/broccoli-microgreens.webp",
    imageAlt: "A bowl of fresh microgreens on a sunlit counter",
    keywords: ["microgreens brand india", "microgreen tea brand", "B2Greens story"],
    products: ["green-detox-bag", "immunity-shield"],
    body: [
      {
        type: "p",
        text: "B2Greens was born from a simple personal struggle: finding real, fresh nutrition in the middle of a busy city life. That search led to microgreens, and to a fascination with modern, efficient agriculture.",
      },
      { type: "h2", text: "From a curiosity to a brand" },
      {
        type: "p",
        text: "Two founders, Anand Lal S S and Keerthi Krishnakumar Nair, set out to make microgreens part of everyday living. We began supplying fresh trays across Bangalore, partnering with platforms like Organic Mandya to reach customers.",
      },
      { type: "h2", text: "Why we moved into microgreen tea" },
      {
        type: "p",
        text: "Fresh microgreens are wonderful but short-lived. Turning them into tea let us bring the same plants into more kitchens: sun-dried microgreens blended with Kerala herbs and leaves like panikoorka, guava leaf and mint, in caffeine-free sachets that keep for months.",
      },
      { type: "h2", text: "What being first means to us" },
      {
        type: "p",
        text: "We take it as a responsibility: to grow clean, work with care and make microgreens something every Indian kitchen can trust. Today that includes microgreen teas and a partner network that helps small growers reach the market.",
      },
      {
        type: "list",
        items: [
          "Grown indoors, without pesticides.",
          "Dried and blended in small batches, naturally caffeine-free.",
          "Backed by a network of partner growers working to one quality standard.",
        ],
      },
    ],
  },
  {
    slug: "what-sustainable-really-means-on-a-small-farm",
    title: "What Sustainable Really Means On A Small Farm",
    date: "30 May 2026",
    readTime: "7 min read",
    category: "Farm",
    excerpt:
      "Reusable trays, a closed-loop water system and the parts of our small farm we are still working to improve. An honest look at sustainability.",
    image: "/images/home/farm-hands.webp",
    imageAlt: "Hands holding a freshly harvested clump of pea shoots in the greenhouse",
    keywords: ["sustainable farm bangalore", "plastic free tea packaging"],
    products: [],
    body: [
      {
        type: "p",
        text: "\"Sustainable\" gets used loosely enough in food marketing that we're wary of the word ourselves. So instead of a slogan, here's what it actually means in our growing room, including the parts we haven't solved yet.",
      },
      {
        type: "h2",
        text: "What's working",
      },
      {
        type: "list",
        items: [
          "Reusable trays: every tray we harvest from goes back into the wash-and-reseed cycle rather than the bin; we're not buying new plastic trays for each grow cycle.",
          "A closed-loop water system that recirculates irrigation runoff instead of sending it to drain, cutting our fresh-water draw substantially versus open-tray growing.",
          "Plastic-free packaging for our teas and deliveries, with kraft boxes and compostable liners instead of clamshells.",
          "Growing indoors under LEDs means no pesticides; there's no outdoor pest pressure to manage in the first place.",
        ],
      },
      {
        type: "h2",
        text: "What we're not happy with yet",
      },
      {
        type: "p",
        text: "Our growing medium is still a coco-coir blend that we don't yet have a take-back or composting loop for at customer scale; it goes to municipal green waste, not back into our own system. We're testing reusable growing mats that would close that loop, but haven't found one that holds moisture consistently enough to switch over yet.",
      },
      {
        type: "p",
        text: "Our LED grow lights run on grid electricity, and Bangalore's grid is not majority renewable. Solar for the growing room is on our list, not yet on our roof.",
      },
      {
        type: "p",
        text: "We'd rather tell you both halves of that than round up to a word that implies we're finished. The reusable-tray and closed-loop water pieces took us over a year to get right; the growing-medium problem might take longer. We'll write about it again when there's something to report.",
      },
    ],
  },
  {
    slug: "the-case-for-eating-seasonally-indoors",
    title: "The Case For Growing Seasonally, Indoors",
    date: "16 May 2026",
    readTime: "5 min read",
    category: "Farm",
    excerpt:
      "Growing indoors under lights does not mean ignoring the seasons. See how our indoor farm in Bangalore plans what to grow, and which blends that shapes.",
    image: "/images/journal/grow-room.webp",
    imageAlt: "Shelves of microgreen trays under soft grow lights in a bright indoor grow room",
    keywords: ["indoor farm bangalore", "seasonal herbal tea"],
    products: ["winter-wellness", "ginger-mint-chill"],
    body: [
      {
        type: "p",
        text: "Growing indoors under LEDs means we can technically run any crop, any day of the year; the room doesn't know it's monsoon outside. It would be easy to treat that as license to ignore seasonality altogether. We don't, and here's why.",
      },
      {
        type: "p",
        text: "Even with controlled light and temperature, seed quality, humidity swings, and ambient temperature in the growing room still shift with the seasons outside. Bangalore's summer heat and winter dip both affect germination speed and how trays need to be managed, even indoors. Crops that are more sensitive to humidity, like sunflower shoots, are more reliable for us from October through February. Radish and mustard, which want a bit more warmth to germinate evenly, run better April through June.",
      },
      {
        type: "h2",
        text: "What this means for your cup",
      },
      {
        type: "p",
        text: "The microgreens that go into our teas follow the same rhythm, and so does how people drink tea: warming, spiced blends in the cooler months, cooling mint and hibiscus blends when it is hot. If a blend is temporarily unavailable, it is usually because we would rather wait for a good batch than force a weaker one onto the schedule.",
      },
      {
        type: "p",
        text: "It's a smaller version of the same argument for eating seasonally outdoors: working with what grows well right now, instead of against it, usually gets you a better product. Indoor growing changes the range of what's possible, not the logic of paying attention to it.",
      },
    ],
  },
  {
    slug: "meet-the-team-behind-your-weekly-box",
    title: "Meet The Team Behind Your Weekly Box",
    date: "02 May 2026",
    readTime: "3 min read",
    category: "Farm",
    excerpt:
      "Meet the six-person team behind B2Greens: a 4am harvest, one growing room and hands that cut, dry and pack every batch with care.",
    image: "/images/story/step-03-box.webp",
    imageAlt: "A B2Greens delivery box packed with fresh microgreen trays",
    keywords: ["B2Greens team", "microgreens farm bangalore"],
    products: [],
    body: [
      {
        type: "p",
        text: "Every box that reaches your door passed through the hands of a small, specific group of people, most mornings before sunrise. We don't talk about that enough, so here's a short introduction.",
      },
      {
        type: "p",
        text: "The day starts around 4am with harvest. Trays are cut to order, not pulled from cold storage, and the greens that go into our teas are cut, dried and blended in small batches. By the time most of Bangalore is waking up, that morning's harvest is already washed, weighed, and on its way to the dryer or the delivery crate.",
      },
      {
        type: "p",
        text: "Six people currently run the growing room day to day: seeding, tray rotation, harvest, drying, blending, packing and quality checks each have an owner, though on a small team everyone covers more than one station most days. It's hands-on work: there's no automated harvesting line here, just people who've done this long enough to cut a tray cleanly in a few seconds.",
      },
      {
        type: "p",
        text: "We'll keep introducing people properly in future posts. For now, the short version is: it's not a big operation, it's a careful one, and the 4am start is real.",
      },
    ],
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  BRAND_POSTS[0],
  ...TEA_INGREDIENT_POSTS,
  ...TEA_BAG_POSTS,
  ...TEA_GUIDE_POSTS,
  ...SEO_JOURNAL_POSTS,
  ...BRAND_POSTS.slice(1),
];

export function getJournalPost(slug: string) {
  return JOURNAL_POSTS.find((post) => post.slug === slug) ?? null;
}

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

// Converts our display date ("12 July 2026") to ISO 8601 ("2026-07-12") for
// structured data, without going through Date() and risking a timezone shift.
export function toIsoDate(displayDate: string): string {
  const [day, month, year] = displayDate.trim().split(/\s+/);
  const monthIndex = MONTHS.indexOf(month.toLowerCase());
  if (monthIndex === -1) return displayDate;
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${day.padStart(2, "0")}`;
}
