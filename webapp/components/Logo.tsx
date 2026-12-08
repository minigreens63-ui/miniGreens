 import Image from "next/image";

type LogoProps = {
  width?: number;
  className?: string;
  // kept so existing <Logo color=... accentColor=... /> calls don't error
  color?: string;
  accentColor?: string;
};

export function Logo({ width = 140, className }: LogoProps) {
  return (
    <Image
      src="/images/brand.webp"
      alt="MiniGreens"
      width={width}
      height={Math.round(width * 0.67)}
      className={className}
      priority
    />
  );
}