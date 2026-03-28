import React from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-20 dark:opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white mb-6 leading-tight tracking-tight"
          >
            {t('heroTitle')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 mb-10"
          >
            {t('heroSubtitle')}
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-zinc-900 p-2 rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center gap-2"
          >
            <div className="flex-1 flex items-center px-4 w-full">
              <Search className="w-5 h-5 text-zinc-400 mr-3" />
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')}
                className="w-full py-4 bg-transparent outline-none text-zinc-900 dark:text-white"
              />
            </div>
            <div className="h-10 w-px bg-zinc-200 dark:bg-zinc-800 hidden md:block" />
            <div className="flex-1 flex items-center px-4 w-full">
              <MapPin className="w-5 h-5 text-zinc-400 mr-3" />
              <input 
                type="text" 
                placeholder={t('locationPlaceholder')}
                className="w-full py-4 bg-transparent outline-none text-zinc-900 dark:text-white"
              />
            </div>
            <button className="w-full md:w-auto px-8 py-4 bg-orange-500 text-white font-bold rounded-2xl hover:bg-orange-600 transition-all flex items-center justify-center space-x-2">
              <span>{t('findService')}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Stats / Trust */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60">
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">10k+</div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-bold">Professionals</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">50k+</div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-bold">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">4.9/5</div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-bold">Average Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};
