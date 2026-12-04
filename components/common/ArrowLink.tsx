import Link from "next/link";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
};

export function ArrowLink({
  href,
  children,
  secondary = false,
}: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-4 rounded-md border border-primary bg-primary px-6 py-3 font-semibold text-primary-foreground transition duration-200 hover:-translate-y-0.5 hover:border-primary-light hover:bg-primary-light",
        secondary && "border-border-gold bg-transparent text-foreground hover:border-primary hover:bg-surface hover:shadow-none",
      )}
    >
      {children}
      <span className="text-lg transition-transform group-hover:-translate-x-1" aria-hidden="true">
        ←
      </span>
    </Link>
  );
}
