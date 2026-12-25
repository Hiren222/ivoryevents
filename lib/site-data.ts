import type { StaticImageData } from 'next/image';

// =============================================================================
// EASY-TO-SWAP PHOTOGRAPHY ASSETS
// Your real event photos are imported below. To add or replace a photo,
// update the import path or swap in a string path from /public/images/.
// =============================================================================
import engagementFloralWallImg from '@/Increase_image_quality_109a3d28.png';
import traditionalWoodenStageImg from '@/Increase_image_quality_2fe47483.png';
import rainbowBirthdayKathaImg from '@/Increase_image_quality_672f9085.png';
import outdoorJasmineHaldiImg from '@/Increase_image_quality_175c0c35.png';
import marigoldHaldiLoungeImg from '@/Increase_image_quality_51b90d6d.png';
import jungleThemeEntranceImg from '@/Increase_image_quality_2c4d01d3.png';
import bananaLeafMograStageImg from '@/Increase_image_quality_0fda40f9.png';
import royalWhiteElephantStageImg from '@/Increase_image_quality_6a3faf0d.png';
import sunflowerHaldiWelcomeImg from '@/IINCREASE_THE_QUALITY_b492ead0.png';
import terraceMarigoldHaldiImg from '@/IINCREASE_THE_QUALITY_ee0a6bb1.png';
import poolsideHaldiStageImg from '@/IINCREASE_THE_QUALITY_b2e4d19b.png';
import floralElephantDetailImg from '@/IINCREASE_THE_QUALITY_4a1e060c.png';
import teddyHotAirBirthdayImg from '@/IINCREASE_THE_QUALITY_abe809f1.png';

export type ImageSource = StaticImageData | string;

export type GalleryCategory =
  | 'Engagement & Floral'
  | 'Haldi & Traditional'
  | 'Birthdays & Themes';

export interface FeaturedShowcaseItem {
  id: string;
  label: string;
  title: string;
  description: string;
  eventType: EventTypeOption;
  highlights: string[];
  src: ImageSource;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  eventType: EventTypeOption;
  location: string;
  src: ImageSource;
  alt: string;
  aspectClass: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  timeAgo: string;
  text: string;
  avatarBg: string;
  avatarText: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  eventType: EventTypeOption;
  iconName:
    | 'cake'
    | 'party'
    | 'baby'
    | 'candy'
    | 'flower'
    | 'heart';
}

export interface StatCounterItem {
  id: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'zap' | 'pricing' | 'theme' | 'clock' | 'calendar';
}

export type EventTypeOption =
  | 'Birthday'
  | 'Baby Shower'
  | 'Engagement'
  | 'Mehndi / Pre-Wedding'
  | 'Anniversary'
  | 'Other';

// =============================================================================
// BUSINESS DETAILS (Edit here to update across the entire website)
// =============================================================================
export const BUSINESS_INFO = {
  name: 'Ivory Events',
  subtitle: 'Event Management Company',
  founder: 'Reshma Jade',
  tagline:
    'Elegant birthdays, baby showers, engagements, and themed celebrations in Badlapur.',
  category: 'Event Management Company',
  rating: '5.0',
  reviewCount: 44,
  phoneDisplay: '091302 03142',
  phoneHref: 'tel:+919130203142',
  whatsappNumber: '919130203142',
  whatsappDefaultMessage:
    'Hello Ivory Events! I would like to inquire about event decoration.',
  address:
    'Pratik Bungalow, Badlapur - Katai Rd, opposite Croma, Katrap, Badlapur East, Maharashtra 421503',
  shortAddress: 'Katrap, Badlapur East, Maharashtra 421503',
  plusCode: '56GG+27 Badlapur, Maharashtra',
  hoursSummary: 'Open every day, 10 AM – 10 PM',
  openHour: 10,
  closeHour: 22,
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Ivory+events+Pratik+bunglow+Katrap+Badlapur+421503&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ivory+events+Pratik+bunglow+Badlapur+Katai+Rd+opposite+Croma+Katrap+Badlapur+Maharashtra+421503',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ivory+events+Katrap+Badlapur+Maharashtra+421503',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
} as const;

