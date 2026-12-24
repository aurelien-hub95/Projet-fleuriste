import { useState, useMemo } from "react";
import { SlidersHorizontal, Star } from "lucide-react";
import { shopMenus, shopProducts, priceRanges } from "../../data/mockData.js";

export default function ShopPage({ slug, onAddToCart, onProductClick, onNavigate }) {
  const [activeRangeId, setActiveRangeId] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);

  const menu = shopMenus[slug];
  const products = shopProducts[slug] || [];
  const activeRange = priceRanges.find((r) => r.id === activeRangeId);

  const filteredProducts = useMemo(() => {
    return products.filter(
      (p) => p.price >= activeRange.min && p.price <= activeRange.max
    );
  }, [products, activeRange]);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <button
        onClick={() => onNavigate && onNavigate("home")}
        className="font-sans text-sm text-gray-500 hover:text-ink transition-colors mb-6"
      >
        ← Retour
      </button>

      <h1 className="font-serif text-3xl text-ink mb-6">{menu?.label || "Boutique"}</h1>

      <div className="flex items-center border-y border-gray-200 mb-8 relative">
        <button
          onClick={() => setFilterOpen((o) => !o)}
          className="flex items-center gap-2 px-4 py-3 font-sans text-sm text-ink border-r border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <SlidersHorizontal size={16} />
          Filtrer par prix
        </button>

        {filterOpen && (
          <div className="absolute left-0 top-full mt-1 bg-white border border-gray-200 shadow-lg rounded-lg p-2 z-20 w-56">
            {priceRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => {
                  setActiveRangeId(range.id);
                  setFilterOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md font-sans text-sm transition-colors ${
                  range.id === activeRangeId
                    ? "bg-ink text-white"
                    : "hover:bg-gray-100 text-ink"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="font-sans text-sm text-gray-500">
          Aucun produit dans cette tranche de prix.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="flex flex-col items-center text-center">
              <button onClick={() => onProductClick && onProductClick(product)} className="w-full">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover bg-beige mb-3"
                />
                <h3 className="font-serif text-base text-ink">{product.name}</h3>
                <p className="font-sans text-sm text-ink mb-1">{product.price} €</p>
              </button>
              {product.rating && (
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  <span className="font-sans text-xs text-gray-500 ml-1">
                    ({product.reviews})
                  </span>
                </div>
              )}
              <button
                onClick={() => onAddToCart && onAddToCart(product)}
                className="mt-3 bg-ink text-white font-sans uppercase text-xs font-medium px-6 py-2.5 hover:opacity-90 transition-opacity"
              >
                Acheter
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}