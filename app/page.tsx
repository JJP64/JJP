import Link from "next/link";
import { Badge } from "./components/ui/badge";
import { Card, CardText, CardTitle } from "./components/ui/card";

// Home page of HMI Explorer. The modules below are placeholders for the epics of the
// backlog; only the camera test (HMX-004) works for now.

const modules = [
  {
    title: "Veille concurrentielle",
    description: "Actualités et résumés par concurrent.",
    href: null,
  },
  {
    title: "Comparateur de datasheets",
    description: "Comparer un produit concurrent aux produits APEM.",
    href: null,
  },
  {
    title: "HMI Scanner",
    description: "Photographier une HMI pour l'identifier. Testez d'abord la caméra.",
    href: "/camera",
  },
];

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
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Bienvenue sur HMI Explorer
        </h1>
        <p className="mt-2 max-w-2xl text-gray-600 sm:text-lg">
          Veille concurrentielle, comparaison de datasheets et identification
          d&apos;HMI, au même endroit.
        </p>

        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <li key={module.title}>
              {module.href ? (
                <Link
                  href={module.href}
                  className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Card className="h-full transition-colors group-hover:border-gray-400">
                    <CardTitle>{module.title}</CardTitle>
                    <CardText>{module.description}</CardText>
                    <p className="mt-2 text-sm font-medium text-accent">Tester la caméra →</p>
                  </Card>
                </Link>
              ) : (
                <Card className="h-full border-dashed">
                  <CardTitle className="text-gray-600">{module.title}</CardTitle>
                  <CardText>{module.description}</CardText>
                  <Badge className="mt-2">Bientôt disponible</Badge>
                </Card>
              )}
            </li>
          ))}
        </ul>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-2 py-3 text-sm text-gray-500 sm:px-3">
        <Link href="/design-system" className="hover:text-gray-900">
          Design system
        </Link>
      </footer>
    </>
  );
}
