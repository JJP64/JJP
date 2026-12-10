"use client";

import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ErrorState } from "../components/ui/error-state";
import { Progress, type ProgressStatus } from "../components/ui/progress";
import { DATASHEET_STEPS, PHOTO_STEPS } from "../lib/progress-steps";

// Simulated progress for the design system page (HMX-013). Nothing is uploaded:
// a timer moves from one step to the next.

const flows = {
  datasheet: { label: "Extraction de la datasheet", steps: DATASHEET_STEPS },
  photo: { label: "Analyse de la photo", steps: PHOTO_STEPS },
};

type Flow = keyof typeof flows;
type Run = { current: number; status: ProgressStatus | "idle"; failAt: number | null };

const STEP_MS = 900;

export default function ProgressDemo() {
  const [flow, setFlow] = useState<Flow>("datasheet");
  const [run, setRun] = useState<Run>({ current: 0, status: "idle", failAt: null });
  const { label, steps } = flows[flow];

  // Advance one step at a time while running.
  useEffect(() => {
    if (run.status !== "running") return;
    const timer = setTimeout(() => {
      setRun((r) => {
        if (r.failAt !== null && r.current === r.failAt) return { ...r, status: "error" };
        if (r.current + 1 >= steps.length) return { ...r, status: "done" };
        return { ...r, current: r.current + 1 };
      });
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [run, steps.length]);

  const start = (failAt: number | null) => setRun({ current: 0, status: "running", failAt });

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap gap-1" role="group" aria-label="Type de traitement">
        {(Object.keys(flows) as Flow[]).map((key) => (
          <Button
            key={key}
            variant={flow === key ? "primary" : "secondary"}
            aria-pressed={flow === key}
            disabled={run.status === "running"}
            onClick={() => {
              setFlow(key);
              setRun({ current: 0, status: "idle", failAt: null });
            }}
          >
            {key === "datasheet" ? "Datasheet PDF" : "Photo"}
          </Button>
        ))}
      </div>

      {run.status === "idle" ? (
        <p className="text-sm text-gray-600">Lancez une simulation pour voir la progression.</p>
      ) : (
        <Progress label={label} steps={steps} current={run.current} status={run.status} />
      )}

      {run.status === "error" && (
        <ErrorState
          title={flow === "datasheet" ? "La datasheet n'a pas pu être lue" : "La photo n'a pas pu être analysée"}
          description={
            flow === "datasheet"
              ? "Le PDF est peut-être protégé ou scanné en mauvaise qualité. Réessayez ou importez un autre fichier."
              : "La photo est peut-être floue ou trop sombre. Réessayez ou prenez une nouvelle photo."
          }
          actions={
            <>
              <Button onClick={() => start(null)}>Réessayer</Button>
              <Button variant="secondary" onClick={() => setRun({ current: 0, status: "idle", failAt: null })}>
                Annuler
              </Button>
            </>
          }
        />
      )}

      <div className="flex flex-wrap gap-1 border-t border-gray-200 pt-2">
        <Button variant="secondary" disabled={run.status === "running"} onClick={() => start(null)}>
          Simuler
        </Button>
        <Button variant="ghost" disabled={run.status === "running"} onClick={() => start(1)}>
          Simuler un échec
        </Button>
      </div>
    </Card>
  );
}
