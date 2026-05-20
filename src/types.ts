export interface Program {
  id: string;
  title: string;
  type: string;
  description: string;
  duration: string;
  eligibility: string;
  icon: string; // Name of Lucide icon
  image: string; // URL or placeholder representation
  features: string[];
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: "admission" | "academic" | "routine" | "event" | "general";
  content: string;
  isImportant?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "campus" | "academic" | "activity" | "event";
  image: string;
  description: string;
}

export interface StatCounter {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: "Student" | "Alumni" | "Parent";
  program?: string;
  content: string;
  image: string;
  rating: number;
}

export interface AdmissionApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  program: string;
  previousExam: string;
  gpa: string;
  status: "pending" | "approved" | "under_review" | "rejected";
  appliedDate: string;
}
