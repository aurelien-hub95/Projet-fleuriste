import { useEffect } from "react";
import { Check } from "lucide-react";

export default function Toast({ message, image, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] animate-toast-in w-[calc(100%-2rem)] max-w-sm px-4 sm:px-0 sm:w-auto">
      <div className="flex items-center gap-3 bg-ink text-cream px-5 py-3 rounded-sm shadow-lg">
        {image && (
          <img
            src={image}
            alt=""
            className="w-9 h-9 object-cover rounded-sm flex-shrink-0"
          />
        )}
        <div className="w-5 h-5 rounded-full border border-cream/40 flex items-center justify-center flex-shrink-0">
          <Check size={12} strokeWidth={3} />
        </div>
        <span className="font-sans text-sm">{message}</span>
      </div>
    </div>
  );
}