"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../components/ui/button";
import { useAccess } from "../lib/access";
import { roleLabel } from "../lib/permissions";
import { ErrorState } from "../components/ui/error-state";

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
  // A read-only role (Lecteur) can look at scans but not launch one (HMX-002).
  const { ready, can, currentUser } = useAccess();
  const readOnly = can("scanner") === "read";

  // Switched to a read-only role while the camera is on: turn it off.
  useEffect(() => {
    if (readOnly && streamRef.current) stopCamera();
  }, [readOnly]);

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
    <div className="space-y-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-900">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`h-full w-full object-cover ${status === "on" ? "" : "hidden"}`}
        />
        {status !== "on" && (
          <p className="absolute inset-0 flex items-center justify-center px-3 text-center text-sm text-gray-400">
            {status === "starting" ? "Activation de la caméra…" : "Caméra éteinte"}
          </p>
        )}
      </div>

      {status === "error" ? (
        <ErrorState
          title="Caméra indisponible"
          description={message}
          actions={<Button onClick={startCamera}>Réessayer</Button>}
        />
      ) : status === "on" ? (
        <Button variant="secondary" onClick={stopCamera} className="w-full sm:w-auto">
          Arrêter la caméra
        </Button>
      ) : (
        <div className="space-y-1">
          <Button onClick={startCamera} disabled={status === "starting" || readOnly || !ready} className="w-full sm:w-auto">
            Activer la caméra
          </Button>
          {readOnly && (
            <p className="text-sm text-gray-600">
              Votre rôle ({roleLabel(currentUser.role)}) permet de consulter les scans, pas d&apos;en lancer.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
