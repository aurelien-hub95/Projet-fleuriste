import heroBg from "../../assets/images/hero-bg.png";

export default function Hero({ onNavigate }) {
  return (
    <section
      className="relative h-[640px] bg-cover bg-center flex items-center"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <span className="absolute top-6 right-6 bg-ink text-white text-[11px] font-sans px-4 py-2 rounded-full">
        NOTRE SÉLECTION — Coup de Cœur 2026
      </span>

      <div className="relative max-w-[1400px] mx-auto w-full px-6">
        <div className="max-w-md text-center text-white">
          <p className="font-script text-2xl mb-2">— cadeaux d'été —</p>
          <h1 className="font-serif uppercase text-4xl sm:text-5xl leading-tight mb-4 drop-shadow-md">
            Célébrez
            <br />
            Avec Des Fleurs
          </h1>
          <p className="font-sans text-sm sm:text-base mb-6 drop-shadow-md">
            Anniversaires, remises de diplômes, Fête des Pères : chaque
            moment mérite des fleurs.
          </p>
          <button
            onClick={() => onNavigate("fleurs")}
            className="bg-white text-ink font-sans uppercase text-sm font-medium px-8 py-3 hover:bg-gray-100 transition-colors"
          >
            Voir Les Fleurs
          </button>
        </div>
      </div>
    </section>
  );
}