// =============================================================================
// ANIMATED STATS BAR (Edit your years of experience & events completed here)
// =============================================================================
export const STATS_ITEMS: StatCounterItem[] = [
  {
    id: 'rating',
    target: 5.0,
    decimals: 1,
    suffix: ' ★',
    label: 'Google Rating',
    sublabel: 'Consistent 5-star feedback',
  },
  {
    id: 'reviews',
    target: 44,
    suffix: '+',
    label: 'Happy Reviews',
    sublabel: 'Verified Google clients',
  },
  {
    id: 'experience',
    target: 5,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Trusted across Badlapur',
  },
  {
    id: 'events',
    target: 250,
    suffix: '+',
    label: 'Events Styled',
    sublabel: 'Small & grand functions',
  },
];

// =============================================================================
// WHY CHOOSE US CARDS
// =============================================================================
export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'prompt-service',
    title: 'Prompt & dependable',
    description:
      'Quick responses on call and WhatsApp—even for last-minute mehndi, birthday, or surprise celebrations.',
    iconName: 'zap',
  },
  {
    id: 'fair-pricing',
    title: 'Budget friendly',
    description:
      'Thoughtful, transparent quotes tailored to your celebration size so every function looks stunning within budget.',
    iconName: 'pricing',
  },
  {
    id: 'creative-themes',
    title: 'Innovative themes',
    description:
      'From neon birthday backdrops and baby showers to floral engagement stages, every setup matches your vision.',
    iconName: 'theme',
  },
  {
    id: 'on-time-setup',
    title: 'On-time execution',
    description:
      'Reshma Jade and our team arrive early and complete every balloon, light, and drape neatly on schedule.',
    iconName: 'clock',
  },
  {
    id: 'open-7-days',
    title: 'Open 7 days',
    description:
      'Available every single day from 10 AM to 10 PM for consultations, theme planning, and weekend events.',
    iconName: 'calendar',
  },
];

export const OPENING_HOURS = [
  { day: 'Monday', hours: '10:00 AM – 10:00 PM', dayIndex: 1 },
  { day: 'Tuesday', hours: '10:00 AM – 10:00 PM', dayIndex: 2 },
  { day: 'Wednesday', hours: '10:00 AM – 10:00 PM', dayIndex: 3 },
  { day: 'Thursday', hours: '10:00 AM – 10:00 PM', dayIndex: 4 },
  { day: 'Friday', hours: '10:00 AM – 10:00 PM', dayIndex: 5 },
  { day: 'Saturday', hours: '10:00 AM – 10:00 PM', dayIndex: 6 },
  { day: 'Sunday', hours: '10:00 AM – 10:00 PM', dayIndex: 0 },
] as const;

export const EVENT_TYPES: EventTypeOption[] = [
  'Birthday',
  'Baby Shower',
  'Engagement',
  'Mehndi / Pre-Wedding',
  'Anniversary',
  'Other',
];

// =============================================================================
// HERO & SIGNATURE SHOWCASE IMAGES
// =============================================================================
export const HERO_MEDIA = {
  primary: {
    src: royalWhiteElephantStageImg as ImageSource,
    alt: 'Royal white floral and baby breath stage with hanging jasmine tassels, brass elephant sculptures, and gold kalash pillars by Ivory Events',
    caption: 'Royal Floral & Elephant Stage',
  },
  secondary: {
    src: marigoldHaldiLoungeImg as ImageSource,
    alt: 'Yellow and white marigold floral haldi lounge with golden hoop drape, wooden bench, and pampas grass arrangements by Ivory Events',
    caption: 'Marigold Haldi Lounge',
  },
  tertiary: {
    src: engagementFloralWallImg as ImageSource,
    alt: 'Lush green foliage and white floral engagement wall with gold geometric panels and custom couple sign by Ivory Events',
    caption: 'Engagement Floral Stage',
  },
};

