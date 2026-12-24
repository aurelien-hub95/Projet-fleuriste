import Carousel from "../ui/Carousel.jsx";
import { occasionsList } from "../../data/mockData.js";

export default function Occasions({ onNavigate }) {
  const activeOccasions = occasionsList.filter((o) => o.active);

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 bg-haze">
      <div className="max-w-[1400px] mx-auto px-6 w-full mb-10">
        <h2 className="font-serif text-5xl">Fleurs Et Cadeaux Pour Chaque Occasion</h2>
      </div>

      <Carousel>
        {activeOccasions.map((occasion) => (
          <button
            key={occasion.slug}
            onClick={() => onNavigate(`occasion:${occasion.slug}`)}
            className="flex-shrink-0 w-[320px] sm:w-[360px] snap-start text-left"
          >
            <div
              className="aspect-[4/5] rounded-xl bg-cover bg-center"
              style={{ backgroundImage: `url('${occasion.image}')` }}
            />
            <p className="font-serif text-center text-xl mt-4">{occasion.name}</p>
          </button>
        ))}
      </Carousel>
    </section>
  );
}