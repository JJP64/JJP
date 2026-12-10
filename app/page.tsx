import Dashboard from "./dashboard";
import { comparisons, news, scans } from "./lib/sample-data";

// Home page of HMI Explorer: the dashboard (HMX-011), fed with made-up sample data
// until the news, comparison and scanner modules exist. The header and navigation
// come from the shared AppShell (HMX-012).

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
        Tableau de bord
      </h1>
      <Dashboard news={news} comparisons={comparisons} scans={scans} />
    </main>
  );
}
