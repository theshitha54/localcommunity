import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Star, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  MessageSquare, 
  Share2, 
  Heart,
  ArrowLeft,
  Clock,
  User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { storage } from '../lib/storage';
import { Service, Review, Booking } from '../types';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { formatDate, formatCurrency } from '../lib/utils';

export const ServiceDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const [service, setService] = useState<Service | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    if (id) {
      const s = storage.getServices().find(item => item.id === id);
      if (s) {
        setService(s);
        setReviews(storage.getReviews(id));
        setIsFavorite(storage.getFavorites().includes(id));
        storage.addRecentlyViewed(id);
      } else {
        navigate('/services');
      }
    }
  }, [id, navigate]);

  const handleBook = async () => {
    if (!user) {
      toast.error('Please login to book a service');
      navigate('/auth?mode=login');
      return;
    }

    if (user.role === 'provider') {
      toast.error('Service providers cannot book services');
      return;
    }

    setIsBooking(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newBooking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        serviceId: service!.id,
        serviceTitle: service!.title,
        customerId: user.id,
        customerName: user.name,
        providerId: service!.providerId,
        providerName: service!.providerName,
        status: 'pending',
        date: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      storage.saveBooking(newBooking);
      
      // Add notification for provider
      storage.addNotification({
        id: Math.random().toString(36).substr(2, 9),
        userId: service!.providerId,
        title: 'New Booking Request',
        message: `${user.name} has requested your service: ${service!.title}`,
        read: false,
        type: 'booking',
        createdAt: new Date().toISOString(),
      });

      toast.success('Booking request sent successfully!');
      navigate('/dashboard');
    } finally {
      setIsBooking(false);
    }
  };

  const toggleFavorite = () => {
    if (service) {
      storage.toggleFavorite(service.id);
      setIsFavorite(!isFavorite);
    }
  };

  if (!service) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-zinc-500 hover:text-orange-500 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-bold uppercase tracking-wider text-xs">{t('all')} Services</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Image & Details */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative aspect-video rounded-[40px] overflow-hidden shadow-2xl"
          >
            <img 
              src={service.image} 
              className="w-full h-full object-cover" 
              alt={service.title}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-6 right-6 flex space-x-3">
              <button 
                onClick={toggleFavorite}
                className={cn(
                  "p-3 rounded-2xl backdrop-blur-md transition-all",
                  isFavorite ? "bg-red-500 text-white" : "bg-white/80 text-zinc-900 hover:text-red-500"
                )}
              >
                <Heart className={cn("w-6 h-6", isFavorite && "fill-current")} />
              </button>
              <button className="p-3 bg-white/80 backdrop-blur-md rounded-2xl text-zinc-900 hover:text-orange-500 transition-all">
                <Share2 className="w-6 h-6" />
              </button>
            </div>
          </motion.div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-full text-xs font-bold uppercase tracking-wider">
                {t(service.category as any)}
              </span>
              <div className="flex items-center space-x-1 text-zinc-900 dark:text-white font-bold">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span>{service.rating} ({service.reviewCount} {t('reviews')})</span>
              </div>
              <div className="flex items-center text-zinc-500 dark:text-zinc-400">
                <MapPin className="w-5 h-5 mr-1" />
                <span>{service.location}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white leading-tight">
              {service.title}
            </h1>

            <div className="flex items-center space-x-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
              <div className="w-12 h-12 bg-zinc-200 dark:bg-zinc-800 rounded-2xl flex items-center justify-center">
                <User className="w-6 h-6 text-zinc-500" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Service Provider</p>
                <p className="font-bold text-zinc-900 dark:text-white">{service.providerName}</p>
              </div>
              <div className="ml-auto">
                <ShieldCheck className="w-6 h-6 text-green-500" />
              </div>
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">About this service</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                {service.description}
              </p>
            </div>

            {/* Reviews Section */}
            <div className="pt-10 border-t border-zinc-200 dark:border-zinc-800">
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-8">{t('reviews')}</h3>
              <div className="space-y-6">
                {reviews.length === 0 ? (
                  <p className="text-zinc-500 italic">No reviews yet. Be the first to review!</p>
                ) : (
                  reviews.map(review => (
                    <div key={review.id} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-zinc-400" />
                          </div>
                          <div>
                            <p className="font-bold text-zinc-900 dark:text-white">{review.customerName}</p>
                            <p className="text-xs text-zinc-500">{formatDate(review.createdAt)}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 text-yellow-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={cn("w-4 h-4", i < review.rating ? "fill-current" : "text-zinc-200 dark:text-zinc-700")} />
                          ))}
                        </div>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Booking Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white dark:bg-zinc-900 p-8 rounded-[40px] border border-zinc-200 dark:border-zinc-800 shadow-2xl">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-xs text-zinc-500 uppercase font-bold tracking-wider">{t('price')}</span>
                <div className="text-4xl font-black text-orange-500">{formatCurrency(service.price)}</div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Duration</span>
                <div className="text-lg font-bold text-zinc-900 dark:text-white flex items-center justify-end">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>~2 hrs</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                <span>Verified Professional</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                <Calendar className="w-5 h-5 text-blue-500" />
                <span>Flexible Scheduling</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400">
                <MessageSquare className="w-5 h-5 text-purple-500" />
                <span>Direct Communication</span>
              </div>
            </div>

            <button 
              onClick={handleBook}
              disabled={isBooking}
              className="w-full py-5 bg-orange-500 text-white font-black rounded-3xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isBooking ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{t('bookNow')}</span>
                </>
              )}
            </button>

            <p className="mt-6 text-center text-xs text-zinc-500">
              You won't be charged yet. The provider will review your request.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
