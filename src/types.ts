/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'fr' | 'en' | 'sw';

export type UserProfileMode = 'buyer' | 'seller' | 'investor';

export interface Product {
  id: string;
  name: string;
  category: string;
  priceXOF: number;
  description: string;
  stock: number;
  sellerName: string;
  rating: number;
  image: string; // Tailwind/Emoji representations or beautiful CSS visuals
  region: string;
}

export interface CrowdfundingProject {
  id: string;
  title: string;
  category: string;
  creator: string;
  location: string;
  description: string;
  targetXOF: number;
  raisedXOF: number;
  investorsCount: number;
  roiPercent: number;
  durationMonths: number;
  status: 'funding' | 'completed' | 'active';
  smartContract: string;
  image: string;
}

export interface DeliveryDriver {
  id: string;
  name: string;
  vehicle: 'moto' | 'tricycle' | 'taxi_commun';
  phone: string;
  status: 'available' | 'delivering' | 'offline';
  rating: number;
  avatar: string;
}

export interface DeliveryTask {
  id: string;
  orderId: string;
  destination: string;
  distanceKm: number;
  deliveryFeeXOF: number;
  status: 'pending' | 'assigned' | 'transit' | 'delivered';
  driver?: DeliveryDriver;
  progress: number; // 0 to 100%
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  currentX: number;
  currentY: number;
  recipientName: string;
  recipientPhone: string;
}

export interface UserAccount {
  name: string;
  avatar: string;
  points: number;
  umojaRank: string;
  unlockedBadges: string[];
}

export interface ImpactStats {
  farmersEnrolled: number;
  artisansSupported: number;
  jobsSustained: number;
  womenEmpoweredPercent: number;
  co2SavedKg: number;
  loansDisbursedXOF: number;
  repaymentRatePercent: number;
}

