import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  X, 
  User, 
  LogOut, 
  Globe, 
  Moon, 
  Sun, 
  Bell, 
  MessageSquare,
  LayoutDashboard,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="text-xl font-bold text-zinc-900 dark:text-white hidden sm:block">
              {t('appName')}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-zinc-600 dark:text-zinc-300 hover:text-orange-500 transition-colors">
              {t('home')}
            </Link>
            <Link to="/services" className="text-zinc-600 dark:text-zinc-300 hover:text-orange-500 transition-colors">
              {t('services')}
            </Link>
            
            <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800" />

            {/* Language Switcher */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
              className="flex items-center space-x-1 text-zinc-600 dark:text-zinc-300 hover:text-orange-500 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium uppercase">{language}</span>
            </button>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 p-1 pl-3 border border-zinc-200 dark:border-zinc-700 rounded-full hover:shadow-md transition-all"
                >
                  <Menu className="w-4 h-4 text-zinc-500" />
                  <div className="w-8 h-8 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-zinc-500" />
                  </div>
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-xl py-2 overflow-hidden"
                    >
                      <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-700">
                        <p className="text-sm font-semibold text-zinc-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-zinc-500 truncate">{user.email}</p>
                      </div>
                      <Link 
                        to="/dashboard" 
                        className="flex items-center space-x-3 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>{t('dashboard')}</span>
                      </Link>
                      <Link 
                        to="/notifications" 
                        className="flex items-center space-x-3 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Bell className="w-4 h-4" />
                        <span>{t('notifications')}</span>
                      </Link>
                      <Link 
                        to="/chat" 
                        className="flex items-center space-x-3 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>{t('chat')}</span>
                      </Link>
                      {user.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          className="flex items-center space-x-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>{t('adminPanel')}</span>
                        </Link>
                      )}
                      <div className="h-px bg-zinc-100 dark:bg-zinc-700 my-1" />
                      <button 
                        onClick={handleLogout}
                        className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t('logout')}</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  to="/auth?mode=login" 
                  className="text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-orange-500"
                >
                  {t('login')}
                </Link>
                <Link 
                  to="/auth?mode=register" 
                  className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-full hover:bg-orange-600 transition-colors"
                >
                  {t('register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 text-zinc-600 dark:text-zinc-300">
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-zinc-600 dark:text-zinc-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/" className="block px-3 py-2 text-base font-medium text-zinc-700 dark:text-zinc-300" onClick={() => setIsMenuOpen(false)}>{t('home')}</Link>
              <Link to="/services" className="block px-3 py-2 text-base font-medium text-zinc-700 dark:text-zinc-300" onClick={() => setIsMenuOpen(false)}>{t('services')}</Link>
              
              <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-2" />
              
              <button 
                onClick={() => { setLanguage(language === 'en' ? 'ta' : 'en'); setIsMenuOpen(false); }}
                className="flex items-center space-x-2 px-3 py-2 text-base font-medium text-zinc-700 dark:text-zinc-300"
              >
                <Globe className="w-5 h-5" />
                <span>{language === 'en' ? 'தமிழ்' : 'English'}</span>
              </button>

              {user ? (
                <>
                  <Link to="/dashboard" className="block px-3 py-2 text-base font-medium text-zinc-700 dark:text-zinc-300" onClick={() => setIsMenuOpen(false)}>{t('dashboard')}</Link>
                  <button onClick={handleLogout} className="flex items-center space-x-2 w-full px-3 py-2 text-base font-medium text-red-600">{t('logout')}</button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <Link to="/auth?mode=login" className="flex items-center justify-center px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300" onClick={() => setIsMenuOpen(false)}>{t('login')}</Link>
                  <Link to="/auth?mode=register" className="flex items-center justify-center px-4 py-2 bg-orange-500 rounded-lg text-sm font-medium text-white" onClick={() => setIsMenuOpen(false)}>{t('register')}</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
