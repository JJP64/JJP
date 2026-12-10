import type { Metadata } from "next";
import ModulePlaceholder from "../components/module-placeholder";

export const metadata: Metadata = { title: "Comparateur · HMI Explorer" };

export default function ComparateurPage() {
  return (
    <ModulePlaceholder
      title="Comparateur de datasheets"
      description="Importez la datasheet PDF d'un produit concurrent et comparez-la aux produits APEM."
      module="comparateur"
      epic="E4"
    />
  );
}
