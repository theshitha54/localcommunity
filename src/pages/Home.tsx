import React, { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { ServiceCard } from '../components/ServiceCard';
import { useLanguage } from '../context/LanguageContext';
import { storage } from '../lib/storage';
import { Service } from '../types';
import { 
  Wrench, 
  Zap, 
  Sparkles, 
  BookOpen, 
  Truck, 
  Leaf,
  ArrowRight,
  Paintbrush,
  Hammer,
  Tv,
  HeartPulse,
  Car,
  Scissors
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  { id: 'plumbing', icon: Wrench, color: 'bg-blue-500' },
  { id: 'electrical', icon: Zap, color: 'bg-yellow-500' },
  { id: 'cleaning', icon: Sparkles, color: 'bg-purple-500' },
  { id: 'tutoring', icon: BookOpen, color: 'bg-green-500' },
  { id: 'delivery', icon: Truck, color: 'bg-orange-500' },
  { id: 'gardening', icon: Leaf, color: 'bg-emerald-500' },
  { id: 'painting', icon: Paintbrush, color: 'bg-red-500' },
  { id: 'carpentry', icon: Hammer, color: 'bg-amber-700' },
  { id: 'applianceRepair', icon: Tv, color: 'bg-indigo-500' },
  { id: 'healthcare', icon: HeartPulse, color: 'bg-rose-500' },
  { id: 'automotive', icon: Car, color: 'bg-slate-600' },
  { id: 'tailoring', icon: Scissors, color: 'bg-pink-500' },
];

export const Home: React.FC = () => {
  const { t } = useLanguage();
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);
  const [favorites, setFavorites] = useState<string[]>(storage.getFavorites());

  useEffect(() => {
    setFeaturedServices(storage.getServices().slice(0, 6));
  }, []);

  const toggleFavorite = (id: string) => {
    storage.toggleFavorite(id);
    setFavorites(storage.getFavorites());
  };

  return (
    <div className="pb-20">
      <Hero />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">{t('categories')}</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Browse services by category to find exactly what you need.</p>
          </div>
          <Link to="/services" className="text-orange-500 font-bold flex items-center hover:underline">
            <span>{t('all')}</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link 
                to={`/services?category=${cat.id}`}
                className="group flex flex-col items-center p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 hover:border-orange-500 dark:hover:border-orange-500 transition-all hover:shadow-xl"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform", cat.color)}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <span className="font-bold text-zinc-900 dark:text-white">{t(cat.id as any)}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-zinc-50 dark:bg-zinc-950/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">{t('featuredServices')}</h2>
              <p className="text-zinc-500 dark:text-zinc-400">Hand-picked professionals with excellent track records.</p>
            </div>
            <Link to="/services" className="text-orange-500 font-bold flex items-center hover:underline">
              <span>View All</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                isFavorite={favorites.includes(service.id)}
                onToggleFavorite={() => toggleFavorite(service.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Become a Provider CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative bg-orange-500 rounded-[40px] p-12 md:p-20 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
             <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px]" />
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Ready to grow your local business?
            </h2>
            <p className="text-orange-100 text-xl mb-10">
              Join thousands of professionals who are finding more clients and growing their reputation on CommuniServe.
            </p>
            <Link 
              to="/auth?mode=register&role=provider"
              className="inline-flex items-center px-8 py-4 bg-white text-orange-500 font-black rounded-2xl hover:bg-zinc-100 transition-all shadow-xl"
            >
              <span>{t('becomeProvider')}</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper for dynamic class names
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
