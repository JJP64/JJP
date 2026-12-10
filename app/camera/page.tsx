import type { Metadata } from "next";
import Link from "next/link";
import CameraPreview from "./camera-preview";

export const metadata: Metadata = {
  title: "Caméra · HMI Explorer",
};

export default function CameraPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <Link href="/" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
        ← Accueil
      </Link>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        Test de la caméra
      </h1>
      <p className="mt-2 text-zinc-600">
        Vérifiez que HMI Explorer peut utiliser la caméra de votre appareil.
        Aucune image n&apos;est enregistrée ni envoyée.
      </p>
      <div className="mt-6">
        <CameraPreview />
      </div>
    </main>
  );
}
