import { cn } from "@/lib/utils";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type Testimonial = {
  quote: string;
  image?: string;
  name: string;
  role: string;
  company?: string;
};

// Renders nothing when the list is empty.
export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  const perColumn = Math.ceil(testimonials.length / 3);
  const columns = [0, 1, 2]
    .map((i) => testimonials.slice(i * perColumn, (i + 1) * perColumn))
    .filter((c) => c.length > 0);

  return (
    <section className="relative bg-white py-10">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto flex max-w-sm flex-col items-center justify-center gap-4">
          <div className="rounded-lg border border-(--color-border) px-4 py-1 text-sm">Testimonials</div>
          <h2 className="font-serif-display text-center text-3xl tracking-tight text-(--color-forest) lg:text-4xl">
            What our customers say
          </h2>
          <p className="text-center text-sm text-(--color-muted)">Words from people who brew B2Greens every day.</p>
        </div>

        <div
          className={cn(
            "mt-10 flex max-h-160 justify-center gap-6 overflow-hidden",
            "mask-[linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]",
          )}
        >
          {columns.map((items, i) => (
            <InfiniteSlider
              key={i}
              className={i === 1 ? "hidden md:block" : i === 2 ? "hidden lg:block" : undefined}
              direction="vertical"
              speed={[30, 50, 35][i]}
              speedOnHover={[15, 25, 17][i]}
            >
              {items.map((t) => (
                <TestimonialsCard key={t.name + t.quote.slice(0, 12)} testimonial={t} />
              ))}
            </InfiniteSlider>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsCard({
  testimonial,
  className,
  ...props
}: React.ComponentProps<"figure"> & { testimonial: Testimonial }) {
  const { quote, image, name, role, company } = testimonial;
  return (
    <figure
      className={cn("w-full max-w-xs rounded-3xl border border-(--color-border) bg-white p-8 shadow-lg shadow-black/10", className)}
      {...props}
    >
      <blockquote>{quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-2">
        <Avatar className="size-8 rounded-full">
          {image && <AvatarImage alt={`${name}'s profile picture`} src={image} />}
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <cite className="font-medium not-italic leading-5 tracking-tight">{name}</cite>
          <span className="text-sm leading-5 tracking-tight text-(--color-muted)">
            {role}
            {company ? `, ${company}` : ""}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

export default TestimonialsSection;
