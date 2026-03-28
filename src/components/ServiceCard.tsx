import React from 'react';
import { Star, MapPin, Heart } from 'lucide-react';
import { Service } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { storage } from '../lib/storage';
import { cn, formatCurrency } from '../lib/utils';

interface ServiceCardProps {
  service: Service;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, isFavorite, onToggleFavorite }) => {
  const { t } = useLanguage();

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link to={`/services/${service.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3">
          <button 
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite?.();
            }}
            className={cn(
              "p-2 rounded-full backdrop-blur-md transition-colors",
              isFavorite ? "bg-red-500 text-white" : "bg-white/80 text-zinc-600 hover:text-red-500"
            )}
          >
            <Heart className={cn("w-4 h-4", isFavorite && "fill-current")} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="px-2 py-1 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-lg text-[10px] font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
            {t(service.category as any)}
          </span>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/services/${service.id}`} className="text-lg font-bold text-zinc-900 dark:text-white hover:text-orange-500 transition-colors line-clamp-1">
            {service.title}
          </Link>
          <div className="flex items-center space-x-1 text-sm font-medium text-zinc-900 dark:text-white">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span>{service.rating}</span>
          </div>
        </div>

        <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{service.location}</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-700">
          <div>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider">{t('price')}</span>
            <div className="text-xl font-black text-orange-500">{formatCurrency(service.price)}</div>
          </div>
          <Link 
            to={`/services/${service.id}`}
            className="px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-bold rounded-xl hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white transition-colors"
          >
            {t('bookNow')}
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
