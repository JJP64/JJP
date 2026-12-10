import type { Metadata } from "next";
import ModulePlaceholder from "../components/module-placeholder";

export const metadata: Metadata = { title: "Veille · HMI Explorer" };

export default function VeillePage() {
  return (
    <ModulePlaceholder
      title="Veille concurrentielle"
      description="Suivez les actualités des concurrents (sites web et LinkedIn) et lisez un résumé par concurrent."
      module="veille"
      epic="E3"
    />
  );
}
