export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  dentistId: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface Dentist {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialties: string[];
  rating: number;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  duration: string;
  estimatedCost: string;
  iconName: string;
  slug: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
}
