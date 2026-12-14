import Link from "next/link";
import type { ReactNode } from "react";

// Internal-link rules for journal body copy. For each post, every rule links at most once
// (first match), never to the post itself, capped at MAX_LINKS per post. Order = priority.
const RULES: Array<{ phrase: RegExp; href: string }> = [
  { phrase: /how to grow microgreens at home|grow microgreens at home|growing microgreens at home/i, href: "/blog/how-to-grow-microgreens-at-home-in-india" },
  { phrase: /broccoli microgreens/i, href: "/blog/broccoli-microgreens-benefits-nutrition-recipes" },
  { phrase: /microgreens vs\.? sprouts|microgreens and sprouts/i, href: "/blog/microgreens-vs-sprouts" },
  { phrase: /store microgreens|storing microgreens|storage tips/i, href: "/blog/how-to-store-microgreens" },
  { phrase: /microgreen tea/i, href: "/blog/microgreen-tea-benefits-when-to-drink" },
  { phrase: /buy (?:fresh )?microgreens/i, href: "/blog/buy-microgreens-in-bangalore" },
  { phrase: /sunflower and pea shoots/i, href: "/blog/sunflower-and-pea-shoots-benefits" },
  { phrase: /microgreens business/i, href: "/blog/how-to-start-a-microgreens-business-in-india" },
  { phrase: /protein/i, href: "/blog/do-microgreens-have-protein" },
  { phrase: /in the shop|shop our|our microgreens/i, href: "/shop" },
  { phrase: /subscription/i, href: "/subscriptions" },
  { phrase: /B2Greens/, href: "/shop" },
];

const MAX_LINKS = 6;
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
