export const bestSellers = [
  {
    id: 1,
    name: "Le Margot",
    price: 90,
    rating: 5,
    reviews: 499,
    badge: "Wirecutter 2026",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80",
  },
  {
    id: 2,
    name: "Le Sorbet",
    price: 85,
    rating: 5,
    reviews: 312,
    badge: "Wirecutter 2026",
    image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=900&q=80",
  },
  {
    id: 3,
    name: "La Douzaine Classique",
    price: 75,
    rating: 4.5,
    reviews: 210,
    badge: null,
    image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=900&q=80",
  },
  {
    id: 4,
    name: "La Fleur Sauvage",
    price: 65,
    rating: 5,
    reviews: 178,
    badge: null,
    image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=900&q=80",
  },
  {
    id: 5,
    name: "La Romantique",
    price: 95,
    rating: 5,
    reviews: 256,
    badge: null,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80",
  },
];

export const reviews = [
  {
    id: 1,
    name: "Jennifer",
    location: "Lyon",
    quote: "Les fleurs sont arrivées en parfait état et ont tenu plus de deux semaines.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300&q=80",
  },
  {
    id: 2,
    name: "Kara",
    location: "Paris",
    quote: "Magnifiquement arrangé, même l'emballage donnait l'impression d'un cadeau.",
    image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=300&q=80",
  },
  {
    id: 3,
    name: "Claire",
    location: "Bordeaux",
    quote: "Ma mère a pleuré de joie. Je recommande à 100%.",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&q=80",
  },
  {
    id: 4,
    name: "Chloé",
    location: "Marseille",
    quote: "La livraison le jour même a sauvé mon anniversaire de mariage. Bouquet magnifique.",
    image: "https://images.unsplash.com/photo-1558021843-f9ab317ed0eb?w=300&q=80",
  },
];

/* ---------- Données pour le Mega Menu et la page Boutique ---------- */