// Translations resource
export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  fr: {
    appName: 'AfriCoop',
    appSlogan: 'Économie Circulaire, Solidarité Locale & Impact Durable',
    roleBuyer: 'Acheteur',
    roleSeller: 'Vendeur',
    roleInvestor: 'Investisseur',
    navMarket: 'Marché',
    navSellerHub: 'Ma Boutique',
    navInvest: 'Coop Crowdfunding',
    navLogistics: 'Livreurs',
    navImpact: 'Tableau d\'Impact',
    searchPlaceholder: 'Rechercher des produits bio, wax, vannerie...',
    categoryArtisanal: 'Artisanat',
    categoryAgri: 'Agriculture Bio',
    categoryFashion: 'Mode & Tissus',
    categoryCosmetic: 'Cosmétiques Bio',
    addCart: 'Ajouter au Panier',
    checkoutTitle: 'Finaliser la commande (Paiement Fractionné)',
    payInFull: 'Payer la totalité',
    payInSplit: 'Fractionner en 3 fois (Paiement Conjoint)',
    selectGateway: 'Sélectionner Mobile Money & Wave',
    payInstallment: 'Par échéance mensuelle',
    totalText: 'Total',
    stockText: 'En stock',
    boutiqueTitle: 'Tableau de bord Vendeur',
    sellerGreeting: 'Bienvenue dans votre espace coopératif !',
    addProductBtn: 'Ajouter un Produit',
    totalSales: 'Ventes Totales',
    activeStock: 'Articles en Stock',
    pendingDeliveries: 'Livraisons en Cours',
    investTitle: 'Micro-Investissements Solidaires',
    investSubtitle: 'Financez directement l\'agro-écologie et l\'artisanat africain sans intermédiaire.',
    investTarget: 'Objectif',
    investRaised: 'Collecté',
    investRoi: 'Retour estimé (ROI)',
    investDuration: 'Durée de remboursement',
    investNow: 'Financer ce projet',
    logisticsTitle: 'Livraison Communautaire & Éco-Moto',
    logisticsSubtitle: 'Réseau collaboratif de chauffeurs de motos, triporteurs et taxis.',
    driverName: 'Nom du Chauffeur',
    driverStatus: 'Disponibilité',
    driverAction: 'Détails livraison',
    pointsEarned: 'Points de Solidarité accumulés !',
    impactTitle: 'Indicateurs d\'Impact Social & Économique',
    impactDesc: 'Toutes les transactions sur AfriCoop contribuent à autonomiser les femmes, soutenir l\'agriculture durable et créer des micro-emplois verts.',
    jobsSustainedLabel: 'Emplois durables soutenus',
    womenEmpowered: 'Femmes micro-entrepreneuses autonomisées',
    co2Saved: 'CO₂ économisé (livraisons vertes)',
    loansSupported: 'Micro-financements accordés',
    repaymentRate: 'Taux de remboursement coopératif',
    aiAssistantTitle: 'Conseiller AfriCoop IA',
    aiPlaceholder: 'Posez-moi des questions sur les ventes, investissements ou Mobile Money...',
    shopCreationName: 'Nom du produit...',
    shopCreationPrice: 'Prix en FCFA',
    shopCreationCategory: 'Catégorie',
    shopCreationDesc: 'Description du produit...',
    shopCreationStock: 'Quantité en stock',
    shopRating: 'Note',
    shopRegion: 'Région d\'Afrique',
    shopActions: 'Actions',
    badgeAmiDeLaTerre: 'Éco-Citoyen',
    badgeSustainer: 'Pilier Umoja',
    badgeFirstSale: 'Premier Moisson',
  },
  en: {
    appName: 'AfriCoop',
    appSlogan: 'Circular Economy, Local Solidarity & Sustainable Impact',
    roleBuyer: 'Buyer',
    roleSeller: 'Seller',
    roleInvestor: 'Investor',
    navMarket: 'Marketplace',
    navSellerHub: 'My Shop',
    navInvest: 'Coop Crowdfunding',
    navLogistics: 'Dispatchers',
    navImpact: 'Impact Board',
    searchPlaceholder: 'Search organic foods, wax patterns, basketry...',
    categoryArtisanal: 'Handicrafts',
    categoryAgri: 'Organic Agriculture',
    categoryFashion: 'Fashion & Fabrics',
    categoryCosmetic: 'Bio Cosmetics',
    addCart: 'Add to Cart',
    checkoutTitle: 'Checkout (Split Payments)',
    payInFull: 'Pay in Full',
    payInSplit: 'Split in 3 installments (Shared Payment)',
    selectGateway: 'Select Mobile Money & Wave',
    payInstallment: 'Per monthly installment',
    totalText: 'Total',
    stockText: 'In stock',
    boutiqueTitle: 'Seller Dashboard',
    sellerGreeting: 'Welcome back to your cooperative hub!',
    addProductBtn: 'Add Product',
    totalSales: 'Total Sales',
    activeStock: 'Items in Stock',
    pendingDeliveries: 'Pending Deliveries',
    investTitle: 'Solidarity Micro-Investments',
    investSubtitle: 'Directly finance African agro-ecology and craftsmanship with absolute transparency.',
    investTarget: 'Target',
    investRaised: 'Raised',
    investRoi: 'Estimated Return (ROI)',
    investDuration: 'Repayment Period',
    investNow: 'Fund this project',
    logisticsTitle: 'Community & Eco-Rider Logistics',
    logisticsSubtitle: 'Collaborative network of independent motorcycle, trike, and local taxi drivers.',
    driverName: 'Driver Name',
    driverStatus: 'Status',
    driverAction: 'Delivery details',
    pointsEarned: 'Solidarity Points accumulated!',
    impactTitle: 'Social & Economic Impact Indicators',
    impactDesc: 'Every transaction on AfriCoop helps empower women, sustain clean farming, and create local eco-friendly jobs.',
    jobsSustainedLabel: 'Sustainable jobs supported',
    womenEmpowered: 'Women micro-entrepreneurs empowered',
    co2Saved: 'CO₂ emissions saved (green cargo)',
    loansSupported: 'Micro-investments disbursed',
    repaymentRate: 'Cooperative repayment rate',
    aiAssistantTitle: 'AfriCoop AI Advisor',
    aiPlaceholder: 'Ask me anything about sales, investments or Mobile Money...',
    shopCreationName: 'Product name...',
    shopCreationPrice: 'Price in FCFA',
    shopCreationCategory: 'Category',
    shopCreationDesc: 'Product description...',
    shopCreationStock: 'Stock quantity',
    shopRating: 'Rating',
    shopRegion: 'African Region',
    shopActions: 'Actions',
    badgeAmiDeLaTerre: 'Eco-Citizen',
    badgeSustainer: 'Umoja Pillar',
    badgeFirstSale: 'First Harvest',
  },
  sw: {
    appName: 'AfriCoop',
    appSlogan: 'Uchumi Shirikishi, Ushirikiano wa Ndani na Athari Endelevu',
    roleBuyer: 'Mnunuaji',
    roleSeller: 'Muuzaji',
    roleInvestor: 'Mwekezaji',
    navMarket: 'Soko',
    navSellerHub: 'Duka Langu',
    navInvest: 'Uchangiaji Coop',
    navLogistics: 'Wasafirishaji',
    navImpact: 'Dashibodi ya Athari',
    searchPlaceholder: 'Kutafuta vyakula vya asili, vitenge, vikapu...',
    categoryArtisanal: 'Kazi za Mikono',
    categoryAgri: 'Kilimo Hai',
    categoryFashion: 'Mitindo na Vitambaa',
    categoryCosmetic: 'Vipodozi Asili',
    addCart: 'Weka Kwenye Kikapu',
    checkoutTitle: 'Kumalizia Malipo (Lipia Kidogo Kidogo)',
    payInFull: 'Lipa zote sasa',
    payInSplit: 'Gawa mara 3 (Malipo ya Pamoja)',
    selectGateway: 'Chagua Mobile Money na Wave',
    payInstallment: 'Kwa awamu ya kila mwezi',
    totalText: 'Jumla',
    stockText: 'Kwenye stoo',
    boutiqueTitle: 'Dashibodi ya Muuzaji',
    sellerGreeting: 'Karibu tena kwenye duka lako la ushirika!',
    addProductBtn: 'Ongeza Bidhaa',
    totalSales: 'Jumla ya Mauzo',
    activeStock: 'Bidhaa Kwenye Stoo',
    pendingDeliveries: 'Mizigo inayosafirishwa',
    investTitle: 'Uwekezaji Mdogo wa Mshikamano',
    investSubtitle: 'Gharamia kilimo hai na ufundi wa Kiafrika moja kwa moja bila madalali.',
    investTarget: 'Lengo',
    investRaised: 'Zilizokusanywa',
    investRoi: 'Faida Inayotarajiwa (ROI)',
    investDuration: 'Muda wa kulipa',
    investNow: 'Gharamia mradi huu',
    logisticsTitle: 'Usafirishaji wa Jamii na Pikipiki za Kijani',
    logisticsSubtitle: 'Mtandao shirikishi wa madereva wa pikipiki, miguu mitatu na taksi za ndani.',
    driverName: 'Jina la Dereva',
    driverStatus: 'Hali ya dereva',
    driverAction: 'Maelezo ya mzigo',
    pointsEarned: 'Unyakuzi wa Alama za Mshikamano!',
    impactTitle: 'Viashiria vya Athari za Kijamii na Kiuchumi',
    impactDesc: 'Kila ununuzi AfriCoop unasaidia kukuza wanawake, kuendeleza kilimo cha asili na kutengeneza ajira za kijani kibichi.',
    jobsSustainedLabel: 'Ajira endelevu zilizoungwa mkono',
    womenEmpowered: 'Wanawake wajasiriamali wadogo waliowezeshwa',
    co2Saved: 'CO₂ iliyookolewa (Usafiri wa kijani)',
    loansSupported: 'Uwekezaji mdogo uliotolewa',
    repaymentRate: 'Kiwango cha ureeshaji cha ushirika',
    aiAssistantTitle: 'Mshauri wa AfriCoop AI',
    aiPlaceholder: 'Niulize chochote kuhusu mauzo, uwekezaji au Mobile Money...',
    shopCreationName: 'Jina la bidhaa...',
    shopCreationPrice: 'Bei kwa FCFA',
    shopCreationCategory: 'Kategoria',
    shopCreationDesc: 'Maelezo ya bidhaa...',
    shopCreationStock: 'Jumla ya bidhaa',
    shopRating: 'Kiwango',
    shopRegion: 'Kanda ya Afrika',
    shopActions: 'Kitendo',
    badgeAmiDeLaTerre: 'Mzalendo wa Kijani',
    badgeSustainer: 'Umoja Nguzo',
    badgeFirstSale: 'Mavuno ya Kwanza',
  }
};

