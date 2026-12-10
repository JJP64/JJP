import type { ReactNode } from "react";

// Empty state of the design system (HMX-013): shown instead of an empty list.
// Always say why it is empty and, when possible, what to do next.

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ title, description, action, className = "" }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center px-2 py-4 text-center ${className}`.trim()}>
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-gray-500" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 13h4l2 3h4l2-3h4" />
          <path d="M5 13l2-8h10l2 8v6H5z" />
        </svg>
      </span>
      <p className="mt-1 text-sm font-semibold text-gray-900">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-gray-600">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