export const shopMenus = {
  boutique: {
    label: "Boutique",
    categories: [
      {
        title: "Fleurs",
        subtitle: "Bouquets pour chaque occasion",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200&q=80",
      },
      {
        title: "Plantes",
        subtitle: "Verdure facile à vivre",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200&q=80",
      },
      {
        title: "Boutique Cadeaux",
        subtitle: "Douceurs et petites attentions",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200&q=80",
      },
      {
        title: "Soldes",
        subtitle: "Nos prix les plus bas",
        image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=200&q=80",
      },
    ],
    featured: ["Meilleures Ventes", "Nouveautés", "Coffrets"],
    occasionsLinks: [
      { name: "Anniversaire", slug: "anniversaire" },
      { name: "Remerciements", slug: "remerciements" },
      { name: "Condoléances", slug: "condoleances" },
      { name: "Fête des Mères", slug: "fete-des-meres" },
      { name: "Fête des Pères", slug: "fete-des-peres" },
    ],
    promoCards: [
      {
        title: "La Collection d'Été",
        description: "Des couleurs vives pour la belle saison.",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80",
      },
      {
        title: "Fête des Pères",
        description: "Des bouquets qui ont du caractère.",
        image: "https://images.unsplash.com/photo-1762231710925-e85d4ff3c693?w=600&q=80",
      },
    ],
  },
  ete: {
    label: "Été",
    categories: [
      {
        title: "Bouquets d'Été",
        subtitle: "Couleurs vives, saison ensoleillée",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&q=80",
      },
      {
        title: "Fleurs Séchées",
        subtitle: "Tiennent toute la saison",
        image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=200&q=80",
      },
    ],
    featured: ["Meilleures Ventes", "Nouveautés"],
    occasionsLinks: [
      { name: "Anniversaire", slug: "anniversaire" },
      { name: "Fête des Mères", slug: "fete-des-meres" },
      { name: "Fête des Pères", slug: "fete-des-peres" },
    ],
    promoCards: [
      {
        title: "La Collection d'Été",
        description: "Des couleurs vives pour la belle saison.",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80",
      },
      {
        title: "Bouquets Plage",
        description: "Légers, lumineux, parfumés.",
        image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=600&q=80",
      },
    ],
  },
  fleurs: {
    label: "Fleurs",
    categories: [
      {
        title: "Roses",
        subtitle: "Le classique indémodable",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&q=80",
      },
      {
        title: "Bouquets Mixtes",
        subtitle: "Un peu de tout, avec goût",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200&q=80",
      },
      {
        title: "Fleurs Locales",
        subtitle: "Cultivées en France",
        image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=200&q=80",
      },
    ],
    featured: ["Meilleures Ventes", "Nouveautés", "Abonnements"],
    occasionsLinks: [
      { name: "Anniversaire", slug: "anniversaire" },
      { name: "Remerciements", slug: "remerciements" },
      { name: "Condoléances", slug: "condoleances" },
    ],
    promoCards: [
      {
        title: "La Collection d'Été",
        description: "Des couleurs vives pour la belle saison.",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80",
      },
      {
        title: "Roses Premium",
        description: "Une douzaine qui ne passe jamais de mode.",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80",
      },
    ],
  },
  plantes: {
    label: "Plantes",
    categories: [
      {
        title: "Plantes d'Intérieur",
        subtitle: "Faciles à entretenir",
        image: "https://images.unsplash.com/photo-1755504980103-374cf009b201?w=200&q=80",
      },
      {
        title: "Plantes Fleuries",
        subtitle: "Couleur qui dure",
        image: "https://images.unsplash.com/photo-1560110193-6f9d35d3b65a?w=200&q=80",
      },
    ],
    featured: ["Meilleures Ventes", "Nouveautés"],
    occasionsLinks: [
      { name: "Remerciements", slug: "remerciements" },
    ],
    promoCards: [
      {
        title: "Fête des Pères",
        description: "Des bouquets qui ont du caractère.",
        image: "https://images.unsplash.com/photo-1762231710925-e85d4ff3c693?w=600&q=80",
      },
      {
        title: "Plantes Faciles",
        description: "Vertes pouces non requis.",
        image: "https://images.unsplash.com/photo-1542323073-2ffe8d1d7b7d?w=600&q=80",
      },
    ],
  },
  cadeaux: {
    label: "Boutique Cadeaux",
    categories: [
      {
        title: "Coffrets Gourmands",
        subtitle: "À accompagner d'un bouquet",
        image: "https://images.unsplash.com/photo-1764385827352-78c20131fd47?w=200&q=80",
      },
      {
        title: "Bougies & Maison",
        subtitle: "Petites attentions déco",
        image: "https://images.unsplash.com/photo-1757688525739-8d1e13daf44f?w=200&q=80",
      },
    ],
    featured: ["Meilleures Ventes", "Nouveautés"],
    occasionsLinks: [
      { name: "Anniversaire", slug: "anniversaire" },
      { name: "Remerciements", slug: "remerciements" },
      { name: "Fête des Mères", slug: "fete-des-meres" },
    ],
    promoCards: [
      {
        title: "Fête des Pères",
        description: "Des bouquets qui ont du caractère.",
        image: "https://images.unsplash.com/photo-1762231710925-e85d4ff3c693?w=600&q=80",
      },
      {
        title: "Coffrets Cadeaux",
        description: "Bouquet et douceur, en un geste.",
        image: "https://images.unsplash.com/photo-1676959137657-7e26409c6669?w=600&q=80",
      },
    ],
  },
  soldes: {
    label: "Soldes",
    categories: [
      {
        title: "Tout à -20%",
        subtitle: "Nos prix les plus bas",
        image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=200&q=80",
      },
      {
        title: "Dernières Pièces",
        subtitle: "Avant qu'il n'y en ait plus",
        image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=200&q=80",
      },
    ],
    featured: ["Tout voir"],
    occasionsLinks: [
      { name: "Anniversaire", slug: "anniversaire" },
      { name: "Remerciements", slug: "remerciements" },
    ],
    promoCards: [
      {
        title: "La Collection d'Été",
        description: "Des couleurs vives pour la belle saison.",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&q=80",
      },
      {
        title: "Soldes Plantes",
        description: "Verdure à petit prix.",
        image: "https://images.unsplash.com/photo-1755504980103-374cf009b201?w=600&q=80",
      },
    ],
  },
};

