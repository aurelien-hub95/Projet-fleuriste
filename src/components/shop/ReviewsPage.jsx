import StarRating from "../ui/StarRating.jsx";
import { reviews } from "../../data/mockData.js";

export default function ReviewsPage({ onNavigate }) {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <button
        onClick={() => onNavigate && onNavigate("home")}
        className="font-sans text-sm text-gray-500 hover:text-ink transition-colors mb-6"
      >
        ← Retour
      </button>

      <h1 className="font-serif text-4xl text-ink mb-10 text-center">
        Tous Les Avis
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {reviews.map((review) => (
          <div key={review.id} className="flex flex-col items-center text-center border border-gray-100 rounded-lg p-6">
            <h3 className="font-serif text-lg">{review.name}</h3>
            <p className="font-sans text-xs text-gray-400">
              Achat Vérifié — {review.location}
            </p>
            <StarRating rating={5} />
            <p className="font-serif italic text-sm mt-3">
              « {review.quote} »
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}