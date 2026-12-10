"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { Button, ButtonLink } from "./components/ui/button";
import { ErrorState } from "./components/ui/error-state";

// Shown by Next.js when a page crashes (HMX-013). The technical details stay in
// the console; the user gets a plain message and two ways out.

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
      <ErrorState
        title="Une erreur est survenue"
        description="Cette page n'a pas pu s'afficher. Réessayez ; si le problème continue, revenez au tableau de bord."
        actions={
          <>
            <Button onClick={() => retry()}>Réessayer</Button>
            <ButtonLink href="/" variant="secondary">
              Retour au tableau de bord
            </ButtonLink>
          </>
        }
      />
    </main>
  );
}
