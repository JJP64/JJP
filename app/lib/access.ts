import { useCallback, useMemo, useSyncExternalStore } from "react";
import { accessTo, isRole, lowestAccess, type Access, type ModuleId, type Role } from "./permissions";

// Current user and roles (HMX-002), for client components only.
//
// TEMPORARY: until the Microsoft sign-in (HMX-001) exists, users are made-up examples and the
// current user is picked in the menu. Everything is kept in this browser (localStorage), so it
// is a demo of the rights, not a security barrier. A role change applies at once on every page
// and in other open tabs, without signing in again.

export type User = { id: string; name: string; role: Role };

// Made-up sample users. No real person.
export const sampleUsers: User[] = [
  { id: "u1", name: "Camille Durand", role: "admin" },
  { id: "u2", name: "Léo Bernard", role: "chef-produit" },
  { id: "u3", name: "Inès Moreau", role: "commercial" },
  { id: "u4", name: "Sarah Lefèvre", role: "commercial" },
  { id: "u5", name: "Hugo Petit", role: "lecteur" },
];

const STORAGE_KEY = "hmx:access";
const CHANGE_EVENT = "hmx:access";

type Stored = { currentUserId?: string; roles: Record<string, Role> };

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// The raw stored text is the snapshot: a string, so React can compare it cheaply.
function readRaw(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

// Reads the stored text and keeps only valid values, so damaged or outdated data
// (unknown user, removed role…) is ignored instead of breaking the app.
function parse(raw: string): Stored {
  let data: unknown;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = null;
  }
  const stored: Stored = { roles: {} };
  if (typeof data !== "object" || data === null || Array.isArray(data)) return stored;

  const { currentUserId, roles } = data as Record<string, unknown>;
  if (typeof currentUserId === "string" && sampleUsers.some((u) => u.id === currentUserId)) {
    stored.currentUserId = currentUserId;
  }
  if (typeof roles === "object" && roles !== null && !Array.isArray(roles)) {
    for (const [id, role] of Object.entries(roles)) {
      if (sampleUsers.some((u) => u.id === id) && isRole(role)) stored.roles[id] = role;
    }
  }
  return stored;
}

function usersFrom(stored: Stored): User[] {
  return sampleUsers.map((u) => ({ ...u, role: stored.roles[u.id] ?? u.role }));
}

function write(stored: Stored) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // storage blocked: the change lasts until the page is reloaded
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function resetAccess() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage blocked: nothing was saved anyway
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const noSubscribe = () => () => {};

export function useAccess() {
  // false on the server and during hydration, true once the browser value is known.
  // Until then, nothing role-specific is shown (no flash of the admin view).
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false);
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const stored = useMemo(() => parse(raw), [raw]);

  const users = useMemo(() => usersFrom(stored), [stored]);
  const currentUser = users.find((u) => u.id === stored.currentUserId) ?? users[0];
  const adminCount = users.filter((u) => u.role === "admin").length;

  // The app always keeps at least one administrator, so the Admin module stays reachable.
  const isLastAdmin = useCallback(
    (id: string) => adminCount === 1 && users.find((u) => u.id === id)?.role === "admin",
    [adminCount, users],
  );

  const setCurrentUser = useCallback((id: string) => write({ ...parse(readRaw()), currentUserId: id }), []);
  const setRole = useCallback((id: string, role: Role) => {
    const current = parse(readRaw());
    const next = { ...current, roles: { ...current.roles, [id]: role } };
    if (!usersFrom(next).some((u) => u.role === "admin")) return; // would remove the last admin
    write(next);
  }, []);

  // Before the browser value is known, use the lowest right any role has.
  const can = useCallback(
    (module: ModuleId): Access => (ready ? accessTo(currentUser.role, module) : lowestAccess(module)),
    [ready, currentUser.role],
  );

  return { ready, users, currentUser, setCurrentUser, setRole, isLastAdmin, reset: resetAccess, can };
}