// Seed Products
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Miel Sauvage de Casamance',
    category: 'categoryAgri',
    priceXOF: 4500,
    description: 'Miel cru pure et récolté de manière éco-responsable dans les forêts de Casamance. Riche en notes florales et boisées.',
    stock: 24,
    sellerName: 'Coopérative Apicole de Kolda',
    rating: 4.9,
    image: '🍯',
    region: 'Casamance, Sénégal'
  },
  {
    id: 'prod-2',
    name: 'Panier Chic en Vannerie Bolga',
    category: 'categoryArtisanal',
    priceXOF: 12000,
    description: 'Paniers à anses tissés à la main par des femmes artisanes utilisant de la paille d\'éléphant robuste. Teintures naturelles végétales.',
    stock: 8,
    sellerName: 'Femmes Artisanes de Bolgatanga',
    rating: 4.8,
    image: '🧺',
    region: 'Bolgatanga, Ghana'
  },
  {
    id: 'prod-3',
    name: 'Beurre de Karité brut bio',
    category: 'categoryCosmetic',
    priceXOF: 3500,
    description: 'Karité 100% naturel, extrait à froid par pression mécanique traditionnelle. Nourrit, hydrate et protège en profondeur.',
    stock: 40,
    sellerName: 'Soba Bio-Cosmétiques',
    rating: 5.0,
    image: '🥥',
    region: 'Korhogo, Côte d\'Ivoire'
  },
  {
    id: 'prod-4',
    name: 'Kit de Café d\'Éthiopie Yirgacheffe',
    category: 'categoryAgri',
    priceXOF: 8500,
    description: 'Café de spécialité pure origine arabe torréfié localement en coopérative solidaire. Notes jasmin et agrumes.',
    stock: 15,
    sellerName: 'Oromia Coffee Cooperative',
    rating: 4.9,
    image: '☕',
    region: 'Yirgacheffe, Éthiopie'
  },
  {
    id: 'prod-5',
    name: 'Robe d\'apparat en Wax Kente',
    category: 'categoryFashion',
    priceXOF: 18500,
    description: 'Création contemporaine combinant le tissu wax hollandais de haute qualité et des motifs inspirés du Kente traditionnel.',
    stock: 5,
    sellerName: 'Atelier Kéita & Fils',
    rating: 4.7,
    image: '👗',
    region: 'Lomé, Togo'
  }
];

