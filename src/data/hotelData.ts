export interface PhotoAsset {
  src: string;
  alt: string;
}

export interface RoomOffering {
  id: string;
  name: string;
  priceLabel: string;
  nightlyRate: number;
  isPackage?: boolean;
  packageNights?: number;
  summary: string;
  amenities: string[];
  capacity: string;
  surface: string;
  photo: PhotoAsset;
}

export type RoomCategoryId = 'classiques' | 'suites' | 'offres';

export interface RoomCategory {
  id: RoomCategoryId;
  label: string;
  subtitle: string;
  items: RoomOffering[];
}

export interface WalkChapter {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  photo: PhotoAsset;
}

export interface GallerySlide {
  id: string;
  title: string;
  category: string;
  description: string;
  photo: PhotoAsset;
}

export interface GuestReview {
  author: string;
  context: string;
  quote: string;
}

export const HOTEL_INFO = {
  name: 'Le Clos des Vignes',
  subtitle: "Hôtel de Charme & Maison d'Hôtes",
  address: '14 Allée des Vignes',
  postalCity: '37400 Amboise',
  fullAddress: '14 Allée des Vignes, 37400 Amboise',
  phoneDisplay: '+33 2 47 00 00 00',
  phoneHref: 'tel:+33247000000',
  email: 'contact@clos-des-vignes-demo.fr',
  checkIn: '15h00',
  checkOut: '11h00',
  receptionHours: 'Accueil personnalisé · 08h00 – 21h00',
  breakfastHours: 'Petit-déjeuner sous verrière · 07h30 – 10h30',
  rating: '4,9 / 5',
  reviewCount: '420 séjours vérifiés',
  instagramUrl: '#infos',
  facebookUrl: '#infos',
};

export const HERO_PHOTO: PhotoAsset = {
  src: '/src/assets/images/hero_clos_manor_1796631910151.jpg',
  alt: "Façade en pierre de tuffeau du Clos des Vignes entourée de jardins et vignobles à Amboise à l'heure dorée",
};

const PHOTOS = {
  manor: HERO_PHOTO,
  garden: {
    src: '/src/assets/images/garden_walkway_terrace_1796631910926.jpg',
    alt: 'Allée pavée, roseraie blanche et terrasse panoramique dominant les coteaux viticoles d’Amboise',
  },
  traditionJardin: {
    src: '/src/assets/images/chambre_tradition_jardin_1796631911843.jpg',
    alt: 'Chambre Tradition Jardin avec boiseries vert sauge, lit Queen Size en lin et porte-fenêtre sur le parc',
  },
  superieurePoutres: {
    src: '/src/assets/images/chambre_superieure_poutres_1796631912711.jpg',
    alt: 'Chambre Supérieure Poutres & Pierre avec lit King Size, murs de tuffeau et baignoire îlot sculpturale',
  },
  suitePrestige: {
    src: '/src/assets/images/suite_prestige_panoramique_1796631912329.jpg',
    alt: 'Suite Prestige Panoramique avec salon privé et terrasse ouvrant sur les vignes au coucher du soleil',
  },
  petitDejeunerDetente: {
    src: '/src/assets/images/petit_dejeuner_detente_1796631912506.jpg',
    alt: 'Verrière baignée de lumière pour le petit-déjeuner artisanal face au jardin et au bassin de détente',
  },
} as const;

export const WALK_CHAPTERS: WalkChapter[] = [
  {
    index: '01',
    eyebrow: 'La Demeure & le Jardin',
    title: 'Une maison de maître en tuffeau au cœur des vignes',
    description:
      'Passé le portail en fer forgé de l’Allée des Vignes, le murmure des feuillages et le parfum des rosiers blancs installent aussitôt le calme. Les terrasses en pierre naturelle dominent les coteaux d’Amboise dans une quiétude absolue.',
    detail: 'Parc paysager clos · Terrasses orientées sud · Stationnement privé avec borne',
    photo: PHOTOS.garden,
  },
  {
    index: '02',
    eyebrow: 'Les Chambres & Suites',
    title: 'Pierres apparentes, poutres centenaires et lin lavé',
    description:
      'Chaque chambre possède son propre caractère : boiseries sauge ouvrant sur les massifs, voûtes de tuffeau réchauffées de laiton brossé, ou suites avec salon privé et terrasse suspendue face au soleil couchant.',
    detail: 'Literie haute couture · Salles de bain en pierre · Isolation phonique soignée',
    photo: PHOTOS.superieurePoutres,
  },
  {
    index: '03',
    eyebrow: 'Le Petit-Déjeuner & Détente',
    title: 'Matins doux sous la verrière et bassin chauffé au jardin',
    description:
      'Dès l’aube, la verrière s’éclaire sur les viennoiseries feuilletées, le miel de rucher voisin, les fruits du verger et les jus pressés. L’après-midi, l’espace détente et son bassin extérieur prolongent la parenthèse.',
    detail: 'Petit-déjeuner terroir inclus selon formule · Bassin chauffé en saison · Salon de lecture',
    photo: PHOTOS.petitDejeunerDetente,
  },
];