export const FEATURED_SHOWCASE: FeaturedShowcaseItem[] = [
  {
    id: 'spotlight-engagement',
    label: 'Engagement',
    title: 'Royal white floral arch with brass elephant accents',
    description:
      'A signature Ivory Events look blending fresh white blooms, hanging jasmine tassels, gold kalash pillars, and sculpted brass elephants for an unforgettable engagement or reception stage.',
    eventType: 'Engagement',
    highlights: ['White floral & mogra arch', 'Brass elephant & kalash props', 'Velvet seating & warm uplights'],
    src: royalWhiteElephantStageImg,
    alt: 'Wide view of white floral arch stage with brass elephant sculptures, gold kalash pillars, and cream velvet sofa',
  },
  {
    id: 'spotlight-haldi',
    label: 'Haldi Lounge',
    title: 'Vibrant marigold & pampas haldi backdrop',
    description:
      'Hand-strung yellow and white marigold curtains paired with a draped golden hoop, wooden bench, macrame cushions, and woven pampas baskets for sunlit daytime celebrations.',
    eventType: 'Mehndi / Pre-Wedding',
    highlights: ['Fresh marigold curtain wall', 'Pom-pom draped gold hoop', 'Boho bench & floral baskets'],
    src: marigoldHaldiLoungeImg,
    alt: 'Marigold and white floral haldi backdrop with wooden bench, golden hoop canopy, and pampas grass arrangements',
  },
  {
    id: 'spotlight-traditional',
    label: 'Traditional',
    title: 'Fresh banana leaf & mogra temple backdrop',
    description:
      'Rich green banana leaves layered seamlessly with hanging mogra garlands, pink lotus buds, and illuminated golden pillars for traditional ceremonies and festive milestones.',
    eventType: 'Mehndi / Pre-Wedding',
    highlights: ['Natural banana leaf wall', 'Mogra garlands & lotus accents', 'Illuminated gold pillars'],
    src: bananaLeafMograStageImg,
    alt: 'Traditional banana leaf wall decorated with hanging mogra garlands, pink lotus buds, gold pillars, and tufted bench',
  },
  {
    id: 'spotlight-foliage',
    label: 'Floral Wall',
    title: 'Lush greenery & white rose couple stage',
    description:
      'Floor-to-ceiling foliage transitioning into dense white roses, framed by geometric gold jali panels and a custom couple name sign for intimate banquet engagements.',
    eventType: 'Engagement',
    highlights: ['Custom couple name signage', 'Gold geometric side panels', 'Layered floral & greenery wall'],
    src: engagementFloralWallImg,
    alt: 'Lush green and white floral wall engagement stage with Lalit & Rishma signage and gold geometric side panels',
  },
];

// =============================================================================
// SERVICES LIST
// =============================================================================
export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'birthday-decorations',
    title: 'Birthday Decorations',
    description:
      'Surprise and milestone birthday setups featuring balloon garlands, neon lights, custom cake stands, and color-coordinated backdrops.',
    eventType: 'Birthday',
    iconName: 'cake',
  },
  {
    number: '02',
    id: 'engagement-setups',
    title: 'Engagement Setups',
    description:
      'Elegant ring ceremony stages with neat floral arches, flowing drapes, plush seating, and warm ambient lighting.',
    eventType: 'Engagement',
    iconName: 'heart',
  },
  {
    number: '03',
    id: 'baby-shower',
    title: 'Baby Shower Decor',
    description:
      'Soft pastel palettes, customized welcome boards, and photo-ready backdrops designed exactly the way your family envisions.',
    eventType: 'Baby Shower',
    iconName: 'baby',
  },
  {
    number: '04',
    id: 'mehndi-pre-wedding',
    title: 'Mehndi & Pre-Wedding',
    description:
      'Vibrant, festive mehndi and haldi backdrops crafted smoothly—even when planned on a tight, short-notice schedule.',
    eventType: 'Mehndi / Pre-Wedding',
    iconName: 'flower',
  },
  {
    number: '05',
    id: 'themed-parties',
    title: 'Themed Party Decor',
    description:
      'A wide collection of creative kids and family themes—jungle safari, pastel rainbow, teddy hot-air balloon, and custom aesthetic setups.',
    eventType: 'Birthday',
    iconName: 'candy',
  },
  {
    number: '06',
    id: 'balloon-lighting',
    title: 'Balloons, Lights & Drapes',
    description:
      'Organic balloon arches, neon signage, fairy curtain lights, and clean fabric draping for small home gatherings or grand halls.',
    eventType: 'Anniversary',
    iconName: 'party',
  },
];

