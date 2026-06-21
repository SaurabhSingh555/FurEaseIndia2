import React from 'react';
import { StoreSettings } from '../supabase';
import { Phone, Mail, MessageSquare, Heart } from 'lucide-react';

interface FooterProps {
  settings: StoreSettings;
  onGoToAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onGoToAdmin }) => {
  const openWhatsApp = () => {
    const cleanNum = settings.whatsAppNumber.replace(/[^\d+]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=Hi%20FurEase%2C%20I%20want%20to%20know%20more%20about%20your%20premium%20pet%20products`, '_blank');
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{settings.faviconUrl || '🐾'}</span>
              <span className="text-2xl font-black text-white tracking-tight">
                {settings.brandName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {settings.footerText}
            </p>
            <div className="flex items-center gap-4 text-white/80">
              {settings.socialFacebook && (
                <a href={settings.socialFacebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all font-bold text-xs">
                  FB
                </a>
              )}
              {settings.socialInstagram && (
                <a href={settings.socialInstagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all font-bold text-xs">
                  IG
                </a>
              )}
              {settings.socialTwitter && (
                <a href={settings.socialTwitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all font-bold text-xs">
                  TW
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase">Explore</h4>
            <ul className="space-y-2 text-sm font-medium">
              <li><a href="#products" className="hover:text-amber-500 transition-colors">Best Sellers</a></li>
              <li><a href="#benefits" className="hover:text-amber-500 transition-colors">Why FurEase</a></li>
              <li><a href="#how-it-works" className="hover:text-amber-500 transition-colors">How It Works</a></li>
              <li><a href="#reviews" className="hover:text-amber-500 transition-colors">Customer Reviews</a></li>
              <li><a href="#faq" className="hover:text-amber-500 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Customer Policies */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase">Support & Legal</h4>
            <ul className="space-y-2 text-sm font-medium">
              <li><button onClick={openWhatsApp} className="hover:text-amber-500 transition-colors">WhatsApp Support</button></li>
              <li><a href="#faq" className="hover:text-amber-500 transition-colors">7 Days Replacement</a></li>
              <li><a href="#faq" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#faq" className="hover:text-amber-500 transition-colors">Terms of Service</a></li>
              <li><button onClick={onGoToAdmin} className="hover:text-amber-500 transition-colors">Admin Access</button></li>
            </ul>
          </div>

          {/* Immediate Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase">Reach Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-slate-300">{settings.supportPhone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-slate-300">{settings.supportEmail}</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-amber-500 shrink-0" />
                <button onClick={openWhatsApp} className="text-amber-400 hover:underline font-bold text-left">
                  Chat on WhatsApp
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>for Indian Pet Parents</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
