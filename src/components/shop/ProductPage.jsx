import { Star } from "lucide-react";

const descriptions = [
  "Composé à la main par nos fleuristes, cet arrangement marie fraîcheur et élégance pour sublimer chaque instant.",
  "Une création intemporelle, pensée pour apporter douceur et raffinement à votre intérieur ou à celui d'un proche.",
  "Cueillies au meilleur de leur éclat, ces fleurs racontent une histoire de soin et de passion florale.",
];

function getDescription(id) {
  return descriptions[id % descriptions.length];
}

export default function ProductPage({ product, onAddToCart, onBack }) {
  if (!product) return null;

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-12">
      <button
        onClick={onBack}
        className="font-sans text-sm text-gray-500 hover:text-ink transition-colors mb-8"
      >
        ← Retour
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-cover bg-cream rounded-sm"
        />

        <div className="flex flex-col">
          <h1 className="font-serif text-4xl text-ink mb-3">{product.name}</h1>

          {product.rating && (
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.round(product.rating)
                      ? "fill-gold text-gold"
                      : "text-gray-300"
                  }
                />
              ))}
              {product.reviews && (
                <span className="font-sans text-xs text-gray-500 ml-2">
                  ({product.reviews} avis)
                </span>
              )}
            </div>
          )}

          <p className="font-serif text-2xl text-ink mb-6">{product.price} €</p>

          <p className="font-sans text-sm text-gray-600 leading-relaxed mb-8">
            {getDescription(product.id)}
          </p>

          <button
            onClick={() => onAddToCart && onAddToCart(product)}
            className="bg-ink text-white font-sans uppercase text-sm font-medium px-10 py-3.5 hover:opacity-90 transition-opacity w-fit"
          >
            Ajouter Au Panier
          </button>

          <div className="mt-10 pt-6 border-t border-gray-200">
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Livraison le jour même disponible. Composition fraîche garantie 7 jours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}