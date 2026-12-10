"use client";

import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardText, CardTitle } from "../components/ui/card";
import { Table } from "../components/ui/table";
import { useAccess } from "../lib/access";
import { matrix, modules, roles, type Access, type Role } from "../lib/permissions";

// Users and roles screen of the Admin module (HMX-002).

const accessBadge: Record<Access, { label: string; tone: "accent" | "neutral" | "danger" }> = {
  write: { label: "Modification", tone: "accent" },
  read: { label: "Lecture", tone: "neutral" },
  none: { label: "Aucun accès", tone: "danger" },
};

export default function RolesAdmin() {
  const { users, currentUser, setRole, isLastAdmin, reset } = useAccess();

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <CardTitle>Utilisateurs et rôles</CardTitle>
            <CardText>
              Le nouveau rôle s&apos;applique tout de suite, sans reconnexion. Utilisateurs fictifs, en
              attendant la connexion Microsoft (HMX-001).
            </CardText>
          </div>
          <Button variant="ghost" onClick={reset}>
            Réinitialiser les exemples
          </Button>
        </div>
        <div className="mt-3">
          <Table
            caption="Utilisateurs et leur rôle"
            headers={["Utilisateur", "Rôle"]}
            rows={users.map((user) => [
              <span key="name" className="flex items-center gap-1">
                <span className="font-medium text-gray-900">{user.name}</span>
                {user.id === currentUser.id && <Badge tone="accent">Vous</Badge>}
              </span>,
              <span key="role" className="flex flex-wrap items-center gap-1">
                <select
                  aria-label={`Rôle de ${user.name}`}
                  aria-describedby={isLastAdmin(user.id) ? "last-admin-note" : undefined}
                  value={user.role}
                  disabled={isLastAdmin(user.id)}
                  onChange={(e) => setRole(user.id, e.target.value as Role)}
                  className="h-5 rounded-lg border border-gray-300 bg-gray-50 px-1 text-sm text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
                >
                  {roles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.label}
                    </option>
                  ))}
                </select>
                {isLastAdmin(user.id) && (
                  <span id="last-admin-note" className="text-xs text-gray-500">
                    Seul administrateur : nommez-en un autre d&apos;abord
                  </span>
                )}
              </span>,
            ])}
          />
        </div>
      </Card>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">Droits par module</h2>
        <p className="mt-1 text-sm text-gray-600">
          Ce que chaque rôle peut faire dans chaque module. « Lecture » : consulter sans rien modifier.
        </p>
        <div className="mt-2">
          <Table
            caption="Matrice des droits par rôle et par module"
            headers={["Module", ...roles.map((role) => role.label)]}
            rows={modules.map((module) => [
              <span key="module" className="font-medium text-gray-900">
                {module.label}
              </span>,
              ...roles.map((role) => {
                const right = matrix[role.id][module.id];
                const badge = accessBadge[right.access];
                return (
                  <span key={role.id} className="flex items-center gap-1">
                    <Badge tone={badge.tone}>{badge.label}</Badge>
                    {right.note && <span className="text-xs text-gray-500">{right.note}</span>}
                  </span>
                );
              }),
            ])}
          />
        </div>
        <ul className="mt-2 space-y-1 text-sm text-gray-600">
          {roles.map((role) => (
            <li key={role.id}>
              <span className="font-semibold text-gray-900">{role.label}</span> : {role.description}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
