import Link from "next/link";
import type { ReactNode } from "react";

// Internal-link rules for journal body copy. For each post, every rule links at most once
// (first match), never to the post itself, capped at MAX_LINKS per post. Order = priority.
const RULES: Array<{ phrase: RegExp; href: string }> = [
  { phrase: /panikoorka(?: \(indian borage\))?|indian borage/i, href: "/blog/panikoorka-benefits-and-uses" },
  { phrase: /sarvasugandhi(?: \(allspice\))?|allspice leaf/i, href: "/blog/sarvasugandhi-leaf-tea-benefits" },
  { phrase: /guava leaf tea|guava leaves/i, href: "/blog/guava-leaf-tea-benefits-and-side-effects" },
  { phrase: /lemon leaf tea|lemon leaves/i, href: "/blog/lemon-leaf-tea-benefits" },
  { phrase: /bay leaf tea|bay leaf/i, href: "/blog/bay-leaf-tea-benefits-and-side-effects" },
  { phrase: /mint tea/i, href: "/blog/mint-tea-benefits-and-recipe" },
  { phrase: /tulsi tea|holy basil/i, href: "/blog/tulsi-tea-benefits" },
  { phrase: /moringa tea/i, href: "/blog/moringa-tea-benefits-and-side-effects" },
  { phrase: /broccoli microgreen tea|broccoli tea/i, href: "/blog/broccoli-microgreen-tea" },
  { phrase: /sunflower microgreen tea|sunflower tea/i, href: "/blog/sunflower-microgreen-tea" },
  { phrase: /arugula (?:microgreen )?tea/i, href: "/blog/arugula-microgreen-tea" },
  { phrase: /best microgreens for tea/i, href: "/blog/best-microgreens-for-tea" },
  { phrase: /microgreen tea/i, href: "/blog/microgreen-tea-benefits-when-to-drink" },
  { phrase: /are tea bags plastic/i, href: "/blog/are-tea-bags-plastic" },
  { phrase: /microgreen tea bags/i, href: "/blog/microgreen-tea-bags" },
  { phrase: /how to brew herbal tea/i, href: "/blog/how-to-brew-herbal-tea" },
  { phrase: /how to store herbal tea|store (?:your )?(?:herbal )?tea/i, href: "/blog/how-to-store-herbal-tea" },
  { phrase: /herbal tea vs\.? green tea/i, href: "/blog/herbal-tea-vs-green-tea" },
  { phrase: /caffeine-free tea/i, href: "/blog/caffeine-free-tea-india" },
  { phrase: /choose the best herbal tea in india/i, href: "/blog/how-to-choose-best-herbal-tea-in-india" },
  { phrase: /herbal tea in bangalore/i, href: "/blog/buy-herbal-tea-in-bangalore" },
  { phrase: /kadha/i, href: "/blog/herbal-tea-for-cold-and-cough" },
  { phrase: /shipping policy/i, href: "/shipping-policy" },
  { phrase: /in the shop|shop our|our (?:microgreen )?teas/i, href: "/shop" },
  { phrase: /subscription/i, href: "/subscriptions" },
  { phrase: /B2Greens/, href: "/shop" },
];

const MAX_LINKS = 8;
const CLASS =
  "font-medium text-(--color-forest) underline decoration-(--color-leaf)/60 underline-offset-2 transition-colors hover:decoration-(--color-forest)";

export function createLinker(currentSlug: string) {
  const used = new Set<string>();
  let count = 0;
  const selfHref = `/blog/${currentSlug}`;

  function linkify(text: string, keyBase: string): ReactNode[] {
    if (count >= MAX_LINKS) return [text];
    for (const rule of RULES) {
      if (used.has(rule.phrase.source) || rule.href === selfHref) continue;
      const m = rule.phrase.exec(text);
      if (!m) continue;
      used.add(rule.phrase.source);
      count++;
      const before = text.slice(0, m.index);
      const after = text.slice(m.index + m[0].length);
      return [
        ...(before ? [before] : []),
        <Link key={`${keyBase}-l`} href={rule.href} className={CLASS}>
          {m[0]}
        </Link>,
        ...(after ? linkify(after, `${keyBase}a`) : []),
      ];
    }
    return [text];
  }

  return linkify;
}
