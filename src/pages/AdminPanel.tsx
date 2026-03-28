import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Shield, 
  Trash2, 
  AlertTriangle, 
  CheckCircle,
  Search,
  LayoutGrid,
  Star
} from 'lucide-react';
import { storage } from '../lib/storage';
import { User, Service } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { formatCurrency } from '../lib/utils';

export const AdminPanel: React.FC = () => {
  const { t } = useLanguage();
  const [users, setUsers] = useState<User[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [activeTab, setActiveTab] = useState<'users' | 'content'>('users');

  useEffect(() => {
    setUsers(storage.getUsers());
    setServices(storage.getServices());
  }, []);

  const handleDeleteUser = (id: string) => {
    const updated = users.filter(u => u.id !== id);
    storage.set('cs_users', updated);
    setUsers(updated);
    toast.success('User deleted successfully');
  };

  const handleDeleteService = (id: string) => {
    storage.deleteService(id);
    setServices(prev => prev.filter(s => s.id !== id));
    toast.success('Service deleted successfully');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center space-x-4 mb-10">
        <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-500/20">
          <Shield className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-black text-zinc-900 dark:text-white">{t('adminPanel')}</h1>
      </div>

      <div className="flex space-x-4 mb-8">
        <button 
          onClick={() => setActiveTab('users')}
          className={cn(
            "px-6 py-3 rounded-2xl font-bold transition-all",
            activeTab === 'users' ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          )}
        >
          {t('users')}
        </button>
        <button 
          onClick={() => setActiveTab('content')}
          className={cn(
            "px-6 py-3 rounded-2xl font-bold transition-all",
            activeTab === 'content' ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          )}
        >
          {t('manageContent')}
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl">
        {activeTab === 'users' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800">
                  <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-zinc-400">User</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-zinc-400">Role</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-zinc-400">Joined</th>
                  <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-zinc-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-zinc-400" />
                        </div>
                        <div>
                          <p className="font-bold text-zinc-900 dark:text-white">{user.name}</p>
                          <p className="text-xs text-zinc-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        user.role === 'provider' ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                      )}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm text-zinc-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="px-8 py-6 text-right">
                      <button 
                        onClick={() => handleDeleteUser(user.id)}
                        className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
            {services.map(service => (
              <div key={service.id} className="bg-zinc-50 dark:bg-zinc-800/50 rounded-3xl p-6 border border-zinc-100 dark:border-zinc-700">
                <div className="flex justify-between items-start mb-4">
                  <img src={service.image} className="w-16 h-16 rounded-2xl object-cover" alt="" referrerPolicy="no-referrer" />
                  <button 
                    onClick={() => handleDeleteService(service.id)}
                    className="p-2 bg-white dark:bg-zinc-900 text-red-500 rounded-xl shadow-sm hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-white mb-1">{service.title}</h3>
                <p className="text-xs text-zinc-500 mb-4 truncate">By {service.providerName}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-orange-500">{formatCurrency(service.price)}</span>
                  <div className="flex items-center space-x-1 text-xs font-bold text-yellow-500">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{service.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
