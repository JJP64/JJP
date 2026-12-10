import type { Metadata } from "next";
import { ModuleGate, ReadOnlyBadge } from "../components/access";
import CameraPreview from "./camera-preview";

export const metadata: Metadata = {
  title: "Caméra · HMI Explorer",
};

export default function CameraPage() {
  return (
    <ModuleGate module="scanner">
      <main className="mx-auto w-full max-w-2xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Test de la caméra
          </h1>
          <ReadOnlyBadge module="scanner" />
        </div>
        <p className="mt-1 text-gray-600">
          Vérifiez que HMI Explorer peut utiliser la caméra de votre appareil.
          Aucune image n&apos;est enregistrée ni envoyée.
        </p>
        <div className="mt-3">
          <CameraPreview />
        </div>
      </main>
    </ModuleGate>
  );
}
