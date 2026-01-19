
import { GalleryItem, BlogPost, Review } from './types';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    title: 'Rose Quartz Dreams',
    category: 'Bridal',
    imageUrl: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800',
    description: 'Soft pink marble texture with gold leaf accents for a sophisticated bridal look.'
  },
  {
    id: '2',
    title: 'Midnight Velvet',
    category: 'Acrylic',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df49ff668781?auto=format&fit=crop&q=80&w=800',
    description: 'Deep matte navy acrylics with holographic shimmer.'
  },
  {
    id: '3',
    title: 'Pure Minimalist',
    category: 'Minimal',
    imageUrl: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&q=80&w=800',
    description: 'Clean white tips with a singular geometric black line.'
  },
  {
    id: '4',
    title: 'Summer Citron',
    category: 'Gel',
    imageUrl: 'https://images.unsplash.com/photo-1628151016061-0736f1c4df2f?auto=format&fit=crop&q=80&w=800',
    description: 'High-gloss gel polish in vibrant lemon yellow.'
  },
  {
    id: '5',
    title: 'Celestial Charms',
    category: 'Custom',
    imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800',
    description: 'Custom 3D charms including stars and moons on a lavender base.'
  },
  {
    id: '6',
    title: 'Bohemian Pearl',
    category: 'Bridal',
    imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
    description: 'Pearly iridescent finish with delicate floral embossing.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '5 Tips for Longer Lasting Gel Manicures',
    date: 'Oct 15, 2023',
    author: 'Elena Rossi',
    excerpt: 'Learn the secrets to keeping your gel polish perfect for up to 3 weeks...',
    imageUrl: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=800',
    content: 'Long-lasting gel nails start with proper preparation. Always ensure your cuticles are pushed back...'
  },
  {
    id: '2',
    title: 'The Rise of Chrome Nails in 2024',
    date: 'Nov 2, 2023',
    author: 'Elena Rossi',
    excerpt: 'Why metallic and chrome finishes are dominating the fashion runways this season...',
    imageUrl: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&q=80&w=800',
    content: 'Chrome powder has revolutionized the nail industry. From glazed donut nails to mirrored metal...'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Sophia L.',
    rating: 5,
    comment: 'Absolute perfection! Elena is a true artist. My bridal nails were the talk of the wedding.',
    date: 'Oct 20, 2023',
    status: 'approved'
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: 'Emma D.',
    rating: 5,
    comment: 'The best acrylic set I have ever had. They lasted for weeks without a single chip!',
    date: 'Nov 5, 2023',
    status: 'approved'
  },
  {
    id: 'r3',
    userId: 'u3',
    userName: 'Isabella M.',
    rating: 4,
    comment: 'Love the minimalist designs here. Very clean studio and friendly atmosphere.',
    date: 'Nov 12, 2023',
    status: 'approved'
  }
];

export const SERVICES = [
  { id: 's1', name: 'Signature Manicure', price: 45, duration: '45 min' },
  { id: 's2', name: 'Luxe Gel Extensions', price: 85, duration: '90 min' },
  { id: 's3', name: 'Bridal Package', price: 120, duration: '120 min' },
  { id: 's4', name: 'Custom Nail Art', price: 20, duration: '+30 min' },
];
