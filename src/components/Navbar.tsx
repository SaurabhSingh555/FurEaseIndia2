import React from 'react';
import { StoreSettings } from '../supabase';
import { ShieldCheck, ShoppingBag, User } from 'lucide-react';

interface NavbarProps {
  settings: StoreSettings;
  onOpenCheckout: () => void;
  onGoToAdmin: () => void;
  currentPage: 'landing' | 'admin';
  setPage: (page: 'landing' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ settings, onOpenCheckout, onGoToAdmin, currentPage, setPage }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
      {/* Top Promotional Banner */}
      {settings.bannerText && (
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white text-xs md:text-sm font-medium py-2 px-4 text-center shadow-inner flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-100 animate-pulse shrink-0" />
          <span>{settings.bannerText}</span>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => setPage('landing')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <span className="text-2xl sm:text-3xl filter drop-shadow-sm group-hover:scale-110 transition-transform">
            {settings.faviconUrl || '🐾'}
          </span>
          <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            {settings.brandName}
          </span>
        </div>

        {/* Desktop Links */}
        {currentPage === 'landing' && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#products" className="hover:text-amber-600 transition-colors">Best Sellers</a>
            <a href="#benefits" className="hover:text-amber-600 transition-colors">Why FurEase</a>
            <a href="#how-it-works" className="hover:text-amber-600 transition-colors">How It Works</a>
            <a href="#reviews" className="hover:text-amber-600 transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-amber-600 transition-colors">FAQ</a>
          </nav>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {currentPage === 'landing' ? (
            <>
              <button
                onClick={onGoToAdmin}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-all"
                title="Admin Dashboard"
              >
                <User className="w-4 h-4 text-slate-500" />
                <span className="hidden sm:inline">Admin</span>
              </button>
              <button
                onClick={onOpenCheckout}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg hover:from-amber-600 hover:to-amber-700 hover:scale-105 transition-all text-xs sm:text-sm active:scale-95"
              >
                <ShoppingBag className="w-4 h-4 animate-bounce" />
                <span>Order Now</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => setPage('landing')}
              className="flex items-center gap-2 bg-slate-800 text-white font-semibold px-5 py-2.5 rounded-full shadow hover:bg-slate-900 transition-all text-xs sm:text-sm"
            >
              <span>← View Live Store</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
