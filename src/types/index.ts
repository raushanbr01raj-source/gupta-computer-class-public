export interface CourseModule {
  title: string;
  topics: string[];
}

export interface Course {
  id: string;
  name: string;
  category: 'basic' | 'excel' | 'accounting' | 'data' | 'programming' | 'design' | 'interview';
  badge?: string;
  iconName: string;
  shortDesc: string;
  fullDescription: string;
  duration: string;
  eligibility: string;
  keyFeatures: string[];
  modules: CourseModule[];
  careerOpportunities: string[];
  popular?: boolean;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'lab' | 'classroom' | 'events' | 'certificates';
  image: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  course: string;
  role: string;
  rating: number;
  avatar: string;
  feedback: string;
  year: string;
}

export interface StatItem {
  number: number;
  suffix: string;
  label: string;
  sublabel: string;
  iconName: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  course: string;
  message: string;
}

export interface EnrollmentFormData {
  name: string;
  phone: string;
  email: string;
  course: string;
  preferredBatch: string;
  education: string;
  message?: string;
}

export interface Certificate {
  id: string; // e.g. "GCC-2026-8942" or UUID
  referenceNo: string; // e.g. "REF/2026/08942"
  studentName: string;
  courseName: string;
  session: string; // e.g. "2024-2025" or "July 2025 - Dec 2025"
  issueDate: string; // e.g. "25 August 2026"
  grade?: string; // e.g. "Grade A+" or "Distinction"
  roles?: string; // e.g. "Lab Assistant / Student Leader"
  status: 'valid' | 'revoked';
  createdAt?: string;
}

