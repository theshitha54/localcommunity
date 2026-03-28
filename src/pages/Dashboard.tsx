import React, { useState, useEffect } from 'react';
import { 
  User, 
  Settings, 
  Plus, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  XCircle,
  MoreVertical,
  Edit,
  Trash2,
  Star
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { storage } from '../lib/storage';
import { Service, Booking } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { formatDate, formatCurrency } from '../lib/utils';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'bookings' | 'settings'>('overview');

  useEffect(() => {
    if (user) {
      if (user.role === 'provider') {
        setServices(storage.getServices().filter(s => s.providerId === user.id));
        setBookings(storage.getBookings().filter(b => b.providerId === user.id));
      } else {
        setBookings(storage.getBookings().filter(b => b.customerId === user.id));
      }
    }
  }, [user]);

  const handleUpdateBookingStatus = (bookingId: string, status: Booking['status']) => {
    const booking = storage.getBookings().find(b => b.id === bookingId);
    if (booking) {
      booking.status = status;
      storage.saveBooking(booking);
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
      toast.success(`${t('status')}: ${t(status as any)}`);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={cn(
              "w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-bold transition-all",
              activeTab === 'overview' ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            )}
          >
            <User className="w-5 h-5" />
            <span>Overview</span>
          </button>
          
          {user.role === 'provider' && (
            <button 
              onClick={() => setActiveTab('services')}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-bold transition-all",
                activeTab === 'services' ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              )}
            >
              <Plus className="w-5 h-5" />
              <span>{t('myServices')}</span>
            </button>
          )}

          <button 
            onClick={() => setActiveTab('bookings')}
            className={cn(
              "w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-bold transition-all",
              activeTab === 'bookings' ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            )}
          >
            <Calendar className="w-5 h-5" />
            <span>{t('bookings')}</span>
          </button>

          <button 
            onClick={() => setActiveTab('settings')}
            className={cn(
              "w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-bold transition-all",
              activeTab === 'settings' ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            )}
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-orange-100 dark:bg-orange-500/10 rounded-3xl flex items-center justify-center">
                      <User className="w-10 h-10 text-orange-500" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-zinc-900 dark:text-white">{user.name}</h2>
                      <p className="text-zinc-500 dark:text-zinc-400">{user.email}</p>
                      <span className="inline-block mt-2 px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                        {t(user.role as any)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                    <div className="text-zinc-500 text-sm font-bold uppercase tracking-wider mb-2">{t('bookings')}</div>
                    <div className="text-4xl font-black text-zinc-900 dark:text-white">{bookings.length}</div>
                  </div>
                  {user.role === 'provider' && (
                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                      <div className="text-zinc-500 text-sm font-bold uppercase tracking-wider mb-2">{t('myServices')}</div>
                      <div className="text-4xl font-black text-zinc-900 dark:text-white">{services.length}</div>
                    </div>
                  )}
                  <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                    <div className="text-zinc-500 text-sm font-bold uppercase tracking-wider mb-2">Member Since</div>
                    <div className="text-xl font-black text-zinc-900 dark:text-white">{formatDate(user.createdAt)}</div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'services' && user.role === 'provider' && (
              <motion.div 
                key="services"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-black text-zinc-900 dark:text-white">{t('myServices')}</h2>
                  <button className="flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white font-bold rounded-2xl hover:bg-orange-600 transition-all">
                    <Plus className="w-5 h-5" />
                    <span>{t('addService')}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {services.map(service => (
                    <div key={service.id} className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex gap-4">
                      <img src={service.image} className="w-24 h-24 rounded-2xl object-cover" alt="" referrerPolicy="no-referrer" />
                      <div className="flex-1">
                        <h3 className="font-bold text-zinc-900 dark:text-white">{service.title}</h3>
                        <p className="text-sm text-zinc-500 line-clamp-1">{service.description}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-orange-500 font-black">{formatCurrency(service.price)}</span>
                          <div className="flex items-center space-x-2">
                            <button className="p-2 text-zinc-400 hover:text-orange-500 transition-colors"><Edit className="w-4 h-4" /></button>
                            <button className="p-2 text-zinc-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'bookings' && (
              <motion.div 
                key="bookings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white">{t('bookings')}</h2>
                
                <div className="space-y-4">
                  {bookings.length === 0 ? (
                    <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-[32px] border border-zinc-200 dark:border-zinc-800">
                      <Calendar className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
                      <p className="text-zinc-500">No bookings yet.</p>
                    </div>
                  ) : (
                    bookings.map(booking => (
                      <div key={booking.id} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                              booking.status === 'pending' && "bg-yellow-100 text-yellow-700",
                              booking.status === 'accepted' && "bg-blue-100 text-blue-700",
                              booking.status === 'completed' && "bg-green-100 text-green-700",
                              booking.status === 'rejected' && "bg-red-100 text-red-700",
                              booking.status === 'cancelled' && "bg-zinc-100 text-zinc-700",
                            )}>
                              {t(booking.status as any)}
                            </span>
                            <span className="text-xs text-zinc-400">{formatDate(booking.createdAt)}</span>
                          </div>
                          <h3 className="font-bold text-zinc-900 dark:text-white">{booking.serviceTitle}</h3>
                          <p className="text-sm text-zinc-500">
                            {user.role === 'provider' ? `Customer: ${booking.customerName}` : `Provider: ${booking.providerName}`}
                          </p>
                        </div>

                        <div className="flex items-center space-x-2">
                          {user.role === 'provider' && booking.status === 'pending' && (
                            <>
                              <button 
                                onClick={() => handleUpdateBookingStatus(booking.id, 'accepted')}
                                className="px-4 py-2 bg-blue-500 text-white text-sm font-bold rounded-xl hover:bg-blue-600 transition-all"
                              >
                                {t('accept')}
                              </button>
                              <button 
                                onClick={() => handleUpdateBookingStatus(booking.id, 'rejected')}
                                className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-sm font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all"
                              >
                                {t('reject')}
                              </button>
                            </>
                          )}
                          {booking.status === 'accepted' && (
                            <button 
                              onClick={() => handleUpdateBookingStatus(booking.id, 'completed')}
                              className="px-4 py-2 bg-green-500 text-white text-sm font-bold rounded-xl hover:bg-green-600 transition-all"
                            >
                              {t('complete')}
                            </button>
                          )}
                          {booking.status === 'pending' && user.role === 'customer' && (
                            <button 
                              onClick={() => handleUpdateBookingStatus(booking.id, 'cancelled')}
                              className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-sm font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all"
                            >
                              {t('cancel')}
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
