export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  unit?: string;
  category: string;
  isPopular?: boolean;
  addons?: ServiceAddon[];
}

export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
}

export interface RateCardTemplate {
  id: string;
  businessName: string;
  tagline: string;
  categoryName: string;
  avatar: string;
  currency: string;
  currencySymbol: string;
  services: ServiceItem[];
  defaultSelectedId: string;
}

export interface SelectedServiceState {
  serviceId: string;
  quantity: number;
  selectedAddons: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  role: string;
  business: string;
  avatar: string;
  quote: string;
  metrics: string;
  stars: number;
}