// Seed Projects
export const INITIAL_PROJECTS: CrowdfundingProject[] = [
  {
    id: 'proj-1',
    title: 'Séchoir Solaire Coopératif de Mangues',
    category: 'Agriculture & Agro-écologie',
    creator: 'GIE Mangues Vertes de Niayes',
    location: 'Niayes, Sénégal',
    description: 'Installation d\'une centrale de séchoirs solaires autonomes pour transformer les mangues invendues durant la haute saison. Évite le gaspillage de 30% des récoltes et génère 8 emplois féminins permanents.',
    targetXOF: 3500000,
    raisedXOF: 2800000,
    investorsCount: 42,
    roiPercent: 6.5,
    durationMonths: 12,
    status: 'funding',
    smartContract: 'celo:0x7B9...923E',
    image: '☀️'
  },
  {
    id: 'proj-2',
    title: 'Extracteur d\'Huile d\'Argan à Énergie Solaire',
    category: 'Artisanat & Technologie Verte',
    creator: 'Coopérative Féminine Tighanimine',
    location: 'Souss-Massa, Maroc',
    description: 'Modernisation de l\'unité de pressage de fruits d\'argan grâce à un moteur solaire écologique. Double la cadence de pressage sous certification bio équitable en réduisant la pénibilité du travail des artisanes.',
    targetXOF: 5000000,
    raisedXOF: 5000000,
    investorsCount: 89,
    roiPercent: 7.2,
    durationMonths: 18,
    status: 'completed',
    smartContract: 'celo:0x4Fa...382B',
    image: '🌳'
  },
  {
    id: 'proj-3',
    title: 'Système d\'Irrigation Goutte-à-Goutte par Forage Solaire',
    category: 'Agriculture Réziliente',
    creator: 'Jeunes Agriculteurs Coopératifs de Nakuru',
    location: 'Nakuru, Kenya',
    description: 'Achat de kits d\'irrigation de précision économes en eau alimentés par pompage solaire. Sécurise la culture maraîchère de légumes de contre-saison pour 12 jeunes agriculteurs locaux face aux sécheresses cycliques.',
    targetXOF: 2800000,
    raisedXOF: 1120000,
    investorsCount: 19,
    roiPercent: 8.0,
    durationMonths: 14,
    status: 'funding',
    smartContract: 'celo:0x2De...104A',
    image: '💧'
  }
];

