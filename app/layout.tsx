import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AppShell from "./components/app-shell";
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
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
