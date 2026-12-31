export type Lang = 'en' | 'ml';

export type LocalizedText = {
  en: string;
  ml: string;
};

export const site = {
  name: 'Midhula Farm Hut',
  tagline: 'Find your need and feel the reality',
  whatsappNumber: '918129120437',
  whatsappDisplay: '+91 81291 20437',
  instagramHandle: '@midhula_farm_hut',
  instagramUrl: 'https://www.instagram.com/midhula_farm_hut/',
  address: 'Nooluvally, Mupliyam-Chembuchira Road, Chembuchira, Thrissur, Kerala 680684',
  addressSchema: {
    streetAddress: 'Nooluvally, Mupliyam-Chembuchira Road, Chembuchira',
    addressLocality: 'Thrissur',
    addressRegion: 'Kerala',
    postalCode: '680684',
    addressCountry: 'IN',
  },
  mapUrl: 'https://maps.app.goo.gl/p2U7QPN2D6KcnkoA9',
  currency: '₹',
} as const;

const en = {
  skipToContent: 'Skip to content',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  primaryNav: 'Primary navigation',
  homeLabel: 'Midhula Farm Hut home',
  logoAlt: 'Midhula Farm Hut logo',
  languageSwitch: 'Choose language',
  englishShort: 'EN',
  malayalamShort: 'മലയാളം',
  whatsapp: 'WhatsApp',
  orderWhatsapp: 'WhatsApp the farm',
  seeOurFish: 'Explore fish',
  heroLocation: 'Chembuchira, Thrissur, Kerala',
  heroTitle: 'Find your fish.',
  heroTitleAccent: 'Ask the farm.',
  heroIntro: 'Ornamental and edible fish from our family-run farm in Thrissur, Kerala.',
  heroVideoAlt: 'Red betta fish at Midhula Farm Hut',
  heroProofOne: 'Real farm photography',
  heroProofTwo: 'Confirmed pair prices',
  heroProofThree: 'Direct enquiries',
  heroGlassTitle: 'Chembuchira, Thrissur',
  heroGlassText: 'Message the farm directly',
  defaultWhatsappMessage: 'Hello Midhula Farm Hut, I would like to enquire about fish.',
  fishWhatsappMessage: 'Hello Midhula Farm Hut, I would like to ask about {fish}.',
  ourFishTitle: 'Find your next fish',
  ourFishIntro: 'Browse real photos and confirmed pair prices. Message us on WhatsApp to check availability.',
  fishEyebrow: 'Shop the farm',
  heroProofLabel: 'Farm highlights',
  allFish: 'All fish',
  filterLabel: 'Filter fish',
  askAboutFish: 'Enquire on WhatsApp',
  enquireShort: 'Enquire',
  alsoAsk: 'For fry, fish food and edible fish, ask on WhatsApp.',
  moreVarieties: 'View all pair prices',
  priceListNote: 'Confirmed pair prices supplied by Midhula Farm Hut.',
  priceUnit: '/ pair',
  priceUnavailable: 'Price not supplied',
  askPrice: 'Ask on WhatsApp',
  journeyEyebrow: 'Simple ordering',
  journeyTitle: 'From choosing to WhatsApp',
  journeyIntro: 'Pick a variety, send your question, and confirm the details directly with the farm.',
  journeyPhotoNote: 'A real moment from the farm',
  journeyPhotoAlt: 'Fish being netted at Midhula Farm Hut',
  journeyCta: 'Ask about your fish',
  courierVisualLabel: 'India',
  farmTitle: 'Visit the farm',
  farmStory: 'Family-run ornamental and edible fish farm in Thrissur, Kerala.',
  farmLocation: 'Nooluvally, Chembuchira, Thrissur, Kerala.',
  instagramEyebrow: 'Real farm moments',
  instagramTitle: 'A glimpse of the farm',
  instagramIntro: 'Real photos from @midhula_farm_hut.',
  instagramCta: 'Follow on Instagram',
  contactEyebrow: 'Talk to the farm',
  contactTitle: 'Not sure which fish to choose?',
  contactIntro: 'Send your question directly to the farm on WhatsApp.',
  enquiryNameLabel: 'Your name (optional)',
  enquiryFishLabel: 'Fish category (optional)',
  enquiryMessageLabel: 'Your message (optional)',
  enquiryNamePlaceholder: 'e.g. Arun',
  enquiryMessagePlaceholder: 'Tell us what you are looking for',
  enquiryDefaultMessage: 'Hello Midhula Farm Hut, I would like to enquire about fish.',
  enquirySubmit: 'Send enquiry on WhatsApp',
  enquiryNote: 'Opens WhatsApp with your message. Nothing is sent until you tap send.',
  notSureYet: 'Not sure yet',
  visitTitle: 'Visit the farm',
  visitPrompt: 'Prefer to message first?',
  visitWhatsapp: 'Chat on WhatsApp',
  addressLabel: 'Address',
  mapLabel: 'Get directions',
  stickyWhatsapp: 'WhatsApp the farm',
  footerNote: 'Ornamental and edible fish from Thrissur, Kerala.',
};

