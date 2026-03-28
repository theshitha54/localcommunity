import { User, Service, Booking, Review, Message, Notification } from '../types';

const KEYS = {
  USERS: 'cs_users',
  SERVICES: 'cs_services',
  BOOKINGS: 'cs_bookings',
  REVIEWS: 'cs_reviews',
  MESSAGES: 'cs_messages',
  NOTIFICATIONS: 'cs_notifications',
  FAVORITES: 'cs_favorites',
  RECENTLY_VIEWED: 'cs_recently_viewed',
  CURRENT_USER: 'cs_current_user',
  LANGUAGE: 'cs_language',
  THEME: 'cs_theme',
};

// Initial dummy data
const INITIAL_SERVICES: Service[] = [
  {
    id: '1',
    providerId: 'p1',
    providerName: 'Suresh Kumar',
    title: 'Professional House Cleaning',
    description: 'Deep cleaning for your entire house. We use eco-friendly products and professional equipment.',
    category: 'cleaning',
    price: 1500,
    location: 'Trichy',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.8,
    reviewCount: 12,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    providerId: 'p2',
    providerName: 'Priya Dharshini',
    title: 'Expert Math Tutoring',
    description: 'Personalized math lessons for high school and college students. 5 years of experience.',
    category: 'tutoring',
    price: 500,
    location: 'Karur',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.9,
    reviewCount: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    providerId: 'p3',
    providerName: 'Ramesh Babu',
    title: 'Emergency Plumbing Services',
    description: '24/7 plumbing support. Leaks, clogs, and new installations handled with care.',
    category: 'plumbing',
    price: 800,
    location: 'Namakkal',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.5,
    reviewCount: 8,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    providerId: 'p4',
    providerName: 'Karthik Raja',
    title: 'Electrical Wiring & Repairs',
    description: 'Complete electrical solutions for homes and offices. Licensed and certified electrician.',
    category: 'electrical',
    price: 1200,
    location: 'Erode',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.7,
    reviewCount: 15,
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    providerId: 'p5',
    providerName: 'Anitha Selvam',
    title: 'Organic Gardening Service',
    description: 'Transform your balcony or backyard into a beautiful organic garden.',
    category: 'gardening',
    price: 2000,
    location: 'Velur',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.6,
    reviewCount: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    providerId: 'p6',
    providerName: 'Vijay Kumar',
    title: 'Fast Courier & Delivery',
    description: 'Reliable local delivery service for documents, small parcels, and groceries.',
    category: 'delivery',
    price: 250,
    location: 'Salem',
    image: 'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.4,
    reviewCount: 30,
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    providerId: 'p7',
    providerName: 'Mani Maran',
    title: 'AC Repair & Maintenance',
    description: 'Expert AC servicing, gas filling, and installation at your doorstep.',
    category: 'electrical',
    price: 1800,
    location: 'Madurai',
    image: 'https://images.unsplash.com/photo-1599939571322-792a326991f2?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.8,
    reviewCount: 18,
    createdAt: new Date().toISOString(),
  },
  {
    id: '8',
    providerId: 'p8',
    providerName: 'Deepa Lakshmi',
    title: 'Yoga & Wellness Coaching',
    description: 'Personalized yoga sessions for physical health and mental peace.',
    category: 'tutoring',
    price: 1000,
    location: 'Coimbatore',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.9,
    reviewCount: 22,
    createdAt: new Date().toISOString(),
  },
  {
    id: '9',
    providerId: 'p9',
    providerName: 'Arun Prasath',
    title: 'Laptop & Mobile Repair',
    description: 'Quick and reliable repair for all brands of laptops and mobile phones.',
    category: 'electrical',
    price: 600,
    location: 'Chennai',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.7,
    reviewCount: 45,
    createdAt: new Date().toISOString(),
  },
  {
    id: '10',
    providerId: 'p10',
    providerName: 'Revathi S.',
    title: 'Traditional Cooking Classes',
    description: 'Learn to cook authentic South Indian dishes in your own kitchen.',
    category: 'tutoring',
    price: 1200,
    location: 'Thanjavur',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.9,
    reviewCount: 15,
    createdAt: new Date().toISOString(),
  },
  {
    id: '11',
    providerId: 'p11',
    providerName: 'Bala Murugan',
    title: 'Pest Control Services',
    description: 'Safe and effective pest control for cockroaches, termites, and more.',
    category: 'cleaning',
    price: 2500,
    location: 'Vellore',
    image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.6,
    reviewCount: 12,
    createdAt: new Date().toISOString(),
  },
  {
    id: '12',
    providerId: 'p12',
    providerName: 'Senthil Nathan',
    title: 'Carpentry & Furniture Work',
    description: 'Custom furniture making and repair services by expert carpenters.',
    category: 'carpentry',
    price: 1500,
    location: 'Tirunelveli',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.8,
    reviewCount: 20,
    createdAt: new Date().toISOString(),
  },
  {
    id: '13',
    providerId: 'p13',
    providerName: 'Meena Kumari',
    title: 'Home Nursing & Care',
    description: 'Professional nursing care for elderly and patients at home.',
    category: 'healthcare',
    price: 3000,
    location: 'Dindigul',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.9,
    reviewCount: 35,
    createdAt: new Date().toISOString(),
  },
  {
    id: '14',
    providerId: 'p14',
    providerName: 'Rajesh Khanna',
    title: 'Car Wash & Detailing',
    description: 'Complete car cleaning and detailing service at your location.',
    category: 'cleaning',
    price: 700,
    location: 'Tiruppur',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.5,
    reviewCount: 28,
    createdAt: new Date().toISOString(),
  },
  {
    id: '15',
    providerId: 'p15',
    providerName: 'Lakshmi Narayanan',
    title: 'Painting & Wall Decor',
    description: 'Professional interior and exterior painting services.',
    category: 'painting',
    price: 5000,
    location: 'Karur',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.7,
    reviewCount: 14,
    createdAt: new Date().toISOString(),
  },
  {
    id: '16',
    providerId: 'p16',
    providerName: 'Manickam G.',
    title: 'Professional Painting',
    description: 'Interior and exterior painting with premium quality paints.',
    category: 'painting',
    price: 8000,
    location: 'Namakkal',
    image: 'https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.8,
    reviewCount: 9,
    createdAt: new Date().toISOString(),
  },
  {
    id: '17',
    providerId: 'p17',
    providerName: 'Selvam R.',
    title: 'Custom Carpentry',
    description: 'Wardrobes, kitchen cabinets, and wooden furniture repairs.',
    category: 'carpentry',
    price: 2500,
    location: 'Trichy',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.6,
    reviewCount: 11,
    createdAt: new Date().toISOString(),
  },
  {
    id: '18',
    providerId: 'p18',
    providerName: 'Anand Kumar',
    title: 'Washing Machine Repair',
    description: 'Expert repair for all types of washing machines and refrigerators.',
    category: 'applianceRepair',
    price: 600,
    location: 'Erode',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.5,
    reviewCount: 20,
    createdAt: new Date().toISOString(),
  },
  {
    id: '19',
    providerId: 'p19',
    providerName: 'Saraswathi M.',
    title: 'Home Tutoring - All Subjects',
    description: 'Quality education for primary and secondary school students.',
    category: 'tutoring',
    price: 400,
    location: 'Velur',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.9,
    reviewCount: 18,
    createdAt: new Date().toISOString(),
  },
  {
    id: '20',
    providerId: 'p20',
    providerName: 'Dinesh Karthik',
    title: 'Plumbing & Pipe Fitting',
    description: 'Expert plumbing services for new constructions and renovations.',
    category: 'plumbing',
    price: 900,
    location: 'Karur',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.7,
    reviewCount: 13,
    createdAt: new Date().toISOString(),
  },
  {
    id: '21',
    providerId: 'p21',
    providerName: 'Kavitha R.',
    title: 'Full House Deep Cleaning',
    description: 'Professional cleaning for kitchens, bathrooms, and living areas.',
    category: 'cleaning',
    price: 2000,
    location: 'Namakkal',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.6,
    reviewCount: 11,
    createdAt: new Date().toISOString(),
  },
  {
    id: '22',
    providerId: 'p22',
    providerName: 'Ganesh M.',
    title: 'Inverter & Battery Service',
    description: 'Installation and maintenance of home inverters and batteries.',
    category: 'electrical',
    price: 500,
    location: 'Trichy',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.8,
    reviewCount: 16,
    createdAt: new Date().toISOString(),
  },
  {
    id: '23',
    providerId: 'p23',
    providerName: 'Senthil V.',
    title: 'Two Wheeler Mechanic',
    description: 'Doorstep service and repair for all brands of scooters and bikes.',
    category: 'automotive',
    price: 400,
    location: 'Erode',
    image: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.7,
    reviewCount: 24,
    createdAt: new Date().toISOString(),
  },
  {
    id: '24',
    providerId: 'p24',
    providerName: 'Pushpa L.',
    title: 'Tailoring & Alterations',
    description: 'Custom stitching for blouses, chudidars, and dress alterations.',
    category: 'tailoring',
    price: 300,
    location: 'Velur',
    image: 'https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.9,
    reviewCount: 32,
    createdAt: new Date().toISOString(),
  },
  {
    id: '25',
    providerId: 'p25',
    providerName: 'Murugan T.',
    title: 'Water Tank Cleaning',
    description: 'Scientific cleaning and disinfection of overhead and underground tanks.',
    category: 'cleaning',
    price: 800,
    location: 'Karur',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    available: true,
    rating: 4.5,
    reviewCount: 19,
    createdAt: new Date().toISOString(),
  }
];

