import Link from "next/link";
import { Badge } from "./components/ui/badge";
import Dashboard from "./dashboard";
import { comparisons, news, scans } from "./lib/sample-data";

// Home page of HMI Explorer: the dashboard (HMX-011), fed with made-up sample data
// until the news, comparison and scanner modules exist.

export default function Home() {
  return (
    <>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-2 py-2 sm:px-3">
          <span className="text-lg font-bold tracking-tight text-primary">HMI Explorer</span>
          <Badge>Version de test</Badge>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Tableau de bord
        </h1>
        <Dashboard news={news} comparisons={comparisons} scans={scans} />
      </main>

      <footer className="mx-auto w-full max-w-6xl px-2 py-3 text-sm text-gray-500 sm:px-3">
        <Link href="/design-system" className="hover:text-gray-900">
          Design system
        </Link>
      </footer>
    </>
  );
}
