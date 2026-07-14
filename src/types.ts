export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  role: string;
  bio: string;
  experienceYears: number;
  photo: string;
  certifications: string[];
  socials: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
    facebook?: string;
  };
}

export interface Service {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  image: string;
  description: string;
  benefits: string[];
  duration?: string;
}

export interface ClassScheduleItem {
  id: string;
  className: string;
  trainerName: string;
  time: string; // e.g. "07:00 AM - 08:00 AM"
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  type: 'Strength' | 'Cardio' | 'Mind & Body' | 'CrossFit' | 'Group Fitness';
  room: string;
  durationMinutes: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number; // Monthly equivalent
  actualPrice: number; // Total price to display based on billing
  period: string; // e.g. "month", "quarter", "year"
  billingCycle: 'monthly' | 'quarterly' | 'annually' | 'vip';
  features: string[];
  popular: boolean;
  isVip: boolean;
  discountText?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  photo: string;
  beforeImage?: string;
  afterImage?: string;
  hasSuccessStory: boolean;
  successMetric?: string; // e.g. "Lost 45 lbs", "12% Body Fat Reduction"
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: 'Fitness' | 'Nutrition' | 'Lifestyle' | 'Workout Guides';
  image: string;
  likes: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Membership' | 'Facilities' | 'Training' | 'Policies';
}
