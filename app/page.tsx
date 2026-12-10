import Link from "next/link";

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
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-lg font-bold tracking-tight text-zinc-900">HMI Explorer</span>
          <span className="text-sm text-zinc-500">Version de test</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Bienvenue sur HMI Explorer
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-600 sm:text-lg">
          Veille concurrentielle, comparaison de datasheets et identification
          d&apos;HMI, au même endroit.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const content = (
              <>
                <h2 className="font-semibold text-zinc-900">{module.title}</h2>
                <p className="mt-2 text-sm text-zinc-600">{module.description}</p>
                <p className="mt-4 text-sm font-medium text-zinc-900">
                  {module.href ? "Tester la caméra →" : "Bientôt disponible"}
                </p>
              </>
            );
            return (
              <li key={module.title}>
                {module.href ? (
                  <Link
                    href={module.href}
                    className="block h-full rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-400 hover:shadow-sm"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="h-full rounded-xl border border-dashed border-zinc-200 bg-white p-5 opacity-70">
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
