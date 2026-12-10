import type { ModuleId } from "../lib/permissions";
import { ModuleGate, ReadOnlyBadge } from "./access";
import { Badge } from "./ui/badge";
import { ButtonLink } from "./ui/button";
import { Card } from "./ui/card";

// Page shown for a module that is not built yet (HMX-012).
// Respects the rights of the current role (HMX-002): "Accès réservé" or "Lecture seule".

type ModulePlaceholderProps = {
  title: string;
  description: string;
  epic: string;
  module: ModuleId;
};

export default function ModulePlaceholder({ title, description, epic, module }: ModulePlaceholderProps) {
  return (
    <ModuleGate module={module}>
      <main className="mx-auto w-full max-w-6xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{title}</h1>
          <ReadOnlyBadge module={module} />
        </div>
        <Card className="mt-3 flex max-w-2xl flex-col items-start gap-2 border-dashed">
          <Badge>Bientôt disponible</Badge>
          <p className="text-gray-600">{description}</p>
          <p className="text-sm text-gray-500">Prévu dans l&apos;épic {epic} du backlog.</p>
          <ButtonLink href="/" variant="secondary">
            Retour au tableau de bord
          </ButtonLink>
        </Card>
      </main>
    </ModuleGate>
  );
}
