import type { Metadata } from "next";
import { ButtonLink } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { EmptyState } from "./components/ui/empty-state";

// Shown by Next.js for an address that does not exist (HMX-013).

export const metadata: Metadata = { title: "Page introuvable · HMI Explorer" };

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
      <Card>
        <EmptyState
          title="Page introuvable"
          description="Cette adresse ne correspond à aucune page de HMI Explorer. Le lien est peut-être ancien ou mal recopié."
          action={<ButtonLink href="/">Retour au tableau de bord</ButtonLink>}
        />
      </Card>
    </main>
  );
}
