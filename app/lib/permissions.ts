// Roles and permissions (HMX-002): the single place that says who can do what.
// Roles come from the functional spec (docs/HMI Explorer – Spécification fonctionnelle.pdf).

export type Role = "admin" | "chef-produit" | "commercial" | "lecteur";

export const roles: { id: Role; label: string; description: string }[] = [
  { id: "admin", label: "Administrateur", description: "Gère utilisateurs, sources, concurrents, quotas IA et référentiel APEM" },
  { id: "chef-produit", label: "Chef produit", description: "Crée et valide les comparatifs, corrige les extractions, configure alertes et mots-clés" },
  { id: "commercial", label: "Commercial", description: "Consulte la veille, lance des scans terrain, exporte les comparatifs" },
  { id: "lecteur", label: "Lecteur", description: "Consultation seule" },
];

export function roleLabel(role: Role): string {
  return roles.find((r) => r.id === role)?.label ?? role;
}

export type ModuleId = "veille" | "comparateur" | "scanner" | "referentiel" | "admin";

export const modules: { id: ModuleId; label: string; href: string }[] = [
  { id: "veille", label: "Veille", href: "/veille" },
  { id: "comparateur", label: "Comparateur", href: "/comparateur" },
  { id: "scanner", label: "Scanner", href: "/camera" },
  { id: "referentiel", label: "Référentiel APEM", href: "/referentiel" },
  { id: "admin", label: "Admin", href: "/admin" },
];

// none: the module is hidden and its page shows "Accès réservé".
// read: the user can look but not change anything ("Lecture seule").
// write: the user can create and change things.
export type Access = "none" | "read" | "write";

type Right = { access: Access; note?: string };

// The rights matrix, by role then by module.
export const matrix: Record<Role, Record<ModuleId, Right>> = {
  admin: {
    veille: { access: "write" },
    comparateur: { access: "write" },
    scanner: { access: "write" },
    referentiel: { access: "write" },
    admin: { access: "write" },
  },
  "chef-produit": {
    veille: { access: "write", note: "alertes et mots-clés" },
    comparateur: { access: "write" },
    scanner: { access: "write" },
    referentiel: { access: "read" },
    admin: { access: "none" },
  },
  commercial: {
    veille: { access: "read" },
    comparateur: { access: "read", note: "+ export" },
    scanner: { access: "write", note: "scans terrain" },
    referentiel: { access: "read" },
    admin: { access: "none" },
  },
  lecteur: {
    veille: { access: "read" },
    comparateur: { access: "read" },
    scanner: { access: "read" },
    referentiel: { access: "read" },
    admin: { access: "none" },
  },
};

export function isRole(value: unknown): value is Role {
  return roles.some((r) => r.id === value);
}

export function accessTo(role: Role, module: ModuleId): Access {
  return matrix[role]?.[module]?.access ?? "none";
}

const accessOrder: Access[] = ["none", "read", "write"];

// The lowest right any role has on a module: what everyone can at least do.
export function lowestAccess(module: ModuleId): Access {
  return roles
    .map((r) => accessTo(r.id, module))
    .reduce((low, a) => (accessOrder.indexOf(a) < accessOrder.indexOf(low) ? a : low), "write");
}

// Module of a page address, or null for pages open to everyone (home, design system…).
export function moduleForPath(pathname: string): ModuleId | null {
  const found = modules.find((m) => pathname === m.href || pathname.startsWith(`${m.href}/`));
  return found ? found.id : null;
}
