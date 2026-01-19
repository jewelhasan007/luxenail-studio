
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  avatar?: string;
}

export interface Appointment {
  id: string;
  userId: string;
  userName: string;
  service: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Bridal' | 'Acrylic' | 'Gel' | 'Minimal' | 'Custom';
  imageUrl: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  imageUrl?: string;
  status: 'pending' | 'approved';
}
