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
          ? "/images/B2Greens_logo_light.png"
          : "/images/B2Greens_logo_dark.png"
      }
      alt="B2Greens"
      width={width}
      height={Math.round(width / 3)}
      className={className}
      priority
    />
  );
}