// =============================================================================
// GALLERY IMAGES (All 13 authentic Ivory Events setups)
// =============================================================================
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Royal White Floral & Gold Elephant Stage',
    category: 'Engagement & Floral',
    eventType: 'Engagement',
    location: 'Badlapur East',
    src: royalWhiteElephantStageImg,
    alt: 'Wide engagement stage with white floral arch, hanging jasmine tassels, brass elephant sculptures, gold kalash pillars, and velvet sofa',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-2',
    title: 'Teddy & Hot-Air Balloon 1st Birthday',
    category: 'Birthdays & Themes',
    eventType: 'Birthday',
    location: 'Katrap, Badlapur',
    src: teddyHotAirBirthdayImg,
    alt: 'Pastel blue, cream, and grey balloon arch with white arch backdrop, Happy Birthday neon sign, plush teddy bear, hot-air balloon cutout, and marquee 1',
    aspectClass: 'aspect-[9/16]',
  },
  {
    id: 'gal-3',
    title: 'Marigold & Pampas Haldi Lounge',
    category: 'Haldi & Traditional',
    eventType: 'Mehndi / Pre-Wedding',
    location: 'Badlapur East',
    src: marigoldHaldiLoungeImg,
    alt: 'Bright yellow and white marigold wall with draped golden hoop canopy, wooden bench, macrame pillow, and pampas grass arrangements',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-4',
    title: 'Carved Wood & Mogra Floral Stage',
    category: 'Engagement & Floral',
    eventType: 'Engagement',
    location: 'Badlapur',
    src: traditionalWoodenStageImg,
    alt: 'White draped stage with carved wooden partition, mogra garlands with pink rose accents, brass elephant lamps, and cream sofa',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-5',
    title: 'Lush Greenery & White Rose Couple Stage',
    category: 'Engagement & Floral',
    eventType: 'Engagement',
    location: 'Badlapur Banquet',
    src: engagementFloralWallImg,
    alt: 'Green foliage and white rose floral wall with gold geometric side panels, cream velvet sofa, and custom couple name sign',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'gal-6',
    title: 'Pastel Rainbow 1st Birthday Backdrop',
    category: 'Birthdays & Themes',
    eventType: 'Birthday',
    location: 'Badlapur East',
    src: rainbowBirthdayKathaImg,
    alt: 'Yellow, blue, pink, and lavender balloon arch with neon Happy Birthday sign, butterfly accents, and illuminated marquee number 1',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-7',
    title: 'Banana Leaf & Mogra Traditional Stage',
    category: 'Engagement & Floral',
    eventType: 'Mehndi / Pre-Wedding',
    location: 'Badlapur Hall',
    src: bananaLeafMograStageImg,
    alt: 'Fresh green banana leaf backdrop wall with hanging jasmine garlands, pink lotus buds, gold temple pillars, and tufted bench',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-8',
    title: 'Sunflower Haldi Ceremony Welcome',
    category: 'Haldi & Traditional',
    eventType: 'Mehndi / Pre-Wedding',
    location: 'Badlapur Villa',
    src: sunflowerHaldiWelcomeImg,
    alt: 'Bright yellow haldi ceremony welcome board surrounded by fresh sunflowers, marigold garlands, brass diya stands, and yellow petals',
    aspectClass: 'aspect-[9/16]',
  },
  {
    id: 'gal-9',
    title: 'Outdoor Jasmine Garland Haldi Stage',
    category: 'Haldi & Traditional',
    eventType: 'Mehndi / Pre-Wedding',
    location: 'Open-Air Venue, Badlapur',
    src: outdoorJasmineHaldiImg,
    alt: 'Outdoor courtyard haldi stage with layered jasmine garland curtain, dual brass urlis, peach draped pillars, and white rose stands',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-10',
    title: 'Terrace Floral & Marigold Haldi Setup',
    category: 'Haldi & Traditional',
    eventType: 'Mehndi / Pre-Wedding',
    location: 'Badlapur East',
    src: terraceMarigoldHaldiImg,
    alt: 'Rooftop terrace haldi decor with white floral arch, jasmine and marigold strings, brass urli, golden pillars, and warm fairy lights',
    aspectClass: 'aspect-[9/16]',
  },
  {
    id: 'gal-11',
    title: 'Jungle Safari Birthday Entrance',
    category: 'Birthdays & Themes',
    eventType: 'Birthday',
    location: 'Badlapur East',
    src: jungleThemeEntranceImg,
    alt: 'Jungle themed birthday welcome easel with tiger and elephant standees and earthy gold balloon column',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-12',
    title: 'Poolside Haldi Stage & Golden Urli',
    category: 'Haldi & Traditional',
    eventType: 'Mehndi / Pre-Wedding',
    location: 'Badlapur Farmhouse',
    src: poolsideHaldiStageImg,
    alt: 'Poolside daytime haldi setup with white floral frame, hanging jasmine and marigold strings, golden urli, and lotus pillars',
    aspectClass: 'aspect-[9/16]',
  },
  {
    id: 'gal-13',
    title: 'White Floral & Brass Elephant Detail',
    category: 'Engagement & Floral',
    eventType: 'Engagement',
    location: 'Badlapur East',
    src: floralElephantDetailImg,
    alt: 'Close-up of white rose arch, brass elephant sculpture, gold kalash pillars, and fresh white tuberose arrangements',
    aspectClass: 'aspect-[9/16]',
  },
];

