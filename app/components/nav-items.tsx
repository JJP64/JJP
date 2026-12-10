import type { ReactNode } from "react";

// Modules of the navigation (HMX-012), in menu order.
// `short` is the label used in the mobile bottom tab bar, where space is tight.

export type NavItem = {
  href: string;
  label: string;
  short: string;
  icon: ReactNode;
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {children}
    </svg>
  );
}

export const navItems: NavItem[] = [
  {
    href: "/",
    label: "Accueil",
    short: "Accueil",
    icon: (
      <Icon>
        <path d="M3 11l9-7 9 7" />
        <path d="M5 10v10h14V10" />
      </Icon>
    ),
  },
  {
    href: "/veille",
    label: "Veille",
    short: "Veille",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h10M7 12h10M7 16h6" />
      </Icon>
    ),
  },
  {
    href: "/comparateur",
    label: "Comparateur",
    short: "Comparer",
    icon: (
      <Icon>
        <rect x="3" y="4" width="7" height="16" rx="1.5" />
        <rect x="14" y="4" width="7" height="16" rx="1.5" />
      </Icon>
    ),
  },
  {
    href: "/camera",
    label: "Scanner",
    short: "Scanner",
    icon: (
      <Icon>
        <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
        <circle cx="12" cy="12" r="3" />
      </Icon>
    ),
  },
  {
    href: "/referentiel",
    label: "Référentiel APEM",
    short: "APEM",
    icon: (
      <Icon>
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </Icon>
    ),
  },
  {
    href: "/admin",
    label: "Admin",
    short: "Admin",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
      </Icon>
    ),
  },
];

export const collapseIcon = (
  <Icon>
    <path d="M15 6l-6 6 6 6" />
  </Icon>
);

export const designSystemIcon = (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <circle cx="8.5" cy="10" r="1" />
    <circle cx="12" cy="7.5" r="1" />
    <circle cx="15.5" cy="10" r="1" />
    <path d="M12 21a3 3 0 0 1 0-6h1.5" />
  </Icon>
);

export function isActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
