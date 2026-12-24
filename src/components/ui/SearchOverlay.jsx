import { useState, useMemo, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { shopProducts, occasionProducts } from "../../data/mockData.js";

const topSearches = ["Roses", "Pivoines", "Orchidées"];
const quickLinks = [
  "Livraison Le Jour Même",
  "Conseils d'Entretien",
  "Meilleures Ventes",
];

// Enlève les accents, met en minuscule, et retire un "s" final
// pour matcher singulier/pluriel simplement (rose / roses).
function normalize(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/s$/, "");
}

export default function SearchOverlay({ isOpen, onClose, onProductClick }) {
  const [query, setQuery] = useState("");
  const wrapperRef = useRef(null);

  const allProducts = useMemo(() => {
    const fromShop = Object.values(shopProducts).flat();
    const fromOccasions = Object.values(occasionProducts).flat();
    const merged = [...fromShop, ...fromOccasions];
    const seen = new Set();
    return merged.filter((p) => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });
  }, []);

  const suggestions = useMemo(() => {
    if (!query.trim()) return allProducts.slice(0, 8);
    const q = normalize(query);
    return allProducts.filter((p) => normalize(p.name).includes(q));
  }, [query, allProducts]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div ref={wrapperRef} className="absolute inset-x-0 top-full z-[90] bg-white border-t border-gray-200 shadow-xl">
      <div className="max-w-[1400px] mx-auto px-6 py-10 relative">
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-6 right-6 hover:opacity-70 transition-opacity"
        >
          <X size={22} />
        </button>

        <div className="flex items-center gap-3 border-b border-gray-200 pb-4 mb-10 max-w-2xl">
          <Search size={20} className="text-ink flex-shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Roses, pivoines, anniversaire..."
            className="w-full font-serif text-xl outline-none placeholder:text-gray-400"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="font-sans uppercase text-xs tracking-wide text-gray-400 mb-4">
                Recherches Populaires
              </h3>
              <div className="flex flex-wrap gap-2">
                {topSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="font-serif text-sm border border-gray-200 rounded-full px-4 py-1.5 hover:border-gold transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-sans uppercase text-xs tracking-wide text-gray-400 mb-4">
                Liens Utiles
              </h3>
              <div className="flex flex-col gap-3">
                {quickLinks.map((link) => (
                  <span
                    key={link}
                    className="font-serif text-sm text-ink hover:text-gold transition-colors cursor-pointer"
                  >
                    {link}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans uppercase text-xs tracking-wide text-gray-400 mb-4">
              {query.trim() ? "Résultats" : "Suggestions"}
            </h3>
            {suggestions.length === 0 ? (
              <p className="font-sans text-sm text-gray-500">
                Aucun résultat pour « {query} ».
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-6">
                {suggestions.slice(0, 8).map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onProductClick && onProductClick(product);
                      onClose();
                    }}
                    className="flex flex-col items-center text-center"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full aspect-square object-cover bg-cream mb-2 rounded-sm"
                    />
                    <span className="font-serif text-sm text-ink leading-tight">
                      {product.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}