import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AppShell from "./components/app-shell";
import { themeScript } from "./lib/theme";
import "./globals.css";

// Single sans-serif typeface of the design system (HMX-010).
// next/font self-hosts it: browsers never contact Google.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "HMI Explorer",
  description: "Veille concurrentielle, comparateur de datasheets et HMI Scanner",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the theme script below changes data-theme before React loads.
    <html lang="fr" data-theme="light" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
