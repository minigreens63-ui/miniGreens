import { getImageProps } from "next/image";

type Props = {
  mobileSrc: string;
  desktopSrc: string;
  alt: string;
  /** Applied to the <picture> wrapper (positioning/sizing). */
  className?: string;
  /** Applied to the <img> (object-fit / object-position). */
  imgClassName?: string;
  /** Breakpoint (px) at which the desktop source takes over. Matches Tailwind `md`. */
  breakpoint?: number;
};

/**
 * Art-directed hero image. Renders ONE <picture> so the browser downloads only the source
 * that matches the viewport — two `priority` <Image>s (one `hidden`) would preload both.
 */
export function ResponsivePicture({
  mobileSrc,
  desktopSrc,
  alt,
  className,
  imgClassName,
  breakpoint = 768,
}: Props) {
  const common = { alt, fill: true, sizes: "100vw" } as const;
  const { props: mobile } = getImageProps({ ...common, src: mobileSrc });
  const { props: desktop } = getImageProps({ ...common, src: desktopSrc });

  return (
    <picture className={className}>
      <source media={`(min-width: ${breakpoint}px)`} srcSet={desktop.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={mobile.src}
        srcSet={mobile.srcSet}
        sizes="100vw"
        alt={alt}
        fetchPriority="high"
        decoding="async"
        className={`absolute inset-0 size-full ${imgClassName ?? ""}`}
      />
    </picture>
  );
}