// Malayalam is intentionally limited to navigation and CTA labels.
// Descriptive copy, product names, alt text, and the tagline remain English.
const malayalamLabels: Partial<typeof en> = {
  skipToContent: 'ഉള്ളടക്കത്തിലേക്ക് പോകുക',
  menuOpen: 'മെനു തുറക്കുക',
  menuClose: 'മെനു അടയ്ക്കുക',
  primaryNav: 'പ്രധാന നാവിഗേഷൻ',
  homeLabel: 'Midhula Farm Hut മുഖപ്പ്',
  languageSwitch: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
  whatsapp: 'വാട്സാപ്പ്',
  orderWhatsapp: 'ഫാമിനോട് വാട്സാപ്പിൽ ചോദിക്കുക',
  seeOurFish: 'മീൻ കാണുക',
  askAboutFish: 'വാട്സാപ്പിൽ അന്വേഷിക്കുക',
  enquireShort: 'അന്വേഷിക്കുക',
  moreVarieties: 'എല്ലാ ജോഡി വിലകളും കാണുക',
  askPrice: 'വാട്സാപ്പിൽ ചോദിക്കുക',
  instagramCta: 'ഇൻസ്റ്റാഗ്രാം പിന്തുടരുക',
  mapLabel: 'വഴികാട്ടി തുറക്കുക',
  stickyWhatsapp: 'ഫാമിനോട് വാട്സാപ്പിൽ ചോദിക്കുക',
  enquirySubmit: 'വാട്സാപ്പിൽ അന്വേഷണ സന്ദേശം അയയ്ക്കുക',
  visitWhatsapp: 'വാട്സാപ്പിൽ ചാറ്റ് ചെയ്യുക',
};

const ml: typeof en = { ...en, ...malayalamLabels };

export const copy: Record<Lang, typeof en> = { en, ml };

export const navigation: { id: string; label: LocalizedText }[] = [
  { id: 'our-fish', label: { en: 'Fish', ml: 'മീൻ' } },
  { id: 'journey', label: { en: 'How it works', ml: 'എങ്ങനെ ഓർഡർ ചെയ്യാം' } },
  { id: 'instagram', label: { en: 'Instagram', ml: 'ഇൻസ്റ്റാഗ്രാം' } },
  { id: 'visit', label: { en: 'Visit', ml: 'സന്ദർശിക്കുക' } },
];

export type FishItem = {
  id: string;
  name: string;
  category: LocalizedText;
  image: string;
  alt: LocalizedText;
  price: number | null;
};