export const ALL_ROOM_OFFERINGS: RoomOffering[] = [
  {
    id: 'tradition-jardin',
    name: 'Chambre Tradition Jardin',
    priceLabel: '115 € / nuit',
    nightlyRate: 115,
    summary:
      'Chambre lumineuse de plain-pied ouvrant sur les massifs d’hortensias, habillée de boiseries sauge et de lin naturel.',
    amenities: ['Lit Queen Size', 'Vue parc', 'Wi-Fi fibre', 'Petit-déjeuner inclus'],
    capacity: '2 voyageurs',
    surface: '24 m²',
    photo: PHOTOS.traditionJardin,
  },
  {
    id: 'superieure-poutres',
    name: 'Chambre Supérieure Poutres & Pierre',
    priceLabel: '145 € / nuit',
    nightlyRate: 145,
    summary:
      'Charme authentique sous poutres en chêne et murs de pierre blonde, sublimé par une baignoire îlot devant la fenêtre cintrée.',
    amenities: ['Lit King Size', 'Baignoire îlot', 'Climatisation', 'Vue cour d’honneur'],
    capacity: '2 voyageurs',
    surface: '32 m²',
    photo: PHOTOS.superieurePoutres,
  },
  {
    id: 'mansardee-vignes',
    name: 'Chambre Charme des Coteaux',
    priceLabel: '128 € / nuit',
    nightlyRate: 128,
    summary:
      'Nid perché au dernier étage avec vue dégagée sur la vallée, bureau d’écriture en noyer et douche à l’italienne en pierre.',
    amenities: ['Lit Queen Size', 'Vue vignobles', 'Wi-Fi fibre', 'Plateau d’accueil bio'],
    capacity: '2 voyageurs',
    surface: '26 m²',
    photo: PHOTOS.manor,
  },
  {
    id: 'suite-prestige',
    name: 'Suite Prestige Panoramique',
    priceLabel: '195 € / nuit',
    nightlyRate: 195,
    summary:
      'Notre plus vaste adresse avec salon privé, cheminée décorative et grande terrasse privative surplombant les vignes dorées.',
    amenities: ['Salon privé', 'Terrasse privative', 'Bouteille offerte', 'Lit King Size'],
    capacity: '2 à 3 voyageurs',
    surface: '48 m²',
    photo: PHOTOS.suitePrestige,
  },
  {
    id: 'suite-verriere',
    name: 'Suite Junior Orangerie',
    priceLabel: '175 € / nuit',
    nightlyRate: 175,
    summary:
      'Suite de jardin avec coin lecture baigné de soleil, accès direct à l’allée de roses et petit-déjeuner servi en chambre sur demande.',
    amenities: ['Accès jardin privé', 'Coin salon', 'Baignoire & douche', 'Climatisation'],
    capacity: '2 à 4 voyageurs',
    surface: '40 m²',
    photo: PHOTOS.garden,
  },
  {
    id: 'coffret-escapade',
    name: 'Coffret Escapade Week-end 2 nuits',
    priceLabel: '260 €',
    nightlyRate: 260,
    isPackage: true,
    packageNights: 2,
    summary:
      'Formule tout confort pour deux nuits au calme en Chambre Tradition ou Supérieure selon disponibilité, pensée pour décrocher.',
    amenities: ['2 nuits pour 2 pers.', 'Petit-déjeuner terroir', 'Accès espace détente', 'Départ tardif 12h'],
    capacity: '2 voyageurs',
    surface: 'Séjour 2 nuits',
    photo: PHOTOS.petitDejeunerDetente,
  },
  {
    id: 'sejour-vignobles',
    name: 'Parenthèse Châteaux & Vignobles (3 nuits)',
    priceLabel: '390 €',
    nightlyRate: 390,
    isPackage: true,
    packageNights: 3,
    summary:
      'Trois nuits pour explorer Amboise, Chenonceau et les caves troglodytes à votre rythme avec vélos à assistance électrique.',
    amenities: ['3 nuits pour 2 pers.', 'Petits-déjeuners inclus', 'Prêt vélos électriques', 'Dégustation au domaine'],
    capacity: '2 voyageurs',
    surface: 'Séjour 3 nuits',
    photo: PHOTOS.suitePrestige,
  },
];