// =============================================================================
// REAL GOOGLE REVIEWS (5.0★ from 44 reviews)
// =============================================================================
export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Verified Google Reviewer',
    timeAgo: 'a month ago',
    text: "We got my sister's baby shower decor done from Reshma & she did not fail to amaze us! Everything was perfect, up to the mark and exactly what we had visualised.",
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-2',
    name: 'Suvarna Pawar',
    timeAgo: 'a month ago',
    text: 'Nice decoration and team also friendly. Worth it! Amazing birthday decoration. The decorations were beautiful and creative.',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-3',
    name: 'Vinayak Ainkar',
    timeAgo: '10 months ago',
    text: 'Beautiful engagement setup with elegant decor and perfect lighting. Everything was arranged neatly and looked stunning. Highly recommended!',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-4',
    name: 'Jayshree Gore',
    timeAgo: 'a year ago',
    text: 'Reshma Jade and her team made my surprise birthday celebration extra special. The decoration done by her was meticulously planned with lovely color combination and perfect execution. Right from balloon decor, neon lights, cake stand as well as her hospitality was perfect. Thank you Ivory Events!',
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-5',
    name: 'Swarangi Kajale',
    timeAgo: 'a year ago',
    text: 'Ivory Events is one of the best event planners. They understand my needs and requirements and display the exact theme. They are so reliable and helpful. Their work is also so beautiful.',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-6',
    name: 'Sanket Shah, Local Guide',
    timeAgo: 'a year ago',
    text: 'They are really good. Excellent decor, timely delivery, and quite dependable. 100% recommended.',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-7',
    name: 'Tejal Goregaonkar',
    timeAgo: 'a year ago',
    text: "Reshma beautifully designed my daughter's birthday and turned our vision into a magical celebration. Every little detail from the decor to the overall vibe was handled with so much thought and creativity.",
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-8',
    name: 'Ankita Gupta, Local Guide',
    timeAgo: '9 months ago',
    text: "A huge part of this event's success goes to Ivory Events. Their professionalism, creativity, and commitment turned our vision into reality and made the entire experience smooth and memorable.",
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-9',
    name: 'Niket Palkar',
    timeAgo: 'a year ago',
    text: 'Exceptional service provided by the team, who demonstrated remarkable professionalism, cooperation, and patience. The decor was expertly designed and delivered on schedule, meeting our expectations.',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-10',
    name: 'Dr. Amol Ubale',
    timeAgo: 'a year ago',
    text: "The service was exceptional, showcasing professionalism and attentiveness. The team's creative execution of ideas was impressive, turning concepts into reality seamlessly.",
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-11',
    name: 'Akshata Gupta, Local Guide',
    timeAgo: '9 months ago',
    text: 'I asked for my mendhi setup at the last moment, just a day before, and Reshma did wonderful work.',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-12',
    name: 'Manjiri Kajale',
    timeAgo: 'a year ago',
    text: 'Ivory Events have worked for our events — birthday party, engagement ceremony and everything was done beautifully within budget. Would surely recommend them for all small as well as grand functions.',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-13',
    name: 'Tushar Baviskar, Local Guide',
    timeAgo: 'a year ago',
    text: 'Superb work, very innovative, that too budget friendly. Every time everything was done perfectly. I have given 20+ events to them, all were very nice.',
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-14',
    name: 'Shashank Pradhan',
    timeAgo: 'a year ago',
    text: 'Decoration was very good, also prepared everything within the time.',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-15',
    name: 'Ishita Bhalerao',
    timeAgo: 'a year ago',
    text: 'The creativity and uniqueness of the decor really made our day. Thank you Ivory Events!',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-16',
    name: 'Ratish Nair, Local Guide',
    timeAgo: 'a year ago',
    text: 'Great collection of variety themes. Absolutely love their work.',
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-17',
    name: 'Sayali Ghodke',
    timeAgo: '10 months ago',
    text: 'Very elegant and aesthetic decoration. As I described.',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-18',
    name: 'Siddhi Gadkari',
    timeAgo: 'a year ago',
    text: 'It was just so perfect, exactly the way I imagined.',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-19',
    name: 'Jyoti Sonawani, Local Guide',
    timeAgo: 'a year ago',
    text: 'Khup chan decoration aste.',
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
];

// =============================================================================
// HELPERS
// =============================================================================
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function getInitials(name: string): string {
  const clean = name.split(',')[0].trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'I';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
