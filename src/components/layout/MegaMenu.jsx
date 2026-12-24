export default function MegaMenu({ menu, onNavigate, onClose }) {
  if (!menu) return null;

  const handleClick = () => {
    onNavigate(menu.slug);
    onClose();
  };

  return (
    <div
      className="absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg z-40"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1400px] mx-auto px-6 py-8 grid grid-cols-[1fr_auto] gap-12">
        
        {/* Zone gauche : texte */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl text-ink">{menu.label}</h2>
            <button
              onClick={handleClick}
              className="border border-ink px-4 py-2 text-xs font-sans uppercase tracking-wide hover:bg-ink hover:text-white transition-colors"
            >
              Tout Voir
            </button>
          </div>

          <hr className="border-gray-200 mb-6" />

          <div className="grid grid-cols-3 gap-8">
            {/* Colonne Catégories */}
            <div>
              <p className="font-sans text-xs uppercase text-gray-500 mb-4">Catégories</p>
              <ul className="space-y-4">
                {menu.categories.map((cat) => (
                  <li key={cat.title}>
                    <button
                      onClick={handleClick}
                      className="flex items-center gap-3 text-left hover:opacity-70 transition-opacity"
                    >
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <span>
                        <span className="block font-sans font-semibold text-sm text-ink">
                          {cat.title}
                        </span>
                        <span className="block font-sans text-xs text-blue-gray">
                          {cat.subtitle}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Colonne Featured */}
            <div>
              <p className="font-sans text-xs uppercase text-gray-500 mb-4">En Vedette</p>
              <ul className="space-y-3">
                {menu.featured.map((item) => (
                  <li key={item}>
                    <button
                      onClick={handleClick}
                      className="font-serif text-sm text-ink hover:opacity-70 transition-opacity"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Colonne Occasions */}
            <div>
              <p className="font-sans text-xs uppercase text-gray-500 mb-4">Occasions</p>
              <ul className="space-y-3">
                {menu.occasionsLinks.map((item) => (
                  <li key={item.slug}>
                    <button
                      onClick={() => {
                        onNavigate(`occasion:${item.slug}`);
                        onClose();
                      }}
                      className="font-serif text-sm text-ink hover:opacity-70 transition-opacity"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div> {/* Correction 1 : Fermeture essentielle de la zone gauche ici */}

        {/* Zone droite : cartes promo */}
        <div className="flex gap-6 w-[480px] flex-shrink-0">
          {menu.promoCards.map((card) => (
            <button
              key={card.title}
              onClick={handleClick}
              className="text-left w-1/2"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full aspect-square rounded-2xl object-cover mb-3"
              />
              <h3 className="font-serif text-base text-ink mb-1">{card.title}</h3>
              <p className="font-sans text-xs text-gray-500 mb-2">{card.description}</p>
              <span className="font-sans text-xs uppercase underline underline-offset-4 decoration-1">
                Acheter
              </span>
            </button>
          ))}
        </div>
        
      </div>
    </div>
  );
}