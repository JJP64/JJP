import type { Metadata } from "next";
import ModulePlaceholder from "../components/module-placeholder";

export const metadata: Metadata = { title: "Admin · HMI Explorer" };

export default function AdminPage() {
  return (
    <ModulePlaceholder
      title="Administration"
      description="Gérez les utilisateurs, les rôles, les sources de veille et la conservation des données."
      epic="E7"
    />
  );
}
