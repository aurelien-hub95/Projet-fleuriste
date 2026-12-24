import StarRating from "./StarRating.jsx";

export default function ProductCard({ id, name, price, rating, reviews, badge, image, onAddToCart, onProductClick }) {
  const product = { id, name, price, rating, reviews, badge, image };

  return (
    <div className="flex-shrink-0 w-[380px] sm:w-[420px] snap-start">
      <button
        onClick={() => onProductClick && onProductClick(product)}
        className="block w-full text-left"
      >
        <div
          className="relative aspect-square bg-[#F3E9E4] rounded-sm overflow-hidden bg-cover bg-center"
          style={image ? { backgroundImage: `url('${image}')` } : undefined}
        >
          {badge && (
            <span className="absolute bottom-3 right-3 bg-ink text-white text-xs font-sans px-3 py-1.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        <h3 className="font-serif text-center text-2xl mt-4">{name}</h3>
        <p className="font-sans text-center text-base text-gray-500">${price}</p>
      </button>
      <StarRating rating={rating} reviews={reviews} />
      <button
        onClick={() => onAddToCart && onAddToCart(product)}
        className="block mx-auto mt-3 bg-ink text-white font-sans uppercase text-xs font-medium px-6 py-2.5 hover:opacity-90 transition-opacity"
      >
        Acheter
      </button>
    </div>
  );
}