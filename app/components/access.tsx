"use client";

import type { ReactNode } from "react";
import { useAccess } from "../lib/access";
import { modules, roleLabel, type ModuleId } from "../lib/permissions";
import { Badge } from "./ui/badge";
import { ButtonLink } from "./ui/button";
import { Card } from "./ui/card";

// Building blocks of roles and permissions (HMX-002).

// "You are: …" picker of the current (made-up) user, until the Microsoft sign-in (HMX-001).
export function UserSwitcher({ compact = false }: { compact?: boolean }) {
  const { users, currentUser, setCurrentUser } = useAccess();
  return (
    <label className="block min-w-0">
      <span className={compact ? "sr-only" : "block px-1 text-xs font-medium text-gray-500"}>Vous êtes</span>
      <select
        value={currentUser.id}
        onChange={(e) => setCurrentUser(e.target.value)}
        className={`h-5 w-full min-w-0 rounded-lg border border-gray-300 bg-gray-50 px-1 text-sm text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          compact ? "max-w-20" : "mt-1"
        }`}
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name} · {roleLabel(user.role)}
          </option>
        ))}
      </select>
    </label>
  );
}

// Initials of the current user, for the collapsed sidebar.
export function UserInitials() {
  const { currentUser } = useAccess();
  const initials = currentUser.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
  const label = `${currentUser.name} · ${roleLabel(currentUser.role)}`;
  return (
    <span
      title={label}
      aria-label={label}
      className="mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary"
    >
      {initials}
    </span>
  );
}

// "Lecture seule" badge, shown next to a module title when the role can only look.
export function ReadOnlyBadge({ module }: { module: ModuleId }) {
  const { can } = useAccess();
  if (can(module) !== "read") return null;
  return <Badge tone="warning">Lecture seule</Badge>;
}

// Shows the page only if the current role has access to the module; otherwise "Accès réservé".
export function ModuleGate({ module, children }: { module: ModuleId; children: ReactNode }) {
  const { can, currentUser } = useAccess();
  if (can(module) !== "none") return <>{children}</>;

  const label = modules.find((m) => m.id === module)?.label ?? module;
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{label}</h1>
      <Card className="mt-3 flex max-w-2xl flex-col items-start gap-2">
        <Badge tone="danger">Accès réservé</Badge>
        <p className="text-gray-600">
          Votre rôle ({roleLabel(currentUser.role)}) ne donne pas accès à ce module. Demandez à un
          administrateur si vous en avez besoin.
        </p>
        <ButtonLink href="/" variant="secondary">
          Retour au tableau de bord
        </ButtonLink>
      </Card>
    </main>
  );
}
