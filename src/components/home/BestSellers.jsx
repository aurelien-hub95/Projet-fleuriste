import { useState } from "react";
import Carousel from "../ui/Carousel.jsx";
import ProductCard from "../ui/ProductCard.jsx";
import { shopProducts } from "../../data/mockData.js";

const tabs = [
  { label: "Fleurs", slug: "fleurs" },
  { label: "Plantes", slug: "plantes" },
  { label: "Cadeaux", slug: "cadeaux" },
];

export default function BestSellers({ onNavigate, onAddToCart, onProductClick }) {
  const [activeTab, setActiveTab] = useState("fleurs");

  const activeProducts = shopProducts[activeTab] || [];

  return (
    <section id="shop" className="min-h-screen flex flex-col justify-center py-20">
      <div className="max-w-[1400px] mx-auto px-6 w-full flex items-end justify-between flex-wrap gap-4">
        <div>
          <h2 className="font-serif text-5xl mb-5">Nos Meilleures Ventes</h2>
          <div className="flex gap-6 font-sans text-base">
            {tabs.map((tab) => (
              <button
                key={tab.slug}
                onClick={() => setActiveTab(tab.slug)}
                className={`pb-2 ${
                  activeTab === tab.slug
                    ? "border-b-2 border-ink font-medium text-ink"
                    : "text-gray-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onNavigate(activeTab)}
          className="font-sans uppercase text-sm font-semibold tracking-wide"
        >
          Voir Tout
        </button>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 w-full">
        <div className="border-b border-gray-200 mb-10" />
      </div>

      <Carousel>
        {activeProducts.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            onAddToCart={onAddToCart}
            onProductClick={onProductClick}
          />
        ))}
      </Carousel>
    </section>
  );
}