export const featuredFish: FishItem[] = [
  {
    id: 'pineapple-swordtail',
    name: 'Pineapple swordtail',
    category: { en: 'Swordtail', ml: 'Swordtail' },
    image: '/assets/fish/pineapple-swordtail.webp',
    alt: {
      en: 'Pineapple swordtail held over a net at Midhula Farm Hut', ml: 'Pineapple swordtail held over a net at Midhula Farm Hut',
    },
    price: 200,
  },
  {
    id: 'balloon-platy',
    name: 'Balloon platy',
    category: { en: 'Platy', ml: 'Platy' },
    image: '/assets/fish/balloon-platy.webp',
    alt: {
      en: 'Balloon platy from Midhula Farm Hut', ml: 'Balloon platy from Midhula Farm Hut',
    },
    price: 60,
  },
  {
    id: 'pecoak-blue',
    name: 'Pecoak blue',
    category: { en: 'Guppy', ml: 'Guppy' },
    image: '/assets/fish/pecoak-blue.webp',
    alt: {
      en: 'Pecoak blue guppy held in a hand at Midhula Farm Hut', ml: 'Pecoak blue guppy held in a hand at Midhula Farm Hut',
    },
    price: 120,
  },
  {
    id: 'sankekoi-swordtail',
    name: 'Sankekoi swordtail',
    category: { en: 'Swordtail', ml: 'Swordtail' },
    image: '/assets/fish/sankekoi-swordtail.webp',
    alt: {
      en: 'Sankekoi swordtail from Midhula Farm Hut', ml: 'Sankekoi swordtail from Midhula Farm Hut',
    },
    price: 250,
  },
  {
    id: 'calico-platy',
    name: 'Calico platy',
    category: { en: 'Platy', ml: 'Platy' },
    image: '/assets/fish/calico-platy.webp',
    alt: {
      en: 'Calico platy from Midhula Farm Hut', ml: 'Calico platy from Midhula Farm Hut',
    },
    price: 200,
  },
  {
    id: 'see-through-koi',
    name: 'See-through koi',
    category: { en: 'Guppy', ml: 'Guppy' },
    image: '/assets/fish/see-through-koi.webp',
    alt: {
      en: 'See-through koi fish in a tank at Midhula Farm Hut', ml: 'See-through koi fish in a tank at Midhula Farm Hut',
    },
    price: 150,
  },
];

export type JourneyStep = {
  id: 'choose' | 'net' | 'courier';
  title: LocalizedText;
  body: LocalizedText;
  image: string | null;
  alt: LocalizedText;
};

export const journeySteps: JourneyStep[] = [
  {
    id: 'choose',
    title: { en: 'Choose your fish', ml: 'Choose your fish' },
    body: {
      en: 'Browse the varieties and confirmed pair prices.', ml: 'Browse the varieties and confirmed pair prices.',
    },
    image: '/assets/fish/red-lace-guppy.webp',
    alt: {
      en: 'Red lace guppy from Midhula Farm Hut', ml: 'Red lace guppy from Midhula Farm Hut',
    },
  },
  {
    id: 'net',
    title: { en: 'Send a WhatsApp enquiry', ml: 'Send a WhatsApp enquiry' },
    body: {
      en: 'Tell the farm which fish you want and ask your question.', ml: 'Tell the farm which fish you want and ask your question.',
    },
    image: '/assets/fish/midnight-platy.webp',
    alt: {
      en: 'Fish being netted at Midhula Farm Hut', ml: 'Fish being netted at Midhula Farm Hut',
    },
  },
  {
    id: 'courier',
    title: { en: 'Confirm the details', ml: 'Confirm the details' },
    body: {
      en: 'Ask about availability and collection or courier options.', ml: 'Ask about availability and collection or courier options.',
    },
    image: null,
    alt: { en: '', ml: '' },
  },
];

export type PriceListItem = {
  id: string;
  name: string;
  price: number | null;
};

export type PriceGroup = {
  id: string;
  label: LocalizedText;
  items: PriceListItem[];
};

