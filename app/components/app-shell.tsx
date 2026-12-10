"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import { UserInitials, UserSwitcher } from "./access";
import { Badge } from "./ui/badge";
import { useAccess } from "../lib/access";
import { moduleForPath } from "../lib/permissions";
import { ThemeToggle } from "./theme-toggle";
import { collapseIcon, designSystemIcon, isActive, navItems } from "./nav-items";

// Frame shared by every page (HMX-012):
// - from 768 px: a left sidebar that can be collapsed to icons only (choice remembered);
// - below 768 px: a top bar with the logo and a bottom tab bar with the modules.
// Modules the current role cannot open are hidden (HMX-002).

// ---- Collapsed state, remembered in the browser ----

const COLLAPSED_KEY = "hmx:navCollapsed";
const COLLAPSED_EVENT = "hmx:navCollapsed";

function subscribeCollapsed(onChange: () => void) {
  window.addEventListener(COLLAPSED_EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(COLLAPSED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

function writeCollapsed(value: boolean) {
  try {
    localStorage.setItem(COLLAPSED_KEY, value ? "1" : "0");
  } catch {
    // storage blocked: the choice simply is not remembered
  }
  window.dispatchEvent(new Event(COLLAPSED_EVENT));
}

// ---- Shell ----

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const collapsed = useSyncExternalStore(subscribeCollapsed, readCollapsed, () => false);
  const { can } = useAccess();
  const visibleItems = navItems.filter((item) => {
    const itemModule = moduleForPath(item.href);
    return itemModule === null || can(itemModule) !== "none";
  });

  const linkBase =
    "flex h-5 items-center gap-2 rounded-lg px-1 text-sm font-medium transition-colors " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" +
    (collapsed ? " justify-center" : "");

  return (
    <div className="flex min-h-full flex-1">
      {/* Sidebar, from 768 px */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-gray-200 bg-surface p-2 transition-[width] md:flex ${
          collapsed ? "w-10" : "w-30"
        }`}
      >
        <Link
          href="/"
          className="flex h-5 items-center gap-1 overflow-hidden px-1 text-lg font-bold tracking-tight text-primary"
          title="HMI Explorer"
        >
          {collapsed ? "HX" : "HMI Explorer"}
        </Link>
        {!collapsed && <Badge className="ml-1 mt-1 self-start">Version de test</Badge>}

        <nav aria-label="Modules" className="mt-3 flex-1">
          <ul className="space-y-1">
            {visibleItems.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    title={collapsed ? item.label : undefined}
                    className={`${linkBase} ${
                      active
                        ? "bg-primary-soft text-primary"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    {item.icon}
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-1 border-t border-gray-200 pt-2">
          {collapsed ? <UserInitials /> : <UserSwitcher />}
          <Link
            href="/design-system"
            aria-current={isActive("/design-system", pathname) ? "page" : undefined}
            aria-label={collapsed ? "Design system" : undefined}
            title={collapsed ? "Design system" : undefined}
            className={`${linkBase} text-gray-500 hover:bg-gray-100 hover:text-gray-900`}
          >
            {designSystemIcon}
            {!collapsed && <span className="truncate">Design system</span>}
          </Link>
          <ThemeToggle
            showLabel={!collapsed}
            className={`${linkBase} w-full text-gray-500 hover:bg-gray-100 hover:text-gray-900`}
          />
          <button
            type="button"
            onClick={() => writeCollapsed(!collapsed)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Déplier le menu" : "Replier le menu"}
            title={collapsed ? "Déplier le menu" : "Replier le menu"}
            className={`${linkBase} w-full text-gray-500 hover:bg-gray-100 hover:text-gray-900`}
          >
            <span className={`transition-transform ${collapsed ? "rotate-180" : ""}`}>{collapseIcon}</span>
            {!collapsed && <span>Replier le menu</span>}
          </button>
        </div>
      </aside>

      {/* Page content; leaves room for the bottom tab bar on mobile */}
      <div className="flex min-w-0 flex-1 flex-col pb-8 md:pb-0">
        <header className="flex items-center justify-between gap-1 border-b border-gray-200 bg-surface px-2 py-2 md:hidden">
          <Link href="/" className="whitespace-nowrap text-lg font-bold tracking-tight text-primary">
            HMI Explorer
          </Link>
          <div className="flex min-w-0 items-center gap-1">
            {/* Not enough room for the badge next to the user picker on small phones */}
            <span className="hidden sm:block">
              <Badge>Version de test</Badge>
            </span>
            <UserSwitcher compact />
            <ThemeToggle className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" />
          </div>
        </header>
        {children}
      </div>

      {/* Bottom tab bar, below 768 px */}
      <nav
        aria-label="Modules"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-gray-200 bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid h-8" style={{ gridTemplateColumns: `repeat(${visibleItems.length}, minmax(0, 1fr))` }}>
          {visibleItems.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-full flex-col items-center justify-center text-[11px] font-medium ${
                    active ? "text-primary" : "text-gray-500"
                  }`}
                >
                  {item.icon}
                  <span className="max-w-full truncate">{item.short}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
