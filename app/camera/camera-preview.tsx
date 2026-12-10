"use client";

import { useEffect, useRef, useState } from "react";

// Shows a live preview of the device camera. Nothing is recorded or sent anywhere:
// this only proves that the browser can access the camera (HMX-004).

type Status = "idle" | "starting" | "on" | "error";

function errorMessage(error: unknown): string {
  const name = error instanceof DOMException ? error.name : "";
  if (name === "NotAllowedError") {
    return "L'accès à la caméra a été refusé. Autorisez-le dans les réglages du navigateur, puis réessayez.";
  }
  if (name === "NotFoundError" || name === "OverconstrainedError") {
    return "Aucune caméra n'a été trouvée sur cet appareil.";
  }
  if (name === "NotReadableError") {
    return "La caméra est déjà utilisée par une autre application.";
  }
  return "Impossible d'activer la caméra.";
}

export default function CameraPreview() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus("idle");
  }

  async function startCamera() {
    // The camera API only exists on secure pages (HTTPS or localhost).
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      setMessage(
        "Ce navigateur ne donne pas accès à la caméra. La page doit être ouverte en HTTPS.",
      );
      return;
    }
    setStatus("starting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } }, // rear camera on phones
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setStatus("on");
    } catch (error) {
      setStatus("error");
      setMessage(errorMessage(error));
    }
  }

  // Turn the camera off when the user leaves the page.
  useEffect(() => {
    return () => streamRef.current?.getTracks().forEach((track) => track.stop());
  }, []);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-900">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`h-full w-full object-cover ${status === "on" ? "" : "hidden"}`}
        />
        {status !== "on" && (
          <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-zinc-400">
            {status === "starting" ? "Activation de la caméra…" : "Caméra éteinte"}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {message}
        </p>
      )}

      {status === "on" ? (
        <button
          type="button"
          onClick={stopCamera}
          className="w-full rounded-lg border border-zinc-300 bg-white px-5 py-3 font-medium text-zinc-800 hover:bg-zinc-100 sm:w-auto"
        >
          Arrêter la caméra
        </button>
      ) : (
        <button
          type="button"
          onClick={startCamera}
          disabled={status === "starting"}
          className="w-full rounded-lg bg-zinc-900 px-5 py-3 font-medium text-white hover:bg-zinc-700 disabled:opacity-50 sm:w-auto"
        >
          Activer la caméra
        </button>
      )}
    </div>
  );
}
