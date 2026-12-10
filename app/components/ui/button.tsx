import Link from "next/link";
import type { ComponentProps } from "react";

// Button of the design system (HMX-010).
// - primary: the main action of a screen (one per screen)
// - secondary: other actions
// - ghost: low-emphasis actions, such as "back" links

export type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-1 h-5 rounded-lg px-2 text-sm font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-fill hover:bg-primary-hover",
  secondary: "border border-gray-300 bg-surface text-gray-900 hover:bg-gray-100",
  ghost: "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant };

// Same look as Button, for navigation to another page.
export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
