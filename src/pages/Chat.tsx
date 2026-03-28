import React, { useState, useEffect, useRef } from 'react';
import { Send, User, ArrowLeft, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { storage } from '../lib/storage';
import { Message, User as UserType } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Chat: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const [contacts, setContacts] = useState<UserType[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      // Get all users who have messaged or been messaged
      const allMessages = storage.get<Message[]>('cs_messages', []);
      const contactIds = new Set<string>();
      allMessages.forEach(m => {
        if (m.senderId === user.id) contactIds.add(m.receiverId);
        if (m.receiverId === user.id) contactIds.add(m.senderId);
      });

      const allUsers = storage.getUsers();
      setContacts(allUsers.filter(u => contactIds.has(u.id) && u.id !== user.id));
    }
  }, [user]);

  useEffect(() => {
    if (user && selectedUser) {
      const pollMessages = () => {
        const allMessages = storage.get<Message[]>('cs_messages', []);
        const filtered = allMessages.filter(m => 
          (m.senderId === user.id && m.receiverId === selectedUser.id) ||
          (m.senderId === selectedUser.id && m.receiverId === user.id)
        );
        setMessages(filtered);
      };

      pollMessages();
      const interval = setInterval(pollMessages, 2000);
      return () => clearInterval(interval);
    }
  }, [user, selectedUser]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedUser || !newMessage.trim()) return;

    const message: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user.id,
      receiverId: selectedUser.id,
      text: newMessage,
      timestamp: new Date().toISOString(),
    };

    const allMessages = storage.get<Message[]>('cs_messages', []);
    storage.set('cs_messages', [...allMessages, message]);
    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 h-[calc(100vh-120px)]">
      <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-200 dark:border-zinc-800 shadow-2xl h-full flex overflow-hidden">
        {/* Contacts Sidebar */}
        <div className={cn(
          "w-full md:w-80 border-r border-zinc-100 dark:border-zinc-800 flex flex-col",
          selectedUser ? "hidden md:flex" : "flex"
        )}>
          <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white">{t('chat')}</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {contacts.length === 0 ? (
              <p className="text-center text-zinc-500 text-sm py-10">No conversations yet.</p>
            ) : (
              contacts.map(contact => (
                <button
                  key={contact.id}
                  onClick={() => setSelectedUser(contact)}
                  className={cn(
                    "w-full flex items-center space-x-3 p-3 rounded-2xl transition-all",
                    selectedUser?.id === contact.id ? "bg-orange-500 text-white" : "hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                  )}
                >
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-zinc-700 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm">{contact.name}</p>
                    <p className="text-xs opacity-70 truncate w-32 uppercase tracking-wider">{contact.role}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className={cn(
          "flex-1 flex flex-col",
          !selectedUser ? "hidden md:flex items-center justify-center bg-zinc-50 dark:bg-zinc-950/50" : "flex"
        )}>
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center space-x-4">
                <button onClick={() => setSelectedUser(null)} className="md:hidden p-2 text-zinc-500">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 dark:text-white">{selectedUser.name}</h3>
                  <p className="text-xs text-green-500 font-bold uppercase tracking-widest">Online</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map(m => (
                  <div 
                    key={m.id}
                    className={cn(
                      "flex",
                      m.senderId === user.id ? "justify-end" : "justify-start"
                    )}
                  >
                    <div className={cn(
                      "max-w-[70%] p-4 rounded-2xl text-sm",
                      m.senderId === user.id 
                        ? "bg-orange-500 text-white rounded-tr-none" 
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-tl-none"
                    )}>
                      {m.text}
                    </div>
                  </div>
                ))}
                <div ref={scrollRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center space-x-3">
                <input 
                  type="text" 
                  placeholder="Type a message..."
                  className="flex-1 p-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none text-zinc-900 dark:text-white"
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                />
                <button 
                  type="submit"
                  className="p-4 bg-orange-500 text-white rounded-2xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-10 h-10 text-zinc-300" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Select a conversation</h3>
              <p className="text-zinc-500">Choose a contact to start chatting.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