// Seed Drivers
export const INITIAL_DRIVERS: DeliveryDriver[] = [
  { id: 'drv-1', name: 'Moussa Diallo', vehicle: 'moto', phone: '+221 77 564 12 11', status: 'available', rating: 4.9, avatar: '🏍️' },
  { id: 'drv-2', name: 'Koffi Mensah', vehicle: 'tricycle', phone: '+228 92 34 56 78', status: 'delivering', rating: 4.8, avatar: '🛺' },
  { id: 'drv-3', name: 'Amadi Diakité', vehicle: 'taxi_commun', phone: '+223 66 12 89 00', status: 'available', rating: 4.7, avatar: '🚗' },
];

// Seed Deliveries
export const INITIAL_DELIVERIES: DeliveryTask[] = [
  {
    id: 'dlv-1',
    orderId: 'CMD-3498',
    destination: 'Marché aux Poissons, Mbour',
    distanceKm: 4.2,
    deliveryFeeXOF: 1200,
    status: 'transit',
    driver: INITIAL_DRIVERS[0],
    progress: 45,
    startX: 20,
    startY: 80,
    endX: 75,
    endY: 25,
    currentX: 44.75,
    currentY: 55.25,
    recipientName: 'Fatou Diop',
    recipientPhone: '+221 76 890 22 11'
  },
  {
    id: 'dlv-2',
    orderId: 'CMD-4522',
    destination: 'Quartier Administratif, Plateau',
    distanceKm: 8.5,
    deliveryFeeXOF: 2500,
    status: 'pending',
    progress: 0,
    startX: 10,
    startY: 20,
    endX: 80,
    endY: 90,
    currentX: 10,
    currentY: 20,
    recipientName: 'Jean-Baptiste Koffi',
    recipientPhone: '+225 05 45 66 12'
  }
];

// Seed Impact Metrics
export const INITIAL_IMPACT: ImpactStats = {
  farmersEnrolled: 184,
  artisansSupported: 92,
  jobsSustained: 412,
  womenEmpoweredPercent: 68,
  co2SavedKg: 1420,
  loansDisbursedXOF: 14500000, // 14.5M FCFA
  repaymentRatePercent: 98.4
};
