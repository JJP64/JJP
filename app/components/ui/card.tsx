import type { ComponentProps } from "react";

// Card of the design system (HMX-010): a block on the surface color that groups related content.

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-surface p-3 ${className}`.trim()}
      {...props}
    />
  );
}

export function CardTitle({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`text-base font-semibold text-gray-900 ${className}`.trim()} {...props} />;
}

export function CardText({ className = "", ...props }: ComponentProps<"p">) {
  return <p className={`mt-1 text-sm text-gray-600 ${className}`.trim()} {...props} />;
}
