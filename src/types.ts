export interface ModuleItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'Design' | 'SEO' | 'Freelancing' | 'Fundamentals';
  lessonsCount: number;
  durationHours: string;
  topics: string[];
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Curriculum' | 'Freelancing' | 'Access';
}

export interface BonusItem {
  id: string;
  number: string;
  title: string;
  value: string;
  description: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  services: string[];
  image: string;
  highlights: string[];
  clientType: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
  badge: string;
}

export interface StatItem {
  value: string;
  label: string;
  subtext: string;
}

export interface ProblemCard {
  title: string;
  problem: string;
  solution: string;
  iconName: string;
}

export interface LeadFormData {
  fullName: string;
  email: string;
  phone: string;
  experienceLevel: string;
  message: string;
}
