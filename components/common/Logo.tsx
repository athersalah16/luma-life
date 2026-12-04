import Image from "next/image";

type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <Image
      src="/sahifa_logo.png"
      alt="صَحِيفَة | SAHEEFA"
      width={compact ? 168 : 480}
      height={compact ? 66 : 188}
      priority
      className={
        compact
          ? "h-10 w-auto object-contain sm:h-12"
          : "h-auto w-full object-contain"
      }
    />
  );
}
