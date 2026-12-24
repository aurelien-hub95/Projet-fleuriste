import { Star } from "lucide-react";

export default function StarRating({ rating, reviews }) {
  return (
    <div className="flex items-center justify-center gap-1 mt-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          className={i < Math.round(rating) ? "fill-gold text-gold" : "text-gray-300"}
        />
      ))}
      {reviews != null && (
        <span className="text-xs text-gray-500 font-sans ml-1">({reviews})</span>
      )}
    </div>
  );
}
