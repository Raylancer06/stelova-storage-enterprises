export type ProductCategory =
  | "Warehouse & Pallet Racks"
  | "Shelving & Slotted Angle Racks"
  | "Mezzanine Floors"
  | "Specialized Storage"
  | "Office Storage"
  | "Cable Trays";

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  images: string[];
  features: string[];
  applications: string[];
  specifications: TechnicalSpec[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  featured?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  sector: string;
  location: string;
  systemInstalled: string;
  summary: string;
  highlights: string[];
  image: string;
}

export interface TestimonialItem {
  id: string;
  sector: string;
  role: string;
  quote: string;
}

export interface SiteContent {
  companyName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutHeadline: string;
  aboutDescription: string;
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  whatsappNumber: string;
  address: string;
  workingHours: string;
  faqs: FAQItem[];
  projects: ProjectCaseStudy[];
  testimonials: TestimonialItem[];
}

export interface EnquirySubmission {
  id: string;
  type: "product" | "contact" | "quote";
  name: string;
  company?: string;
  email: string;
  phone: string;
  productName?: string;
  quantity?: string;
  message: string;
  attachmentPath?: string;
  createdAt: string;
}