export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },
  set: <T>(key: string, value: T): void => {
    localStorage.setItem(key, JSON.stringify(value));
  },

  // Users
  getUsers: () => storage.get<User[]>(KEYS.USERS, []),
  saveUser: (user: User) => {
    const users = storage.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index > -1) users[index] = user;
    else users.push(user);
    storage.set(KEYS.USERS, users);
  },
  getCurrentUser: () => storage.get<User | null>(KEYS.CURRENT_USER, null),
  setCurrentUser: (user: User | null) => storage.set(KEYS.CURRENT_USER, user),

  // Services
  getServices: () => storage.get<Service[]>(KEYS.SERVICES, INITIAL_SERVICES),
  saveService: (service: Service) => {
    const services = storage.getServices();
    const index = services.findIndex(s => s.id === service.id);
    if (index > -1) services[index] = service;
    else services.push(service);
    storage.set(KEYS.SERVICES, services);
  },
  deleteService: (id: string) => {
    const services = storage.getServices();
    storage.set(KEYS.SERVICES, services.filter(s => s.id !== id));
  },

  // Bookings
  getBookings: () => storage.get<Booking[]>(KEYS.BOOKINGS, []),
  saveBooking: (booking: Booking) => {
    const bookings = storage.getBookings();
    const index = bookings.findIndex(b => b.id === booking.id);
    if (index > -1) bookings[index] = booking;
    else bookings.push(booking);
    storage.set(KEYS.BOOKINGS, bookings);
  },

  // Reviews
  getReviews: (serviceId?: string) => {
    const reviews = storage.get<Review[]>(KEYS.REVIEWS, []);
    return serviceId ? reviews.filter(r => r.serviceId === serviceId) : reviews;
  },
  saveReview: (review: Review) => {
    const reviews = storage.getReviews();
    reviews.push(review);
    storage.set(KEYS.REVIEWS, reviews);
    
    // Update service rating
    const services = storage.getServices();
    const service = services.find(s => s.id === review.serviceId);
    if (service) {
      const serviceReviews = reviews.filter(r => r.serviceId === review.serviceId);
      const totalRating = serviceReviews.reduce((sum, r) => sum + r.rating, 0);
      service.rating = Number((totalRating / serviceReviews.length).toFixed(1));
      service.reviewCount = serviceReviews.length;
      storage.saveService(service);
    }
  },

  // Notifications
  getNotifications: (userId: string) => {
    return storage.get<Notification[]>(KEYS.NOTIFICATIONS, []).filter(n => n.userId === userId);
  },
  addNotification: (notification: Notification) => {
    const notifications = storage.get<Notification[]>(KEYS.NOTIFICATIONS, []);
    notifications.push(notification);
    storage.set(KEYS.NOTIFICATIONS, notifications);
  },
  markNotificationRead: (id: string) => {
    const notifications = storage.get<Notification[]>(KEYS.NOTIFICATIONS, []);
    const index = notifications.findIndex(n => n.id === id);
    if (index > -1) {
      notifications[index].read = true;
      storage.set(KEYS.NOTIFICATIONS, notifications);
    }
  },

  // Favorites
  getFavorites: () => storage.get<string[]>(KEYS.FAVORITES, []),
  toggleFavorite: (serviceId: string) => {
    const favorites = storage.getFavorites();
    const index = favorites.indexOf(serviceId);
    if (index > -1) favorites.splice(index, 1);
    else favorites.push(serviceId);
    storage.set(KEYS.FAVORITES, favorites);
  },

  // Recently Viewed
  getRecentlyViewed: () => storage.get<string[]>(KEYS.RECENTLY_VIEWED, []),
  addRecentlyViewed: (serviceId: string) => {
    let recent = storage.getRecentlyViewed();
    recent = [serviceId, ...recent.filter(id => id !== serviceId)].slice(0, 10);
    storage.set(KEYS.RECENTLY_VIEWED, recent);
  },

  // Settings
  getLanguage: () => storage.get<string>(KEYS.LANGUAGE, 'en'),
  setLanguage: (lang: string) => storage.set(KEYS.LANGUAGE, lang),
  getTheme: () => storage.get<string>(KEYS.THEME, 'light'),
  setTheme: (theme: string) => storage.set(KEYS.THEME, theme),
};
