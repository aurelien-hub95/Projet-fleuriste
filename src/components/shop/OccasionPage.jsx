import { occasionsList, occasionProducts } from "../../data/mockData.js";
import ProductCard from "../ui/ProductCard.jsx";

export default function OccasionPage({ slug, onAddToCart, onProductClick, onNavigate }) {
  const occasion = occasionsList.find((o) => o.slug === slug);
  const products = occasionProducts[slug] || [];

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <button
        onClick={() => onNavigate && onNavigate("home")}
        className="font-sans text-sm text-gray-500 hover:text-ink transition-colors mb-6"
      >
        ← Retour
      </button>

      <h1 className="font-serif text-3xl text-ink mb-8">
        {occasion?.name || "Occasion"}
      </h1>

      {products.length === 0 ? (
        <p className="font-sans text-sm text-gray-500">
          Aucun produit pour cette occasion pour le moment.
        </p>
      ) : (
        <div className="flex flex-wrap gap-x-8 gap-y-12">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={onAddToCart}
              onProductClick={onProductClick}
            />
          ))}
        </div>
      )}
    </div>
  );
}