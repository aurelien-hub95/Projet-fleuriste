const perks = [
  {
    id: 1,
    title: "Offrez 25€, Recevez 25€",
    description:
      "Partagez votre lien de parrainage. Votre ami profite de 25€ sur sa première commande, vous recevez 25€ de crédit.",
    cta: "EN SAVOIR PLUS",
    style: "filled",
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#1A202C" strokeWidth="1.3">
        <path d="M20 44c0-10 5-18 12-22 7 4 12 12 12 22" />
        <path d="M32 22v22" />
        <path d="M14 50h36" />
        <path d="M24 30c-2-3-2-7 0-9" />
        <path d="M40 30c2-3 2-7 0-9" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Rejoignez Notre Programme Fidélité",
    description:
      "Cumulez des points à chaque commande et débloquez des avantages exclusifs réservés à nos membres.",
    cta: "EN SAVOIR PLUS",
    style: "underline",
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#1A202C" strokeWidth="1.3">
        <rect x="20" y="28" width="24" height="20" rx="2" />
        <path d="M26 28v-4a6 6 0 0112 0v4" />
        <circle cx="32" cy="37" r="2.5" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Nous Sommes Là Pour Vous Aider !",
    description:
      "Une question sur votre commande, une livraison à organiser ? Notre équipe vous répond rapidement.",
    cta: "OBTENIR DE L'AIDE",
    style: "underline",
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#1A202C" strokeWidth="1.3">
        <circle cx="32" cy="32" r="14" />
        <path d="M28 28a4 4 0 118 1c0 3-4 3-4 6" />
        <circle cx="32" cy="41" r="0.8" fill="#1A202C" />
      </svg>
    ),
  },
];

export default function Perks() {
  return (
    <section className="bg-haze border-y border-gray-800">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-3">
        {perks.map((perk, i) => (
          <div
            key={perk.id}
            className={`flex flex-col items-center text-center px-8 py-16 ${
              i > 0 ? "sm:border-l border-gray-800" : ""
            }`}
          >
            <div className="mb-6">{perk.icon}</div>
            <h3 className="font-serif text-xl mb-3">{perk.title}</h3>
            <p className="font-sans text-sm text-gray-600 max-w-[260px] mb-6">
              {perk.description}
            </p>
            {perk.style === "filled" ? (
              <button className="bg-ink text-white font-sans uppercase text-xs px-6 py-3">
                {perk.cta}
              </button>
            ) : (
              <button className="font-sans uppercase text-xs underline underline-offset-4">
                {perk.cta}
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}