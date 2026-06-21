import React, { useState, useEffect } from 'react';
import { StoreSettings } from '../supabase';
import { X, Sparkles, AlertCircle, ShieldCheck } from 'lucide-react';

interface ExitIntentPopupProps {
  settings: StoreSettings;
  onOpenCheckout: () => void;
}

export const ExitIntentPopup: React.FC<ExitIntentPopupProps> = ({ settings, onOpenCheckout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };

    // Also trigger after 45 seconds for mobile visitors
    const timer = setTimeout(() => {
      if (!hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    }, 45000);

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, [hasShown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-scale-up border border-slate-100 p-8 sm:p-12 text-center space-y-6">
        
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto animate-pulse">
          <Sparkles className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-1">
            ⚠️ Wait! Special Pet Offer
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Don't Leave Your Furry Friend Behind!
          </h3>
          <p className="text-slate-600 text-base">
            Claim your pet's happiness today. Experience world-class pet grooming with zero upfront payment!
          </p>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>100% Cash On Delivery Available</span>
          </div>
          <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
            <span>Free Express Delivery on Orders Above ₹{settings.freeShippingLimit}</span>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenCheckout();
            }}
            className="w-full py-4 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-black text-lg rounded-full shadow-xl hover:shadow-2xl transition-all"
          >
            Claim Offer & Order Now →
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 text-xs sm:text-sm font-bold underline block mx-auto py-1"
          >
            No thanks, I will pass on premium pet care
          </button>
        </div>

      </div>
    </div>
  );
};
