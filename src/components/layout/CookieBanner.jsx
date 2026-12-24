import { useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-50 border-t border-gray-200 z-50">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-3">
        <p className="font-sans text-xs text-gray-600 max-w-xl">
          Nous utilisons des cookies pour améliorer votre expérience.{" "}
          <a href="#" className="underline">
            En savoir plus
          </a>
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setVisible(false)}
            className="bg-ink text-white font-sans uppercase text-xs px-4 py-2"
          >
            Personnaliser &gt;
          </button>
          <button
            onClick={() => setVisible(false)}
            className="bg-ink text-white font-sans uppercase text-xs px-4 py-2"
          >
            Tout Accepter
          </button>
        </div>
      </div>
    </div>
  );
}