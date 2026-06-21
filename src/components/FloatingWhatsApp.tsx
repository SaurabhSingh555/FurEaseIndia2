import React from 'react';
import { StoreSettings } from '../supabase';
import { MessageCircle, ShoppingBag } from 'lucide-react';

interface FloatingWhatsAppProps {
  settings: StoreSettings;
  onOpenCheckout: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ settings, onOpenCheckout }) => {
  const handleWhatsApp = () => {
    const cleanNum = settings.whatsAppNumber.replace(/[^\d+]/g, '');
    window.open(`https://wa.me/${cleanNum}?text=Hi%20FurEase%2C%20I%20want%20to%20know%20more%20about%20your%20premium%20pet%20products`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4 pointer-events-none">
      
      {/* Sticky Buy Button */}
      <button
        onClick={onOpenCheckout}
        className="pointer-events-auto flex items-center gap-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white font-black px-6 py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all animate-bounce"
      >
        <ShoppingBag className="w-5 h-5 animate-pulse" />
        <span>Buy Now (COD)</span>
      </button>

      {/* Floating WhatsApp Widget */}
      <button
        onClick={handleWhatsApp}
        className="pointer-events-auto flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-5 py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all group border border-emerald-500/30"
        title="Chat with us on WhatsApp"
      >
        <div className="w-8 h-8 rounded-full bg-white text-emerald-600 flex items-center justify-center shrink-0 shadow-inner group-hover:rotate-12 transition-transform">
          <MessageCircle className="w-5 h-5 fill-emerald-600 text-emerald-600" />
        </div>
        <span className="text-sm pr-1">Chat on WhatsApp</span>
      </button>

    </div>
  );
};
