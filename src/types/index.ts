// src/types/index.ts

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: "budget" | "villa" | "traditional" | "contemporary" | "ongoing" | "completed";
  area: number;
  cost: string;
  duration: string;
  status: "completed" | "ongoing";
  image: string;
  gallery: string[];
  description: string;
  materials: string[];
  clientReview?: {
    name: string;
    location: string;
    text: string;
    rating: number;
  };
  year: number;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  benefits: string[];
  startingPrice?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  project: string;
  text: string;
  rating: number;
  avatar: string;
  year: number;
}

export interface FloorPlan {
  id: string;
  title: string;
  type: "2bhk" | "3bhk" | "duplex" | "budget" | "villa" | "traditional";
  area: string;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  image: string;
  startingPrice: string;
  features: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readTime: number;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  experience: string;
  qualifications: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export interface ConsultationFormData {
  name: string;
  phone: string;
  email: string;
  location: string;
  plotSize: string;
  budget: string;
  homeType: string;
  requirements?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
