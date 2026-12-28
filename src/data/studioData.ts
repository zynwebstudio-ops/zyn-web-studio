export const STUDIO_INFO = {
  name: 'ZYN WEB STUDIO',
  tagline: 'Website in 1–7 Days · Fast · Mobile Friendly · Trusted',
  phoneDisplay: '03153600392',
  whatsappNumber: '923153600392',
  email: 'info.zynwebstudio@gmail.com',
  logoPath: '/assets/aistudio/IMG-20261215-WA9710_540231c0.jpg',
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
    name: 'Basic Website',
    price: 'Rs. 8,000',
    numericPrice: 8000,
    delivery: '1–2 Days Delivery',
    summary: 'Ideal for personal brands, local shops, freelancers, and small service pages that need a clean online presence fast.',
    features: [
      'Up to 3 clean, mobile-friendly pages',
      'Direct WhatsApp chat button integration',
      'Contact details & Google Map location',
      'Fast loading layout for mobile & desktop',
      'Social media profile links in footer',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! I want to order the Basic Website package (Rs. 8,000). Please share the next steps.',
  },
  {
    id: 'business',
    name: 'Business Website',
    price: 'Rs. 15,000',
    numericPrice: 15000,
    delivery: '2–3 Days Delivery',
    summary: 'Built for growing companies, agencies, clinics, and service providers looking to convert visitors into WhatsApp leads.',
    recommended: true,
    features: [
      'Up to 6 custom-designed sections & pages',
      'Services showcase, gallery & testimonials',
      'Working inquiry form + WhatsApp buttons',
      'Basic on-page SEO & speed optimization',
      'Domain & hosting setup guidance',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! I want to order the Business Website package (Rs. 15,000). Please share the details.',
  },
  {
    id: 'premium',
    name: 'Premium Website',
    price: 'Rs. 25,000',
    numericPrice: 25000,
    delivery: '3–5 Days Delivery',
    summary: 'Bespoke high-converting design with custom animations, rich showcase layouts, and tailored brand presentation.',
    features: [
      'Up to 10 fully custom-designed pages',
      'Interactive portfolio, filters & sliders',
      'Priority WhatsApp & lead capture setup',
      'Full SEO structure & Core Web Vitals tuning',
      '30 days free post-launch support & edits',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! I want to order the Premium Website package (Rs. 25,000). Let us discuss my project.',
  },
  {
    id: 'school',
    name: 'School Website',
    price: 'Rs. 25,000',
    numericPrice: 25000,
    delivery: '3–5 Days Delivery',
    summary: 'Complete digital campus for schools, colleges, and academies to showcase admissions, notices, and parent updates.',
    features: [
      'Admissions page, fee structure & inquiry form',
      'Notice board, events & photo gallery',
      'Programs, faculty profiles & class details',
      'Mobile-friendly layout for parents & students',
      'WhatsApp admission helpdesk integration',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! I want to order the School Website package (Rs. 25,000). Please share demo details.',
  },
  {
    id: 'online-store',
    name: 'Online Store',
    price: 'Rs. 40,000',
    numericPrice: 40000,
    delivery: '4–5 Days Delivery',
    summary: 'Ready-to-sell e-commerce store with product catalog, shopping cart, categories, and direct checkout or WhatsApp ordering.',
    features: [
      'Product catalog with categories & search',
      'Shopping cart & Cash on Delivery / WhatsApp order',
      'Discount tags, featured items & mobile checkout',
      'Easy guide to add or update products',
      '30 days priority technical support',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! I want to order the Online Store package (Rs. 40,000). Please share more details.',
  },
];

export type PortfolioCategory = 'All' | 'Basic' | 'Business' | 'Premium' | 'School' | 'Online Store';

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
    id: 'noor-threads-store',
    title: 'Noor Threads Apparel',
    client: 'Noor Clothing House, Lahore',
    category: 'Online Store',
    packageRef: 'Online Store · Rs. 40,000',
    deliveryDays: '5 Days',
    summary: 'Mobile-first clothing store with seasonal collections, quick size selection, shopping bag, and one-tap Cash on Delivery & WhatsApp order confirmation.',
    highlights: [
      'Filterable Men, Women & Unstitched catalog',
      'Fast mobile checkout with COD & WhatsApp receipt',
      'High-speed product image gallery',
    ],
    outcome: '3.2x more daily WhatsApp orders within the first month of launch.',
    variant: 'ecommerce',
  },
  {
    id: 'al-falah-academy',
    title: 'Al-Falah Public School',
    client: 'Al-Falah Education System, Rawalpindi',
    category: 'School',
    packageRef: 'School Website · Rs. 25,000',
    deliveryDays: '4 Days',
    summary: 'Clean, parent-friendly school website featuring online admission inquiries, academic calendar, notice announcements, campus photo gallery, and faculty profiles.',
    highlights: [
      'Structured online admissions & fee inquiry flow',
      'Notice board & upcoming exam announcements',
      'Campus life & student achievement showcase',
    ],
    outcome: 'Over 180 parent admission inquiries submitted online during spring intake.',
    variant: 'school',
  },
  {
    id: 'apex-builders-pk',
    title: 'Crescent Builders & Developers',
    client: 'Crescent Group, Islamabad',
    category: 'Business',
    packageRef: 'Business Website · Rs. 15,000',
    deliveryDays: '3 Days',
    summary: 'Corporate construction and commercial renovation website built to present completed projects, service capabilities, and direct quotation requests.',
    highlights: [
      'Project showcase with area & completion specs',
      'Service breakdown for residential & commercial work',
      'Instant WhatsApp consultation button on every page',
    ],
    outcome: 'Secured 14 qualified project site-visit bookings in 6 weeks.',
    variant: 'business',
  },
  {
    id: 'aura-dental-studio',
    title: 'Pearl Dental & Aesthetics',
    client: 'Dr. Usman Tariq, Karachi',
    category: 'Premium',
    packageRef: 'Premium Website · Rs. 25,000',
    deliveryDays: '4 Days',
    summary: 'Refined medical clinic website presenting treatment guides, doctor credentials, before-and-after reassurance, and instant appointment booking.',
    highlights: [
      'Clear treatment pages with transparent pricing ranges',
      'Doctor bio section and patient comfort standards',
      'One-click WhatsApp appointment scheduling',
    ],
    outcome: 'Cut front-desk booking calls by 45% through direct WhatsApp scheduling.',
    variant: 'clinic',
  },
  {
    id: 'chai-hearth-cafe',
    title: 'Oven & Hearth Bakery',
    client: 'Local Artisan Cafe, Multan',
    category: 'Basic',
    packageRef: 'Basic Website · Rs. 8,000',
    deliveryDays: '2 Days',
    summary: 'Crisp single-scroll menu and location website allowing customers to view bestselling pastries, store timings, map directions, and order catering via WhatsApp.',
    highlights: [
      'Easy-to-read mobile menu with item pricing',
      'Store hours, address & instant map link',
      'Direct catering & cake order button on WhatsApp',
    ],
    outcome: 'Doubled custom birthday cake inquiries directly from Instagram bio traffic.',
    variant: 'cafe',
  },
  {
    id: 'horizon-estates',
    title: 'Indus Prime Real Estate',
    client: 'Indus Property Advisors, Faisalabad',
    category: 'Premium',
    packageRef: 'Premium Website · Rs. 25,000',
    deliveryDays: '5 Days',
    summary: 'Listing-focused real estate portal with clean residential and plot filters, clear payment schedules, and direct advisor chat links.',
    highlights: [
      'Categorized residential, commercial & plot listings',
      'Interactive inquiry drawer linked to WhatsApp',
      'Fast mobile experience for on-the-go buyers',
    ],
    outcome: 'Generated 95+ verified buyer leads in the first 45 days online.',
    variant: 'realestate',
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
      'We build a clean, mobile-friendly website tailored to your brand and share a live preview within 1–7 days.',
  },
  {
    step: '03',
    title: 'Review, Launch & Support',
    description:
      'After your approval and quick revisions, we launch your website with active WhatsApp buttons and ongoing support.',
  },
];

export const STUDIO_STATS = [
  { value: '1–7 Days', label: 'Fast Project Delivery' },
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
