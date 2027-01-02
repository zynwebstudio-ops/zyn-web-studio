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
  {
    id: 'custom-system-portal',
    name: 'CUSTOM SYSTEM / PORTAL PLAN',
    price: 'Starting From Rs. 75,000',
    numericPrice: 75000,
    delivery: 'Project Based',
    summary:
      'Custom web applications, portals, and full management systems built to fit your exact workflow.',
    features: [
      'School / College / Academy Management System',
      'Hospital / Clinic Appointment + Patient Record System',
      'Shop / Boutique / Store Management System',
      'Restaurant / Food Order + Booking System',
      'Gym / Salon Booking + Member System',
      'Real Estate / Property Listing System',
      'Job Portal / CV + Hiring System',
      'Membership / Party / Organization Portal System',
      'Admin Panel (Approve / Reject / Data Control)',
      'User Login + Registration System',
      'Payment / WhatsApp Order + Notification System',
      'All Data Save in CSV / Excel + Report System',
    ],
    whatsappMessage:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe CUSTOM SYSTEM / PORTAL PLAN (Starting From Rs. 75,000) ke baray me details aur quote chahiye.',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Basic'
  | 'Standard'
  | 'Premium'
  | 'Premium Plus'
  | 'Online Store';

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
  liveUrl?: string;
  projectValue?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'pakistan-naujawan-party',
    title: 'Pakistan Naujawan Party',
    client: 'Official Organization Website',
    category: 'Premium',
    packageRef: 'CUSTOM PORTAL SYSTEM',
    deliveryDays: '12-15 Days',
    summary:
      'Custom bilingual (English & Urdu) website featuring a complete Admin Panel, phone & CNIC verification system, member login/register portal, and responsive mobile-friendly design.',
    highlights: [
      'Complete Admin Panel for member & content management',
      'Phone & CNIC Verification System',
      'Member Login & Registration Portal',
      'English / Urdu bilingual language toggle',
      'Manifesto, leadership & stats overview',
    ],
    outcome: '',
    variant: 'business',
    imageUrl: '/assets/aistudio/pnp_portfolio_opt.webp',
    liveUrl: 'https://pakistannaujawanparty.pk',
    projectValue: 'Rs. 175,000',
  },
  {
    id: 'butterfly-asma-art',
    title: 'Butterfly Asma Art',
    client: 'Art & Sketch Portfolio Website',
    category: 'Premium Plus',
    packageRef: 'CUSTOM ANIMATED WEBSITE',
    deliveryDays: '7-10 Days',
    summary:
      'Art & custom sketch website built with smooth full animations, a built-in Admin Panel to manage sketches, an integrated Invoice System, and a direct WhatsApp order system for custom portraits.',
    highlights: [
      'Built-in Admin Panel for gallery & order management',
      'Integrated Invoice Generation System for client billing',
      'Full smooth animations across sections',
      'WhatsApp Order System for custom sketches',
      'Interactive charcoal & pencil art gallery',
    ],
    outcome: '',
    variant: 'business',
    imageUrl: '/assets/aistudio/butterfly_asma_art_opt.webp',
    liveUrl: 'https://butterflyasmaart.vercel.app',
    projectValue: 'Rs. 85,000',
  },
  {
    id: 'hina-boutique',
    title: 'Hina Boutique',
    client: 'Luxury Clothing Online Store',
    category: 'Online Store',
    packageRef: 'CUSTOM E-COMMERCE STORE',
    deliveryDays: '15 Days',
    summary:
      'Luxury boutique e-commerce website featuring an interactive Suits Hanging Rail system ("The Draped Rail"), full Admin Panel, flip cards for fabric details, and direct WhatsApp ordering.',
    highlights: [
      'Full Admin Panel for suits & inventory management',
      'Interactive Suits Hanging Rail System ("The Draped Rail")',
      'WhatsApp Order System + Add to Bag cart',
      'Flip cards for fabric, embroidery & stitched pricing',
    ],
    outcome: '',
    variant: 'ecommerce',
    imageUrl: '/assets/aistudio/hina_boutique_opt.webp',
    liveUrl: 'https://boutique-demo-website-pk.vercel.app',
    projectValue: 'Rs. 95,000',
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