export const SIGNATURE_SHOWCASE: RoomOffering[] = [
  ALL_ROOM_OFFERINGS[0], // Chambre Tradition Jardin — 115 € / nuit
  ALL_ROOM_OFFERINGS[1], // Chambre Supérieure Poutres & Pierre — 145 € / nuit
  ALL_ROOM_OFFERINGS[3], // Suite Prestige Panoramique — 195 € / nuit
  ALL_ROOM_OFFERINGS[5], // Coffret Escapade Week-end 2 nuits — 260 €
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'classiques',
    label: 'Chambres Classiques',
    subtitle: 'Chambres intimistes ouvrant sur le parc arboré, la cour en pierre ou les coteaux',
    items: [ALL_ROOM_OFFERINGS[0], ALL_ROOM_OFFERINGS[1], ALL_ROOM_OFFERINGS[2]],
  },
  {
    id: 'suites',
    label: 'Suites & Terrasse',
    subtitle: 'Grands volumes sous charpente, salons privés et terrasses tournées vers les vignobles',
    items: [ALL_ROOM_OFFERINGS[3], ALL_ROOM_OFFERINGS[4]],
  },
  {
    id: 'offres',
    label: 'Offres Séjour',
    subtitle: 'Coffrets week-end et escapades sur mesure réservables en direct sans commission',
    items: [ALL_ROOM_OFFERINGS[5], ALL_ROOM_OFFERINGS[6]],
  },
];

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-1',
    title: 'La Demeure en Tuffeau',
    category: 'Architecture & Parc',
    description:
      'Façade XVIIe habillée de vigne vierge et jardins dessinés au cœur des coteaux d’Amboise.',
    photo: PHOTOS.manor,
  },
  {
    id: 'gal-2',
    title: 'Terrasse des Vignes',
    category: 'Jardins & Panoramas',
    description:
      'Allées de rosiers blancs et belvédère en fer forgé ouvert sur la brume matinale de Loire.',
    photo: PHOTOS.garden,
  },
  {
    id: 'gal-3',
    title: 'Chambre Tradition Jardin',
    category: 'Chambres Classiques',
    description:
      'Boiseries vert sauge, linge en lin lavé et accès direct aux fleurs du parc dès le réveil.',
    photo: PHOTOS.traditionJardin,
  },
  {
    id: 'gal-4',
    title: 'Supérieure Poutres & Pierre',
    category: 'Charme & Matières',
    description:
      'Poutres séculaires, pierre blonde apparente et baignoire îlot tournée vers la cour illuminée.',
    photo: PHOTOS.superieurePoutres,
  },
  {
    id: 'gal-5',
    title: 'Suite Prestige Panoramique',
    category: 'Suites & Terrasse',
    description:
      'Salon privé en velours émeraude, bouteille offerte à l’arrivée et coucher de soleil sur les rangs de vigne.',
    photo: PHOTOS.suitePrestige,
  },
  {
    id: 'gal-6',
    title: 'Verrière & Espace Détente',
    category: 'Petit-Déjeuner & Bien-Être',
    description:
      'Matins gourmands sous verrière en fer forgé et bassin chauffé bordé de transats en lin.',
    photo: PHOTOS.petitDejeunerDetente,
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    author: 'Élise & Matthieu Bernard',
    context: 'Suite Prestige Panoramique · 3 nuits',
    quote:
      'Un refuge hors du temps face aux vignes d’Amboise. Le coucher de soleil depuis notre terrasse et la douceur du petit-déjeuner sous la verrière restent gravés.',
  },
  {
    author: 'Sophie Delacroix',
    context: 'Chambre Supérieure Poutres & Pierre',
    quote:
      'Chaque détail respire la sincérité : le calme absolu du jardin, la pierre blonde, la baignoire îlot et les conseils attentifs de nos hôtes pour visiter la région.',
  },
  {
    author: 'Antoine & Clara Lefèvre',
    context: 'Coffret Escapade Week-end',
    quote:
      'Réservé en direct en deux minutes, accueillis avec une grande délicatesse. L’espace détente au milieu des rosiers offre une vraie pause loin de l’agitation.',
  },
];
