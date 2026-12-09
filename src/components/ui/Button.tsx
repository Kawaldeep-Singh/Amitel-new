import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "dark";
const variants: Record<Variant, string> = {
  primary: "bg-amitel-red text-white shadow-[0_10px_30px_rgba(229,25,36,.22)] hover:bg-amitel-red-dark",
  secondary: "bg-white text-amitel-ink hover:bg-slate-100",
  ghost: "border border-current/20 bg-white/5 text-current hover:bg-white/10",
  dark: "bg-amitel-ink text-white hover:bg-amitel-navy",
};
const base = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amitel-red disabled:pointer-events-none disabled:opacity-60";

type Props = {
  href?: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>);

export function Button({ href, variant = "primary", className, children, ...props }: Props) {
  const classes = cn(base, variants[variant], className);
  if (href) return <Link href={href} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</Link>;
  return <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>;
}
