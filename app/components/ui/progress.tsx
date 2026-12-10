// Progress of the design system (HMX-013): a bar plus named steps, for long tasks
// such as the PDF datasheet extraction or the photo analysis.

export type ProgressStatus = "running" | "done" | "error";

type ProgressProps = {
  label: string;
  steps: string[];
  current: number; // index of the step in progress (ignored when status is "done")
  status: ProgressStatus;
};

export function Progress({ label, steps, current, status }: ProgressProps) {
  const doneCount = status === "done" ? steps.length : current;
  const percent = Math.round((doneCount / steps.length) * 100);

  let caption: string;
  if (status === "done") caption = "Terminé";
  else if (status === "error") caption = `Échec à l'étape ${current + 1} sur ${steps.length} : ${steps[current]}`;
  else caption = `Étape ${current + 1} sur ${steps.length} : ${steps[current]}…`;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span className="font-medium text-gray-900">{label}</span>
        <span className="text-gray-500">{percent} %</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-1 h-1 overflow-hidden rounded-full bg-gray-200"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none ${
            status === "error" ? "bg-danger" : status === "done" ? "bg-success" : "bg-accent"
          }`}
          style={{ width: `${Math.max(percent, status === "running" ? 4 : 0)}%` }}
        />
      </div>
      <p className={`mt-1 text-sm ${status === "error" ? "text-danger" : "text-gray-600"}`} aria-live="polite">
        {caption}
      </p>

      <ol className="mt-2 space-y-1">
        {steps.map((step, i) => {
          const state =
            status === "done" || i < current
              ? "done"
              : i === current
                ? status === "error"
                  ? "error"
                  : "active"
                : "pending";
          return (
            <li key={step} className="flex items-center gap-1 text-sm">
              <StepIcon state={state} />
              <span
                className={
                  state === "pending"
                    ? "text-gray-500"
                    : state === "error"
                      ? "font-medium text-danger"
                      : state === "active"
                        ? "font-medium text-gray-900"
                        : "text-gray-600"
                }
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function StepIcon({ state }: { state: "done" | "active" | "error" | "pending" }) {
  if (state === "active") {
    return (
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 animate-spin rounded-full border-2 border-accent-soft border-t-accent motion-reduce:animate-none"
      />
    );
  }
  const styles = {
    done: "bg-success text-on-fill",
    error: "bg-danger text-on-fill",
    pending: "border border-gray-300 bg-surface",
  }[state];
  return (
    <span aria-hidden="true" className={`flex h-2 w-2 shrink-0 items-center justify-center rounded-full ${styles}`}>
      {state === "done" && (
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8.5l3 3 7-7" />
        </svg>
      )}
      {state === "error" && (
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      )}
    </span>
  );
}
