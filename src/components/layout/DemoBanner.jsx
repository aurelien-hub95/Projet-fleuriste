import { useState } from "react";

export default function DemoBanner({ show }) {
  const [dismissed, setDismissed] = useState(false);

  if (!show || dismissed) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white max-w-md w-full p-6 sm:p-8 text-center rounded-sm shadow-xl">
        <p className="font-sans text-sm text-ink leading-relaxed mb-6">
          Aperçu de démonstration, photos et fonctionnalités de commande à personnaliser ensemble
        </p>
        <button
          onClick={() => setDismissed(true)}
          className="bg-ink text-white font-sans uppercase text-xs font-medium px-8 py-3 hover:opacity-90 transition-opacity"
        >
          Compris
        </button>
      </div>
    </div>
  );
}