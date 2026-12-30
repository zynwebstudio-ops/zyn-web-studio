export const STUDIO_INFO = {
  name: 'ZYN WEB STUDIO',
  tagline: 'Fast · Mobile Friendly · Trusted Websites',
  phoneDisplay: '03153600392',
  whatsappNumber: '923153600392',
  email: 'info.zynwebstudio@gmail.com',
  logoPath: '/assets/aistudio/zyn_logo_opt.webp',
  coverPath: '/assets/aistudio/IMG-20261227-WA0014_4b7d9269.jpg',
  social: {
    facebook: 'https://www.facebook.com/share/1KsFHqt7sZ/',
    instagram: 'https://www.instagram.com/zynwebstudio?bqrl=MXM4dzVuczN0bHZ6Mw==',
    tiktok: 'https://www.tiktok.com/@zynwebstudio',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  delivery: string;
  summary: string;
  recommended?: boolean;
  features: string[];
  whatsappMessage: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    name: 'BASIC PLAN',
    price: 'Rs. 8,000',
    numericPrice: 8000,
    delivery: '3-5 Days',
    summary: 'Perfect starting website for local shops, freelancers, and personal services.',
    features: [
      '1 Page Website',
      'Mobile Friendly Design',
      'WhatsApp Button',
      '7 Days Free Support',
      '1 Choti Change Free',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe BASIC PLAN (Rs. 8,000) order karna hai. Delivery Time: 3-5 Days. Please details share karein.',
  },
  {
    id: 'standard',
    name: 'STANDARD PLAN',
    price: 'Rs. 15,000',
    numericPrice: 15000,
    delivery: '7-10 Days',
    summary: 'Complete multi-page business website built to bring leads and customer trust.',
    recommended: true,
    features: [
      '5 Pages Website',
      'Mobile Friendly + Fast Speed',
      'WhatsApp Button + Contact Form',
      'Basic SEO Setup',
      '15 Days Free Support',
      '2 Choti Changes Free',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe STANDARD PLAN (Rs. 15,000) order karna hai. Delivery Time: 7-10 Days. Please details share karein.',
  },
  {
    id: 'premium',
    name: 'PREMIUM PLAN',
    price: 'Rs. 25,000',
    numericPrice: 25000,
    delivery: '12-15 Days',
    summary: 'High-impact branded website with Google visibility and extended support.',
    features: [
      '10 Pages Website',
      'Premium Design + Fast Speed',
      'WhatsApp Button + Contact Form',
      'Basic SEO + Google Business Profile',
      'Social Media Links Setup',
      '30 Days Free Support',
      '4 Choti Changes Free',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe PREMIUM PLAN (Rs. 25,000) order karna hai. Delivery Time: 12-15 Days. Please details share karein.',
  },
  {
    id: 'online-store',
    name: 'ONLINE STORE PLAN',
    price: 'Rs. 40,000',
    numericPrice: 40000,
    delivery: '15 Days',
    summary: 'Full-featured e-commerce store ready to accept orders across Pakistan.',
    features: [
      'Full Online Store Website',
      'Unlimited Products Add Karne Ki Option',
      'Add To Cart + Order System',
      'Cash on Delivery / JazzCash Payment Setup',
      'WhatsApp Order System',
      'Basic SEO + Google Business Profile',
      'Facebook + Instagram Page Setup',
      '30 Days Free Support',
      '4 Choti Changes Free',
      '2 Months Free Maintenance',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe ONLINE STORE PLAN (Rs. 40,000) order karna hai. Delivery Time: 15 Days. Please details share karein.',
  },
];

export type PortfolioCategory = 'All' | 'Basic' | 'Standard' | 'Premium' | 'Online Store';

export type MockupVariant =
  | 'ecommerce'
  | 'school'
  | 'business'
  | 'clinic'
  | 'cafe'
  | 'realestate';

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'All'>;
  packageRef: string;
  deliveryDays: string;
  summary: string;
  highlights: string[];
  outcome: string;
  variant: MockupVariant;
  imageUrl?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'pakistan-naujawan-party',
    title: 'Pakistan Naujawan Party',
    client: 'Official Organization Website',
    category: 'Premium',
    packageRef: 'PREMIUM PLAN',
    deliveryDays: '12-15 Days',
    summary:
      'Custom bilingual (English & Urdu) website with member login/register portal, manifesto section, stats overview, and responsive layout.',
    highlights: [
      'English / Urdu language toggle',
      'Member Login & Registration portal',
      'Mobile-friendly layout with clean navigation',
    ],
    outcome: '',
    variant: 'business',
    imageUrl: '/assets/aistudio/pnp_portfolio_opt.webp',
  },
  {
    id: 'personal-portfolio-basic',
    title: 'Personal Portfolio Website',
    client: 'Basic Plan Design',
    category: 'Basic',
    packageRef: 'BASIC PLAN',
    deliveryDays: '3-5 Days',
    summary:
      'Clean single-page dark portfolio website with hero intro, about section, skills, project showcase grid, and direct contact links.',
    highlights: [
      'Mobile-friendly 1-page layout',
      'About, Skills & Project grid sections',
      'Direct contact & social links',
    ],
    outcome: '',
    variant: 'business',
    imageUrl: '/assets/aistudio/portfolio_basic_opt.webp',
  },
  {
    id: 'mughlai-room-restaurant',
    title: 'The Mughlai Room Restaurant',
    client: 'Standard Plan Design',
    category: 'Standard',
    packageRef: 'STANDARD PLAN',
    deliveryDays: '7-10 Days',
    summary:
      'Complete restaurant & business website with menu categories, signature dishes, story section, customer reviews, and reservation button.',
    highlights: [
      'Multi-section menu & dish showcase',
      'Customer reviews & about story',
      'Table booking & contact details',
    ],
    outcome: '',
    variant: 'cafe',
    imageUrl: '/assets/aistudio/portfolio_standard_opt.webp',
  },
  {
    id: 'prime-estate-premium',
    title: 'PrimeEstate Real Estate',
    client: 'Premium Plan Design',
    category: 'Premium',
    packageRef: 'PREMIUM PLAN',
    deliveryDays: '12-15 Days',
    summary:
      'Modern property listing website featuring search filters, featured homes, city explorer cards, trust badges, and direct advisor contact.',
    highlights: [
      'Property search & category filter bar',
      'Featured listings & city showcase',
      'Lead-ready inquiry & call-to-action sections',
    ],
    outcome: '',
    variant: 'realestate',
    imageUrl: '/assets/aistudio/portfolio_premium_opt.webp',
  },
  {
    id: 'nova-footwear-store',
    title: 'NOVA Footwear Online Store',
    client: 'Online Store Plan Design',
    category: 'Online Store',
    packageRef: 'ONLINE STORE PLAN',
    deliveryDays: '15 Days',
    summary:
      'Full e-commerce store website with product categories, best sellers grid, shopping cart, promo banners, customer reviews, and newsletter.',
    highlights: [
      'Category browsing & product cards',
      'Shopping bag & checkout-ready layout',
      'Customer reviews & mobile-responsive design',
    ],
    outcome: '',
    variant: 'ecommerce',
    imageUrl: '/assets/aistudio/portfolio_store_opt.webp',
  },
];

export interface ClientReview {
  id: string;
  author: string;
  business?: string;
  projectType: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export const DEFAULT_CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-hamza-jhelum',
    author: 'Hamza - Jhelum',
    projectType: 'Business Website',
    rating: 5,
    comment:
      'Yar me ne pehle 2 bandon se kaam karwaya tha paisay zaya hogaye in se karwaya to kaam hogya trusted hain',
    createdAt: '',
  },
  {
    id: 'rev-usman-islamabad',
    author: 'Usman - Islamabad',
    projectType: 'Business Website',
    rating: 5,
    comment:
      'Rate bhi munasib tha or kaam bhi saaf suthra kia Whatsapp pe reply bhi jaldi dete hain',
    createdAt: '',
  },
  {
    id: 'rev-ayesha-faisalabad',
    author: 'Ayesha - Faisalabad',
    projectType: 'Boutique Page',
    rating: 5,
    comment:
      'Mujhe apne boutique ke liye page chahiye tha inhon ne bohot pyara bana ke dia customer ko bohot pasand aya',
    createdAt: '',
  },
  {
    id: 'rev-ali-raza-gujranwala',
    author: 'Ali Raza - Gujranwala',
    projectType: 'Standard Plan',
    rating: 4,
    comment:
      'Kaam 5 din me hogya tha jesa bola tha wesa hi bana ke dia shukriya bhai',
    createdAt: '',
  },
  {
    id: 'rev-sana-hyderabad',
    author: 'Sana - Hyderabad',
    projectType: 'Parlour Website',
    rating: 5,
    comment:
      'Meri parlour ke liye website banai ab customer whatsapp pe hi order kar lete hain bohat asani hogayi',
    createdAt: '',
  },
  {
    id: 'rev-noman-abbottabad',
    author: 'Noman - Abbottabad',
    projectType: 'Business Website',
    rating: 5,
    comment:
      'Website bohot fast chalti hai mobile pe bhi sahi khulti hai mujhe to bohot pasand ayi',
    createdAt: '',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Idea on WhatsApp',
    description:
      'Pick a package or tell us your business name, services, and sample colors. No complicated forms required.',
  },
  {
    step: '02',
    title: 'Fast Design & Development',
    description:
      'We build a clean, mobile-friendly website tailored to your brand and share a live preview on schedule (3–15 days based on plan).',
  },
  {
    step: '03',
    title: 'Review, Launch & Support',
    description:
      'After your approval and quick revisions, we launch your website with active WhatsApp buttons and ongoing support.',
  },
];

export const STUDIO_STATS = [
  { value: '3–15 Days', label: 'Project Delivery Time' },
  { value: '100%', label: 'Mobile-Friendly Layouts' },
  { value: 'Rs. 8,000', label: 'Starting Package Price' },
  { value: 'Direct', label: 'WhatsApp Support' },
];

export type InquiryStatus = 'New' | 'Contacted' | 'Completed';

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  packageName: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface StudioSettings {
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  tagline: string;
  facebook: string;
  instagram: string;
  tiktok: string;
}

export const DEFAULT_STUDIO_SETTINGS: StudioSettings = {
  phoneDisplay: STUDIO_INFO.phoneDisplay,
  whatsappNumber: STUDIO_INFO.whatsappNumber,
  email: STUDIO_INFO.email,
  tagline: STUDIO_INFO.tagline,
  facebook: STUDIO_INFO.social.facebook,
  instagram: STUDIO_INFO.social.instagram,
  tiktok: STUDIO_INFO.social.tiktok,
};

export type InvoiceStatus = 'PARTIALLY PAID' | 'FULLY PAID' | 'Unpaid' | 'Advance Paid' | 'Paid';

export interface SavedInvoice {
  id: string;
  invoiceNumber: string;
  date: string;
  studioSubtitle: string;
  clientName: string;
  businessName: string;
  phone: string;
  address: string;
  websitePackage: string;
  extraServices: string;
  domain: string;
  deliveryDate: string;
  totalAmount: number;
  discount: number;
  advancePaid: number;
  notes: string;
  jazzCash: string;
  easypaisa: string;
  whatsappContact: string;
  status: InvoiceStatus;
  updatedAt: string;
}

export const DEFAULT_INVOICE_PAYMENT = {
  studioSubtitle: 'Professional Website Services - Jhelum',
  jazzCash: '0327-9127486 - Muhammad Khurram',
  easypaisa: '0343-5936608 - Muhammad Khurram',
  whatsappContact: '0315-3600392',
} as const;

export const INVOICE_NOTES_PRESETS = {
  advance:
    '50% advance payment confirms your order. Remaining balance is due on delivery. Free demo will be shown before final payment. 7 days free support after delivery. For any changes, contact on WhatsApp: 03153600392',
  full:
    'Full payment received. Thank you for completing your payment! Your website order is confirmed with no remaining balance. 7 days free support is included after delivery. For any changes, contact on WhatsApp: 03153600392',
} as const;

export function getDisplayInvoiceStatus(status: InvoiceStatus): 'FULLY PAID' | 'PARTIALLY PAID' {
  if (status === 'FULLY PAID' || status === 'Paid') return 'FULLY PAID';
  return 'PARTIALLY PAID';
}
