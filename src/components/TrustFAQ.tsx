import React, { useState } from 'react';
import { ShieldCheck, Truck, RotateCcw, HeartHandshake, ChevronDown, ChevronUp } from 'lucide-react';
import { StoreSettings } from '../supabase';

interface TrustFAQProps {
  settings: StoreSettings;
  onOpenCheckout: () => void;
}

export const TrustFAQ: React.FC<TrustFAQProps> = ({ settings, onOpenCheckout }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Cash on Delivery (COD) work?',
      a: 'It is super simple! You place your order on our website without paying a single rupee in advance. Once the delivery executive reaches your home with the package, you can pay them via cash, UPI, or card.'
    },
    {
      q: 'Are FurEase products genuinely 100% pet safe?',
      a: 'Absolutely! All our shampoos, dry foams, and accessories are meticulously developed alongside certified veterinarians. They are completely free from harsh sulfates, parabens, and toxic thickeners. They are also neutral in pH to ensure zero tears during bath time.'
    },
    {
      q: 'How fast do you ship across India?',
      a: 'We operate dedicated fulfillment hubs in major Indian metro cities. Your order is packed and dispatched within 24 hours of confirmation. Normal delivery time is 2-5 days depending on your pincode.'
    },
    {
      q: 'What is your replacement policy?',
      a: settings.returnPolicy || 'We offer a 100% hassle-free 7 Days Replacement Guarantee if your product arrives damaged or defective. Simply reach out to our WhatsApp support line and we will dispatch a replacement immediately.'
    },
    {
      q: 'Can I track my shipment live?',
      a: 'Yes! As soon as your package leaves our warehouse, you will receive an automated SMS and WhatsApp alert with your live tracking link.'
    }
  ];

  return (
    <>
      {/* Trust Badges Banner Section */}
      <section className="py-16 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            
            <div className="flex flex-col items-center p-6 bg-slate-800/60 rounded-3xl border border-slate-700">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">100% Cash On Delivery</h3>
              <p className="text-slate-300 text-sm">Pay only when you inspect and receive your premium package at home.</p>
            </div>

            <div className="flex flex-col items-center p-6 bg-slate-800/60 rounded-3xl border border-slate-700">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Shipping Above ₹{settings.freeShippingLimit}</h3>
              <p className="text-slate-300 text-sm">Enjoy zero delivery fees across 25,000+ Indian pincodes.</p>
            </div>

            <div className="flex flex-col items-center p-6 bg-slate-800/60 rounded-3xl border border-slate-700">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                <RotateCcw className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Money Back Guarantee</h3>
              <p className="text-slate-300 text-sm">Backed by our no-questions-asked quick replacement guarantee.</p>
            </div>

            <div className="flex flex-col items-center p-6 bg-slate-800/60 rounded-3xl border border-slate-700">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                <HeartHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">100% Pet Safe Standard</h3>
              <p className="text-slate-300 text-sm">Strictly audited by independent animal healthcare institutions.</p>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 sm:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Everything you need to know about FurEase India, our formulas, and Cash On Delivery logistics.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-5 px-6 text-left font-bold text-slate-900 text-base sm:text-lg flex items-center justify-between gap-4 hover:bg-slate-100/80 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-amber-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick CTA Box */}
          <div className="mt-16 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-2xl sm:text-3xl font-black mb-4 tracking-tight">
              Ready to Give Your Pet the Premium Care They Deserve?
            </h3>
            <p className="text-amber-100 text-base sm:text-lg max-w-xl mx-auto mb-8">
              Join 50,000+ Indian pet parents today. Place your order in 30 seconds with zero risk!
            </p>
            <button
              onClick={onOpenCheckout}
              className="bg-slate-900 hover:bg-slate-800 text-white font-black text-lg px-10 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2"
            >
              <span>Order Now (Cash On Delivery)</span>
              <span>→</span>
            </button>
          </div>

        </div>
      </section>
    </>
  );
};
