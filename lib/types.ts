export interface PricingRequest {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  business_name: string;
  industry: string | null;
  city: string;
  website: string | null;
  primary_goal: string;
  message: string | null;
  created_at: string;
  status: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  business: string;
  city: string;
  interests: string[];
  message: string | null;
  created_at: string;
  status: string;
}

export const AVAILABLE_SERVICES = [
  'landing-page-design',
  'website-domain-development',
  'seo-keyword-rankings',
  'google-business-profile',
  'creative-ad-marketing',
  'backend-automation',
  'lead-generation-qualification',
  'autonomous-receptionist',
  'one-to-one-support',
] as const;

export const SERVICE_LABELS: Record<typeof AVAILABLE_SERVICES[number], string> = {
  'landing-page-design': 'Tailored Professional Landing Page Design',
  'website-domain-development': 'Website + Domain Development',
  'seo-keyword-rankings': 'SEO Keyword Rankings',
  'google-business-profile': 'Google Business Profile Optimization',
  'creative-ad-marketing': 'Creative Ad Marketing',
  'backend-automation': 'Backend Automation',
  'lead-generation-qualification': 'Lead Generation & Qualification',
  'autonomous-receptionist': 'Autonomous Receptionist (24/7 Call Answering & Bookings)',
  'one-to-one-support': '1:1 Support (Private Message Access)',
};

export interface CEOCallBooking {
  id: string;
  name: string;
  email: string;
  selected_slot: string;
  status: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  industry: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
  count: number;
  error?: string;
}
