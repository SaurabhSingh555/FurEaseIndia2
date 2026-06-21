import React from 'react';
import { Shield, Heart, Sparkles, Droplets, Smile, Clock, Check, X, Truck, Package, PhoneCall } from 'lucide-react';

export const BenefitsFeatures: React.FC = () => {
  return (
    <>
      {/* Why FurEase / Benefits Section */}
      <section id="benefits" className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black z-0 pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-400 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              The FurEase Standard
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
              Why Indian Pet Parents Choose FurEase
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              We never compromise on your pet's health. Formulated with global luxury standards and tailored specifically for Indian weather and coat conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-amber-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">100% Pet-Safe Ingredients</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Zero parabens, zero artificial thickeners, and absolutely free from toxic chemicals. Safe for licking and daily skin contact.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-amber-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Veterinarian Tested & Certified</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Clinically evaluated for hypoallergenic coat compatibility, soothing dry irritated skin, and ensuring long-term fur radiance.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-amber-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Premium Plant-Based Essential Oils</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Rich in Natural Aloe Vera, Neem Extracts, and calming Lavender to naturally repel ticks while keeping your pet smelling heavenly.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-amber-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Smile className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">No More Tear Formula</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Neutral pH balance specifically tailored to match animal ocular fluids, making bath time completely painless and joyful.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-amber-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Durable Orthopedic Comfort</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                For our premium beds and accessories, we utilize dense, memory-support layers that alleviate joint pressure for senior and active pets alike.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-amber-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Super Fast 24Hr Dispatch</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                We maintain full stock in our specialized Indian fulfillment centers, guaranteeing orders are verified and out the door within 24 hours.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              How FurEase Delivers to Your Doorstep
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              No advance payment needed. Place your order in 30 seconds and pay only when the package arrives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center relative flex flex-col items-center group hover:shadow-md transition-shadow">
              <span className="absolute -top-5 w-10 h-10 rounded-full bg-amber-500 text-white font-black text-lg flex items-center justify-center shadow-md">
                1
              </span>
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 mb-6 mt-3 group-hover:bg-amber-100 group-hover:text-amber-700 transition-colors">
                <Package className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Select Your Product</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Browse our premium selection of pet essentials, shampoos, and comfort beds.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center relative flex flex-col items-center group hover:shadow-md transition-shadow">
              <span className="absolute -top-5 w-10 h-10 rounded-full bg-amber-500 text-white font-black text-lg flex items-center justify-center shadow-md">
                2
              </span>
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 mb-6 mt-3 group-hover:bg-amber-100 group-hover:text-amber-700 transition-colors">
                <PhoneCall className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Quick Information</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Enter your Name, Mobile Number, and Delivery Address in our simple checkout form.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center relative flex flex-col items-center group hover:shadow-md transition-shadow">
              <span className="absolute -top-5 w-10 h-10 rounded-full bg-amber-500 text-white font-black text-lg flex items-center justify-center shadow-md">
                3
              </span>
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 mb-6 mt-3 group-hover:bg-amber-100 group-hover:text-amber-700 transition-colors">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Instant Dispatch</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Your order is packed immediately and shipped via reliable courier partners with live tracking.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center relative flex flex-col items-center group hover:shadow-md transition-shadow">
              <span className="absolute -top-5 w-10 h-10 rounded-full bg-amber-500 text-white font-black text-lg flex items-center justify-center shadow-md">
                4
              </span>
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 mb-6 mt-3 group-hover:bg-amber-100 group-hover:text-amber-700 transition-colors">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Cash On Delivery</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Receive the premium package at your doorstep and pay in cash or UPI directly to the delivery agent.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              Direct Comparison
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              FurEase vs Ordinary Pet Brands
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              See why thousands of pet owners switch to FurEase after trying conventional chemical-laden products.
            </p>
          </div>

          {/* Comparison Card */}
          <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="grid grid-cols-3 bg-slate-900 text-white text-center py-6 px-4 sm:px-6 font-bold text-sm sm:text-lg">
              <div className="text-left font-semibold text-slate-300">Feature / Standard</div>
              <div className="text-amber-400 font-black text-base sm:text-2xl flex items-center justify-center gap-2">
                <span>🐾 FurEase India</span>
              </div>
              <div className="text-slate-400 font-normal">Ordinary Brands</div>
            </div>

            <div className="divide-y divide-slate-200 text-sm sm:text-base">
              
              <div className="grid grid-cols-3 py-5 px-4 sm:px-6 items-center hover:bg-slate-50 transition-colors">
                <div className="font-bold text-slate-900">Ingredients Quality</div>
                <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                  <Check className="w-5 h-5 shrink-0" /> <span>100% Pet Safe & Natural</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-rose-500 font-medium text-slate-500">
                  <X className="w-5 h-5 shrink-0 text-rose-500" /> <span>Harsh Chemical Sulfates</span>
                </div>
              </div>

              <div className="grid grid-cols-3 py-5 px-4 sm:px-6 items-center hover:bg-slate-50 transition-colors">
                <div className="font-bold text-slate-900">COD Availability</div>
                <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                  <Check className="w-5 h-5 shrink-0" /> <span>100% Cash On Delivery</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-rose-500 font-medium text-slate-500">
                  <X className="w-5 h-5 shrink-0 text-rose-500" /> <span>Advance Online Prepay Required</span>
                </div>
              </div>

              <div className="grid grid-cols-3 py-5 px-4 sm:px-6 items-center hover:bg-slate-50 transition-colors">
                <div className="font-bold text-slate-900">pH Balanced Formula</div>
                <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                  <Check className="w-5 h-5 shrink-0" /> <span>Specifically Matches Pet Skin</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-rose-500 font-medium text-slate-500">
                  <X className="w-5 h-5 shrink-0 text-rose-500" /> <span>Human pH Level (Damaging)</span>
                </div>
              </div>

              <div className="grid grid-cols-3 py-5 px-4 sm:px-6 items-center hover:bg-slate-50 transition-colors">
                <div className="font-bold text-slate-900">Veterinarian Certified</div>
                <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                  <Check className="w-5 h-5 shrink-0" /> <span>Fully Certified & Prescribed</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-rose-500 font-medium text-slate-500">
                  <X className="w-5 h-5 shrink-0 text-rose-500" /> <span>No Medical Evaluation</span>
                </div>
              </div>

              <div className="grid grid-cols-3 py-5 px-4 sm:px-6 items-center hover:bg-slate-50 transition-colors">
                <div className="font-bold text-slate-900">Customer Support</div>
                <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                  <Check className="w-5 h-5 shrink-0" /> <span>Instant Dedicated WhatsApp</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-rose-500 font-medium text-slate-500">
                  <X className="w-5 h-5 shrink-0 text-rose-500" /> <span>Lengthy Automated Bot Tickets</span>
                </div>
              </div>

            </div>

            {/* Bottom Accent */}
            <div className="bg-amber-50 py-4 px-6 text-center border-t border-amber-100 text-amber-900 font-semibold text-sm sm:text-base">
              🏆 Upgrade your pet's life today with FurEase India's leading D2C standards.
            </div>
          </div>

        </div>
      </section>
    </>
  );
};
