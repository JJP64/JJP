import type { Metadata } from "next";
import { ModuleGate } from "../components/access";
import { Badge } from "../components/ui/badge";
import RolesAdmin from "./roles-admin";

export const metadata: Metadata = { title: "Admin · HMI Explorer" };

// Admin module: users and roles (HMX-002). Sources, quotas and data retention come with E7.
export default function AdminPage() {
  return (
    <ModuleGate module="admin">
      <main className="mx-auto w-full max-w-6xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Administration</h1>
          <Badge>Données d&apos;exemple</Badge>
        </div>
        <p className="mt-1 max-w-2xl text-gray-600">
          Attribuez un rôle à chaque utilisateur pour contrôler qui peut modifier les sources et les
          référentiels. Sources de veille, quotas et conservation des données : bientôt (épic E7).
        </p>
        <div className="mt-4">
          <RolesAdmin />
        </div>
      </main>
    </ModuleGate>
  );
}
