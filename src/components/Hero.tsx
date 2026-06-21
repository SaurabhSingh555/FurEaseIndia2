import React from 'react';
import { StoreSettings } from '../supabase';
import { ShieldCheck, Truck, Sparkles, CheckCircle2, Star } from 'lucide-react';

interface HeroProps {
  settings: StoreSettings;
  onSelectProduct: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onSelectProduct }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-white py-16 sm:py-24 lg:py-32">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-amber-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] left-[-5%] w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-amber-200 shadow-sm text-amber-800 text-xs sm:text-sm font-semibold animate-fade-in">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>India's #1 Veterinarian Recommended D2C Brand</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              {settings.heroText}
            </h1>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {settings.heroSubText}
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-left max-w-lg mx-auto lg:mx-0 py-2">
              <div className="flex items-center gap-2 text-slate-700 font-medium text-sm sm:text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>100% Pet Safe</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-medium text-sm sm:text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Zero Harsh Chemicals</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-medium text-sm sm:text-base col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Cash on Delivery</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
              <button
                onClick={onSelectProduct}
                className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-lg px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-3 group"
              >
                <span>Explore Best Sellers</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              
              <a
                href="#how-it-works"
                className="w-full sm:w-auto bg-white border border-slate-300 text-slate-700 hover:text-slate-900 font-semibold text-base px-8 py-4 rounded-full shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center"
              >
                <span>How It Works</span>
              </a>
            </div>

            {/* Meta Ad Social Proof Strip */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start text-slate-500 text-sm font-medium">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-slate-800 font-bold ml-1">4.9 / 5.0</span>
              </div>
              <span className="hidden sm:inline text-slate-300">|</span>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Over 50,000+ Happy Indian Pet Parents</span>
              </div>
            </div>
          </div>

          {/* Right Image / Badge Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 group">
              <img
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800"
                alt="Happy Golden Retriever with FurEase premium care"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
              
              {/* Glassmorphism Badge Overlay */}
              <div className="absolute bottom-6 inset-x-6 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white/40 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <Truck className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">Free Express Shipping</h4>
                  <p className="text-xs sm:text-sm text-slate-600">Dispatched within 24 hours across India</p>
                </div>
              </div>

              {/* Absolute Floating Sale Badge */}
              <div className="absolute top-6 right-6 bg-red-600 text-white font-extrabold text-xs tracking-widest uppercase px-4 py-2 rounded-full shadow-lg transform rotate-3 animate-pulse">
                🔥 100% Cash On Delivery
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
