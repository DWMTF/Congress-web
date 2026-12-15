import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "glass" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-deep text-paper hover:bg-deep/90 hover:shadow-lg hover:shadow-deep/15",
  secondary:
    "bg-paper text-deep hover:bg-paper/95 hover:shadow-lg hover:shadow-teal/20",
  glass: "glass text-paper hover:bg-white/20 hover:border-teal/40",
  ghost:
    "border border-deep/15 text-deep hover:bg-deep/5 hover:border-teal/40",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  href?: undefined;
}

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  href: string;
  className?: string;
  children: React.ReactNode;
}

const base =
  "inline-flex items-center justify-center rounded-full font-medium px-8 py-3.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] disabled:opacity-30 disabled:pointer-events-none cursor-pointer";

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button className={cn(base, VARIANT_CLASSES[variant], className)} {...props} />
  );
}

export function LinkButton({
  variant = "primary",
  href,
  className,
  children,
  target,
  rel,
  ...props
}: LinkButtonProps) {
  const isExternal =
    href.startsWith("#") ||
    href.startsWith("http") ||
    target === "_blank" ||
    href.startsWith("/studio");
  const classes = cn(base, VARIANT_CLASSES[variant], className);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={target}
        rel={target === "_blank" ? (rel ?? "noopener noreferrer") : rel}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
