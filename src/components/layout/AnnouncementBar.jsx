import { Phone, Navigation } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-white text-xs sm:text-sm py-2.5 px-4 font-sans flex items-center justify-between">
      <div className="flex items-center gap-4">
        
        <a
          href="tel:+33XXXXXXXXX"
          className="flex items-center gap-1.5 hover:opacity-70 transition-opacity"
        >
          <Phone size={13} />
          <span className="hidden sm:inline">Nous appeler</span>
        </a>
        
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=21+Bis+Rue+Luisant,+91310+Montlhéry,+France"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:opacity-70 transition-opacity"
        >
          <Navigation size={13} />
          <span className="hidden sm:inline">Itinéraire</span>
        </a>
      </div>

      <div className="text-center flex-1">
        La Fête des Pères est le dimanche 21 juin ! Profitez d'un cadeau offert pour l'achat de certaines plantes.{" "}
        <a href="#shop" className="underline underline-offset-2">
          Découvrir
        </a>
      </div>

      <div className="w-28 hidden sm:block" />
    </div>
  );
}