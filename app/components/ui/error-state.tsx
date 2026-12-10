import type { ReactNode } from "react";

// Error state of the design system (HMX-013): say what went wrong in plain words
// and always offer an action (retry, go back…). Never show technical details.

type ErrorStateProps = {
  title: string;
  description: string;
  actions: ReactNode;
  className?: string;
};

export function ErrorState({ title, description, actions, className = "" }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`flex gap-2 rounded-xl border border-danger-soft bg-surface p-3 ${className}`.trim()}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 7v6" />
          <path d="M12 17h.01" />
        </svg>
      </span>
      <div className="min-w-0">
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="mt-1 text-sm text-gray-600">{description}</p>
        <div className="mt-2 flex flex-wrap gap-1">{actions}</div>
      </div>
    </div>
  );
}