export const shopProducts = {
  boutique: [
    { id: 101, name: "Le Margot", price: 90, rating: 5, reviews: 499, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80" },
    { id: 102, name: "Le Sorbet", price: 85, rating: 5, reviews: 312, image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=900&q=80" },
    { id: 103, name: "La Douzaine Classique", price: 75, rating: 4.5, reviews: 210, image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=900&q=80" },
    { id: 104, name: "La Fleur Sauvage", price: 65, rating: 5, reviews: 178, image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=900&q=80" },
    { id: 105, name: "La Romantique", price: 95, rating: 5, reviews: 256, image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80" },
    { id: 106, name: "Le Jardin Secret", price: 55, rating: 4, reviews: 88, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=80" },
  ],
  ete: [
    { id: 201, name: "Le Soleil Couchant", price: 70, rating: 5, reviews: 144, image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80" },
    { id: 202, name: "La Plage", price: 60, rating: 4.5, reviews: 92, image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=900&q=80" },
    { id: 203, name: "L'Estival", price: 80, rating: 5, reviews: 167, image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=900&q=80" },
    { id: 204, name: "La Brise Marine", price: 50, rating: 4, reviews: 61, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80" },
  ],
  fleurs: [
    { id: 301, name: "La Rose Rouge", price: 65, rating: 5, reviews: 410, image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80" },
    { id: 302, name: "Le Bouquet Mixte", price: 72, rating: 4.5, reviews: 203, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80" },
    { id: 303, name: "La Pivoine", price: 88, rating: 5, reviews: 156, image: "https://images.unsplash.com/photo-1558021843-f9ab317ed0eb?w=900&q=80" },
    { id: 304, name: "Le Tournesol", price: 45, rating: 4, reviews: 77, image: "https://images.unsplash.com/photo-1718312275779-99010e78b2ce?w=900&q=80" },
    { id: 305, name: "L'Orchidée", price: 99, rating: 5, reviews: 134, image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=900&q=80" },
  ],
  plantes: [
    { id: 401, name: "Le Pothos", price: 35, rating: 5, reviews: 220, image: "https://images.unsplash.com/photo-1755504980103-374cf009b201?w=900&q=80" },
    { id: 402, name: "Le Ficus", price: 55, rating: 4.5, reviews: 130, image: "https://images.unsplash.com/photo-1542323073-2ffe8d1d7b7d?w=900&q=80" },
    { id: 403, name: "L'Orchidée Phalaenopsis", price: 48, rating: 5, reviews: 98, image: "https://images.unsplash.com/photo-1560110193-6f9d35d3b65a?w=900&q=80" },
    { id: 404, name: "Le Cactus", price: 25, rating: 4, reviews: 64, image: "https://images.unsplash.com/photo-1497442941589-31da123dc0be?w=900&q=80" },
  ],
  cadeaux: [
    { id: 501, name: "Coffret Gourmand", price: 40, rating: 5, reviews: 112, image: "https://images.unsplash.com/photo-1764385827352-78c20131fd47?w=900&q=80" },
    { id: 502, name: "Bougie Parfumée", price: 28, rating: 4.5, reviews: 87, image: "https://images.unsplash.com/photo-1757688525739-8d1e13daf44f?w=900&q=80" },
    { id: 503, name: "Duo Bouquet & Bougie", price: 75, rating: 5, reviews: 145, image: "https://images.unsplash.com/photo-1676959137657-7e26409c6669?w=900&q=80" },
  ],
  soldes: [
    { id: 601, name: "La Douzaine Classique", price: 55, rating: 4.5, reviews: 210, image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=900&q=80" },
    { id: 602, name: "La Fleur Sauvage", price: 45, rating: 5, reviews: 178, image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=900&q=80" },
    { id: 603, name: "Le Jardin Secret", price: 38, rating: 4, reviews: 88, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=80" },
  ],
};

export const priceRanges = [
  { id: "all", label: "Tous les prix", min: 0, max: Infinity },
  { id: "under-50", label: "Moins de 50 €", min: 0, max: 50 },
  { id: "50-75", label: "50 € - 75 €", min: 50, max: 75 },
  { id: "75-100", label: "75 € - 100 €", min: 75, max: 100 },
  { id: "over-100", label: "Plus de 100 €", min: 100, max: Infinity },
];

/* ---------- Occasions (centralisé : accueil + mega menu + page filtrée) ---------- */

// Pour ajouter/retirer une occasion saisonnière (ex: Saint-Valentin),
// ajoute une entrée ici et passe "active" à true/false. Une seule liste à modifier.
export const occasionsList = [
  {
    slug: "fete-des-peres",
    name: "Fête des Pères",
    image: "https://images.unsplash.com/photo-1762231710925-e85d4ff3c693?w=800&q=80",
    active: true,
  },
  {
    slug: "anniversaire",
    name: "Anniversaire",
    image: "https://images.unsplash.com/photo-1769663795207-1b7ed5a691b3?w=800&q=80",
    active: true,
  },
  {
    slug: "fete-des-meres",
    name: "Fête des Mères",
    image: "https://images.unsplash.com/photo-1609840533612-0cdfb9418281?w=800&q=80",
    active: true,
  },
  {
    slug: "condoleances",
    name: "Condoléances",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&q=80",
    active: true,
  },
  {
    slug: "remise-de-diplome",
    name: "Remise de Diplôme",
    image: "https://images.unsplash.com/photo-1712792883641-c6bf0cc17ea3?w=800&q=80",
    active: true,
  },
  {
    slug: "remerciements",
    name: "Remerciements",
    image: "https://images.unsplash.com/photo-1469259943454-aa100abba749?w=800&q=80",
    active: true,
  },
  // Exemple saisonnier : mettre active: true le moment venu, false après
  {
    slug: "saint-valentin",
    name: "Saint-Valentin",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&q=80",
    active: false,
  },
];

// Produits associés à chaque occasion (filtrage par slug)
export const occasionProducts = {
  "fete-des-peres": [
    { id: 701, name: "Le Robuste", price: 70, rating: 5, reviews: 88, image: "https://images.unsplash.com/photo-1762231710925-e85d4ff3c693?w=900&q=80" },
    { id: 702, name: "Les Verts", price: 60, rating: 4.5, reviews: 64, image: "https://images.unsplash.com/photo-1712792883641-c6bf0cc17ea3?w=900&q=80" },
  ],
  anniversaire: [
    { id: 703, name: "La Romantique", price: 95, rating: 5, reviews: 256, image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80" },
    { id: 704, name: "Le Sorbet", price: 85, rating: 5, reviews: 312, image: "https://images.unsplash.com/photo-1769663795207-1b7ed5a691b3?w=900&q=80" },
  ],
  "fete-des-meres": [
    { id: 705, name: "Le Margot", price: 90, rating: 5, reviews: 499, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80" },
    { id: 706, name: "La Pivoine", price: 88, rating: 5, reviews: 156, image: "https://images.unsplash.com/photo-1609840533612-0cdfb9418281?w=900&q=80" },
  ],
  condoleances: [
    { id: 707, name: "Le Blanc Pur", price: 80, rating: 5, reviews: 102, image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=900&q=80" },
  ],
  "remise-de-diplome": [
    { id: 708, name: "Le Tournesol", price: 45, rating: 4, reviews: 77, image: "https://images.unsplash.com/photo-1712792883641-c6bf0cc17ea3?w=900&q=80" },
  ],
  remerciements: [
    { id: 709, name: "La Douzaine Classique", price: 75, rating: 4.5, reviews: 210, image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=900&q=80" },
  ],
  "saint-valentin": [
    { id: 710, name: "La Rose Rouge", price: 65, rating: 5, reviews: 410, image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=900&q=80" },
  ],
};