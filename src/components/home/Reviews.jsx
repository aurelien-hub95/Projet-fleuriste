import StarRating from "../ui/StarRating.jsx";
import { reviews } from "../../data/mockData.js";

export default function Reviews({ onNavigate }) {
  return (
    <section className="py-16">
      <div className="max-w-[1400px] mx-auto px-6 flex items-end justify-between flex-wrap gap-4 mb-10">
        <h2 className="font-serif text-3xl">Plus De 20 000 Avis Cinq Étoiles</h2>

        {/* Correction ici : Ajout de la balise ouvrante <a */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("avis");
          }}
          className="font-sans uppercase text-sm font-semibold underline underline-offset-4"
        >
          Voir Tous Les Avis
        </a>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {reviews.map((review) => (
          <div key={review.id} className="flex flex-col items-center">
            <div className="relative w-40 h-48">
              <div className="absolute inset-0 bg-gray-200 rounded-lg rotate-[-8deg] translate-x-2" />
              <div className="absolute inset-0 bg-gray-300 rounded-lg rotate-[6deg] -translate-x-2" />
              <div
                className="absolute inset-0 bg-cover bg-center rounded-lg shadow-md"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400&q=80')",
                }}
              />
            </div>
            <h3 className="font-serif text-lg mt-4">{review.name}</h3>
            <p className="font-sans text-xs text-gray-400">
              Achat Vérifié — {review.location}
            </p>
            <StarRating rating={5} />
            <p className="font-serif italic text-sm text-center mt-3 max-w-[220px]">
              « {review.quote} »
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}