import Image from "next/image";

type LogoProps = {
  width?: number;
  className?: string;
  variant?: "dark" | "light";
  // kept so existing <Logo color=... accentColor=... /> calls don't error
  color?: string;
  accentColor?: string;
};

export function Logo({ width = 140, className, variant = "dark" }: LogoProps) {
  return (
    <Image
      src={
        variant === "light"
          ? "/images/B2Greens_logo_light.webp"
          : "/images/B2Greens_logo_dark.webp"
      }
      alt="B2Greens"
      width={width}
      height={Math.round(width / 3)}
      className={className}
      priority={variant !== "light"}
    />
  );
}