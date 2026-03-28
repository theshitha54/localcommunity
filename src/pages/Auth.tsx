import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { User, Mail, Lock, UserPlus, LogIn, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export const Auth: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login, register, isLoading } = useAuth();
  const { t } = useLanguage();
  
  const mode = searchParams.get('mode') || 'login';
  const initialRole = searchParams.get('role') || 'customer';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: initialRole as 'customer' | 'provider',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (mode === 'register') {
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match');
          return;
        }
        await register(formData.name, formData.email, formData.password, formData.role);
        toast.success(t('success'));
      } else {
        await login(formData.email, formData.password);
        toast.success(t('welcomeBack'));
      }
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || t('error'));
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-md w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-zinc-900 rounded-[32px] p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">
              {mode === 'login' ? t('login') : t('register')}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">
              {mode === 'login' ? t('welcomeBack') : t('joinCommunity')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="wait">
              {mode === 'register' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <input 
                      type="text" 
                      placeholder={t('name')}
                      required
                      className="w-full pl-12 pr-4 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none focus:ring-2 ring-orange-500/50 text-zinc-900 dark:text-white"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'customer' })}
                      className={cn(
                        "p-4 rounded-2xl border-2 transition-all text-center",
                        formData.role === 'customer' 
                          ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 text-orange-600" 
                          : "border-zinc-100 dark:border-zinc-800 text-zinc-500"
                      )}
                    >
                      <User className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-xs font-bold uppercase">{t('customer')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'provider' })}
                      className={cn(
                        "p-4 rounded-2xl border-2 transition-all text-center",
                        formData.role === 'provider' 
                          ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 text-orange-600" 
                          : "border-zinc-100 dark:border-zinc-800 text-zinc-500"
                      )}
                    >
                      <ShieldCheck className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-xs font-bold uppercase">{t('provider')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'admin' })}
                      className={cn(
                        "p-4 rounded-2xl border-2 transition-all text-center",
                        formData.role === 'admin' 
                          ? "border-red-500 bg-red-50 dark:bg-red-500/10 text-red-600" 
                          : "border-zinc-100 dark:border-zinc-800 text-zinc-500"
                      )}
                    >
                      <ShieldCheck className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-xs font-bold uppercase">Admin</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
              <input 
                type="email" 
                placeholder={t('email')}
                required
                className="w-full pl-12 pr-4 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none focus:ring-2 ring-orange-500/50 text-zinc-900 dark:text-white"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
              <input 
                type="password" 
                placeholder={t('password')}
                required
                className="w-full pl-12 pr-4 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none focus:ring-2 ring-orange-500/50 text-zinc-900 dark:text-white"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            {mode === 'register' && (
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input 
                  type="password" 
                  placeholder={t('confirmPassword')}
                  required
                  className="w-full pl-12 pr-4 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none focus:ring-2 ring-orange-500/50 text-zinc-900 dark:text-white"
                  value={formData.confirmPassword}
                  onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                />
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-4 bg-orange-500 text-white font-black rounded-2xl hover:bg-orange-600 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/20 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === 'login' ? t('login') : t('register')}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => navigate(`/auth?mode=${mode === 'login' ? 'register' : 'login'}`)}
              className="text-sm font-bold text-zinc-500 hover:text-orange-500 transition-colors"
            >
              {mode === 'login' ? t('dontHaveAccount') : t('alreadyHaveAccount')}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
