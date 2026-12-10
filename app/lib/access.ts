import { useCallback, useMemo, useSyncExternalStore } from "react";
import { accessTo, type Access, type ModuleId, type Role } from "./permissions";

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

type Stored = { currentUserId?: string; roles?: Record<string, Role> };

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

function parse(raw: string): Stored {
  try {
    return raw ? (JSON.parse(raw) as Stored) : {};
  } catch {
    return {};
  }
}

function write(stored: Stored) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // storage blocked: the change lasts until the page is reloaded
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useAccess() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const stored = useMemo(() => parse(raw), [raw]);

  const users = useMemo(
    () => sampleUsers.map((u) => ({ ...u, role: stored.roles?.[u.id] ?? u.role })),
    [stored],
  );
  const currentUser = users.find((u) => u.id === stored.currentUserId) ?? users[0];

  const setCurrentUser = useCallback((id: string) => write({ ...parse(readRaw()), currentUserId: id }), []);
  const setRole = useCallback((id: string, role: Role) => {
    const current = parse(readRaw());
    write({ ...current, roles: { ...current.roles, [id]: role } });
  }, []);
  const reset = useCallback(() => write({}), []);

  const can = useCallback((module: ModuleId): Access => accessTo(currentUser.role, module), [currentUser.role]);

  return { users, currentUser, setCurrentUser, setRole, reset, can };
}
