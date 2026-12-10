import type { Metadata } from "next";
import { ButtonLink } from "../components/ui/button";
import CameraPreview from "./camera-preview";

export const metadata: Metadata = {
  title: "Caméra · HMI Explorer",
};

export default function CameraPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
      <ButtonLink href="/" variant="ghost" className="-ml-2">
        ← Accueil
      </ButtonLink>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
        Test de la caméra
      </h1>
      <p className="mt-1 text-gray-600">
        Vérifiez que HMI Explorer peut utiliser la caméra de votre appareil.
        Aucune image n&apos;est enregistrée ni envoyée.
      </p>
      <div className="mt-3">
        <CameraPreview />
      </div>
    </main>
  );
}
