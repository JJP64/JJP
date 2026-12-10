import type { Metadata } from "next";
import ModulePlaceholder from "../components/module-placeholder";

export const metadata: Metadata = { title: "Référentiel APEM · HMI Explorer" };

export default function ReferentielPage() {
  return (
    <ModulePlaceholder
      title="Référentiel APEM"
      description="Les produits APEM structurés, qui servent de référence à toutes les comparaisons."
      module="referentiel"
      epic="E2"
    />
  );
}
