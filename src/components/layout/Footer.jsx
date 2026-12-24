import { ArrowRight, Phone, MapPin, Navigation } from "lucide-react";

const linkColumns = [
  {
    title: "Boutique",
    links: ["Fleurs", "Plantes", "Livraison Express", "Boutique Cadeaux", "Soldes"],
  },
  {
    title: "Meilleures Ventes",
    links: ["Fête des Pères", "Anniversaire", "Fête des Mères", "Condoléances"],
  },
  {
    title: "Aide",
    links: ["Nous Contacter", "FAQ", "Livraison", "Suivre Ma Commande"],
  },
  {
    title: "Entreprise",
    links: ["À Propos", "Carrières", "Presse", "Engagement Durable"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-cream pb-24">
      <div className="max-w-[1400px] mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <p className="font-sans font-semibold text-lg tracking-logo uppercase text-ink mb-4">
            Fleuriste France
          </p>
          <p className="font-serif text-lg mb-5 max-w-sm">
            Abonnez-vous pour -20%, un accès anticipé à nos bouquets en édition
            limitée et des conseils d'entretien utiles
          </p>
          <form className="flex items-center bg-white max-w-sm px-4 py-3">
            <input
              type="email"
              placeholder="Adresse e-mail"
              className="flex-1 outline-none font-sans text-sm bg-transparent"
            />
            <button type="submit" aria-label="S'abonner">
              <ArrowRight size={18} className="text-ink" />
            </button>
          </form>

          <div className="mt-8 space-y-3">
            <p className="font-sans text-xs font-bold uppercase mb-3">Nous trouver</p>

            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-ink mt-0.5 shrink-0" />
              <div>
                <p className="font-sans text-sm font-medium">Montlhéry & environs</p>
                <p className="font-sans text-xs text-gray-500">Livraison dans un rayon de 20 km</p>
                <p className="font-sans text-xs text-gray-400">Arpajon · Linas · Brétigny · Longjumeau · Marcoussis</p>
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <a
                href="tel:+33XXXXXXXXX"
                className="flex items-center gap-2 border border-ink px-4 py-2 font-sans text-sm hover:bg-ink hover:text-white transition-colors"
              >
                <Phone size={14} />
                Appeler
              </a>
              
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-ink px-4 py-2 font-sans text-sm hover:bg-ink hover:text-white transition-colors"
              >
                <Navigation size={14} />
                Itinéraire
              </a>
            </div>
          </div>
        </div>

        {linkColumns.map((col) => (
          <div key={col.title}>
            <h4 className="font-sans text-xs font-bold uppercase mb-4">
              {col.title}
            </h4>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="font-serif text-sm hover:opacity-70">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 pt-6 border-t border-gray-300">
        <a href="#" className="font-sans text-sm">
          Livraison Dans Toutes Les Grandes Villes &gt;
        </a>
        <p className="font-sans text-xs text-gray-400 mt-2">
          © 2026 Fleuriste France
        </p>
      </div>
    </footer>
  );
}