// User-confirmed pair prices. Older WhatsApp catalog prices are intentionally not used.
export const priceGroups: PriceGroup[] = [
  {
    id: 'swordtails',
    label: { en: 'Swordtails', ml: 'Swordtails' },
    items: [
      { id: 'calico-swordtail', name: 'Calico swordtail', price: 200 },
      { id: 'kohasu-koi-swordtail', name: 'Kohasu koi swordtail', price: 200 },
      { id: 'red-swordtail', name: 'Red swordtail', price: 60 },
      { id: 'berlin-koi-swordtail', name: 'Berlin koi swordtail', price: 200 },
      { id: 'koi-swordtail-black-eye', name: 'Koi swordtail black eye', price: 200 },
      { id: 'albino-swordtail-red', name: 'Albino swordtail red', price: 150 },
      { id: 'sankekoi-swordtail', name: 'Sankekoi swordtail', price: 250 },
      { id: 'layertail-red-black-eye', name: 'Layertail red black eye', price: 500 },
      { id: 'red-tuxedo-swordtail', name: 'Red tuxedo swordtail', price: 200 },
      { id: 'green-tuxedo-swordtail', name: 'Green tuxedo swordtail', price: 180 },
      { id: 'albino-yellow-swordtail', name: 'Albino yellow swordtail', price: 250 },
      { id: 'wild-swordtail', name: 'Wild swordtail', price: 100 },
      { id: 'pineapple-swordtail', name: 'Pineapple swordtail', price: 200 },
      { id: 'yellow-swordtail', name: 'Yellow swordtail', price: 500 },
      { id: 'wagtail-swordtail', name: 'Wagtail swordtail', price: 200 },
    ],
  },
  {
    id: 'platies',
    label: { en: 'Platies', ml: 'Platies' },
    items: [
      { id: 'red-top', name: 'Red top', price: 50 },
      { id: 'midnight', name: 'Midnight', price: 60 },
      { id: 'bumblebee', name: 'Bumblebee', price: 150 },
      { id: 'balloon', name: 'Balloon', price: 60 },
      { id: 'mickey-mouse-high-fin', name: 'Mickey Mouse high fin platy', price: 250 },
      { id: 'fancy-highfin', name: 'Fancy highfin', price: 150 },
      { id: 'red-pintail-platy', name: 'Red pintail platy', price: 200 },
      { id: 'red-wagtail-platy', name: 'Red wagtail platy', price: 80 },
      { id: 'red-wagtail-high-fin', name: 'Red wagtail high fin', price: 200 },
      { id: 'red-wagtail-pintail', name: 'Red wagtail pintail', price: 200 },
      { id: 'neon', name: 'Neon', price: 150 },
      { id: 'calico', name: 'Calico', price: 200 },
      { id: 'mickey-mouse', name: 'Mickey mouse', price: 50 },
      { id: 'red-top-wagtail-pintail', name: 'Red top wagtail pintail', price: 500 },
    ],
  },
  {
    id: 'guppies',
    label: { en: 'Guppies', ml: 'Guppies' },
    items: [
      { id: 'pecoak-blue', name: 'Pecoak blue', price: 120 },
      { id: 'violet-king-cobra', name: 'Violet king cobra', price: 150 },
      { id: 'koi-tuxedo', name: 'Koi tuxedo', price: 150 },
      { id: 'metal-black-lace', name: 'Metal black lace', price: 120 },
      { id: 'jet-black', name: 'Jet black', price: 150 },
      { id: 'see-through-koi', name: 'See-through koi', price: 150 },
      { id: 'snow-white', name: 'Snow white', price: 250 },
      { id: 'iovary-green', name: 'Iovary green', price: null },
    ],
  },
];

export type InstagramPost = {
  id: string;
  image: string;
  alt: LocalizedText;
};

// These are supplied real images. They link to the profile; no post URLs were supplied.
export const instagramPosts: InstagramPost[] = [
  {
    id: 'afr',
    image: '/assets/instagram/afr.webp',
    alt: { en: 'Orange fish in a Midhula Farm Hut tank', ml: 'Orange fish in a Midhula Farm Hut tank' },
  },
  {
    id: 'beeta',
    image: '/assets/instagram/beeta.webp',
    alt: { en: 'Blue betta in a Midhula Farm Hut tank', ml: 'Blue betta in a Midhula Farm Hut tank' },
  },
  {
    id: 'metal-red',
    image: '/assets/instagram/metal-red.webp',
    alt: { en: 'Red fish in a Midhula Farm Hut tank', ml: 'Red fish in a Midhula Farm Hut tank' },
  },
  {
    id: 'pecoak-blue',
    image: '/assets/instagram/pecoak-blue.webp',
    alt: { en: 'Pecoak blue fish held at Midhula Farm Hut', ml: 'Pecoak blue fish held at Midhula Farm Hut' },
  },
  {
    id: 'srilankan-snow-white',
    image: '/assets/instagram/srilankan-snow-white.webp',
    alt: { en: 'Snow white fish held at Midhula Farm Hut', ml: 'Snow white fish held at Midhula Farm Hut' },
  },
  {
    id: 'vilot-king-kobra',
    image: '/assets/instagram/vilot-king-kobra.webp',
    alt: { en: 'Fish in a Midhula Farm Hut tank', ml: 'Fish in a Midhula Farm Hut tank' },
  },
];

export const metadataContent = {
  title: 'Midhula Farm Hut | Fish farm in Thrissur, Kerala',
  description: 'Browse real fish photos and confirmed pair prices from Midhula Farm Hut in Thrissur. Send a WhatsApp enquiry directly to the farm.',
  ogImageAlt: 'Midhula Farm Hut fish farm',
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(price: number, unit: string) {
  return `${site.currency}${price} ${unit}`;
}
