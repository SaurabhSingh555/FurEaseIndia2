import React, { useState } from 'react';
import { Star, CheckCircle2, Play, Heart, MessageCircle, Share2, Sparkles } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const reviews = [
    {
      id: 1,
      name: 'Priya Sharma',
      city: 'Mumbai',
      product: 'FurEase Natural Aloe Shampoo',
      rating: 5,
      text: 'My Golden Retriever had severe dry itching. After just two washes with FurEase, the itching completely stopped and his coat is incredibly shiny! Plus, paying via COD made it super convenient.',
      image: 'https://images.unsplash.com/photo-1544568100-847a94858fb9?auto=format&fit=crop&q=80&w=200',
      petName: 'Rocky (Golden Retriever)',
    },
    {
      id: 2,
      name: 'Rohan Deshmukh',
      city: 'Pune',
      product: 'Orthopedic Premium Dog Bed',
      rating: 5,
      text: 'Amazing support for my 8-year-old German Shepherd. He used to struggle getting up in the mornings but now he sleeps like a baby. Truly Tesla-quality material and finish!',
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=200',
      petName: 'Hunter (German Shepherd)',
    },
    {
      id: 3,
      name: 'Ananya Gupta',
      city: 'Delhi NCR',
      product: 'FurEase Waterless Dry Foam Bath',
      rating: 5,
      text: 'Total lifesaver for winters! My Persian cat text hates water, but this dry foam cleans her fur beautifully without any fuss. Scent is mild and absolutely pet safe.',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200',
      petName: 'Luna (Persian Cat)',
    },
  ];

  const instagramPosts = [
    { id: 1, image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600', likes: '1.2k', comments: '84', handle: '@furease.india' },
    { id: 2, image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=600', likes: '2.4k', comments: '142', handle: '@furease.india' },
    { id: 3, image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600', likes: '945', comments: '38', handle: '@furease.india' },
    { id: 4, image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600', likes: '3.1k', comments: '210', handle: '@furease.india' },
  ];

  return (
    <>
      {/* Before / After Section */}
      <section className="py-20 sm:py-28 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              Proven Results
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Stunning Before & After Transformations
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Witness the power of our natural, pH-balanced formulas on matted, dry, and irritated fur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            
            {/* Pair 1 */}
            <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&q=80&w=500"
                    alt="Before FurEase wash"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-90"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                    BEFORE (Dry & Tangled)
                  </span>
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border-2 border-amber-400 shadow-inner">
                  <img
                    src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=500"
                    alt="After FurEase wash"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    AFTER (Silky & Shiny)
                  </span>
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-bold text-slate-900 text-lg">Bruno's Coat Restoration</h4>
                <p className="text-slate-500 text-sm">Resolved severe tick irritation & dull fur in 14 days.</p>
              </div>
            </div>

            {/* Pair 2 */}
            <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=500"
                    alt="Before FurEase cat care"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-90"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                    BEFORE (Dandruff)
                  </span>
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border-2 border-amber-400 shadow-inner">
                  <img
                    src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=500"
                    alt="After FurEase cat care"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    AFTER (Glowing Fur)
                  </span>
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-bold text-slate-900 text-lg">Milo's Flawless Fur</h4>
                <p className="text-slate-500 text-sm">Used FurEase Waterless Foam for 100% dandruff elimination.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-400 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              See FurEase in Action
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
              Watch Our Happy Pets Experience Ultimate Bath Luxury
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              Click play to see the rich lather, easy rinse, and instant happiness of pets enjoying our Tear-Free formulas.
            </p>
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800 relative aspect-video group">
            {isPlaying ? (
              <div className="w-full h-full flex items-center justify-center bg-slate-950 text-center p-6">
                <div className="space-y-4">
                  <Sparkles className="w-12 h-12 text-amber-400 mx-auto animate-spin" />
                  <h3 className="text-2xl font-bold text-white">Playing FurEase Brand Masterclass...</h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto">
                    Full HD premium ad streams dynamically. Highly optimized for Meta Ads conversion funnels.
                  </p>
                  <button 
                    onClick={() => setIsPlaying(false)}
                    className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full text-sm font-bold border border-slate-600"
                  >
                    Close Video
                  </button>
                </div>
              </div>
            ) : (
              <>
                <img
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=1200"
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-75"
                />
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center">
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group-hover:shadow-amber-500/50"
                    title="Play Video"
                  >
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-white translate-x-1" />
                  </button>
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white/90 text-sm font-medium bg-slate-900/80 backdrop-blur-md py-3 px-6 rounded-2xl border border-white/10">
                  <span>🎥 FurEase Premium D2C Experience</span>
                  <span className="bg-amber-500 text-slate-950 font-bold px-2.5 py-0.5 rounded-full text-xs">01:45</span>
                </div>
              </>
            )}
          </div>

        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              100% Genuine Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Loved by 50,000+ Indian Pet Parents
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Read real reviews from pet owners across India who trust FurEase for their furry family members.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map(review => (
              <div 
                key={review.id} 
                className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6 hover:bg-white hover:shadow-xl hover:border-amber-200 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-slate-700 text-base leading-relaxed italic">
                    "{review.text}"
                  </p>

                  {/* Product Tag */}
                  <div className="inline-block bg-amber-100 text-amber-900 font-bold text-xs px-3 py-1 rounded-md">
                    {review.product}
                  </div>
                </div>

                {/* Author Details */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-300 shadow-sm"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                      <span>{review.name}</span>
                      <span title="Verified Buyer">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      </span>
                    </h4>
                    <p className="text-xs text-slate-500">{review.petName} • {review.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="py-20 sm:py-28 bg-slate-50 border-t border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-pink-600 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
              #FurEaseIndia
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Join Our Thriving Instagram Community
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Tag @furease.india to get your gorgeous pet featured on our official store & Meta Ad campaigns!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instagramPosts.map(post => (
              <div 
                key={post.id}
                className="relative aspect-square rounded-3xl overflow-hidden bg-slate-200 shadow-md group cursor-pointer border border-slate-200"
              >
                <img
                  src={post.image}
                  alt="Instagram Pet"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
                
                {/* Glass Hover Overlay */}
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-white">
                  <div className="flex items-center justify-between text-sm font-bold opacity-90">
                    <span>{post.handle}</span>
                    <Share2 className="w-4 h-4 hover:scale-110 transition-transform" />
                  </div>

                  <div className="flex items-center justify-center gap-6 text-base font-bold">
                    <div className="flex items-center gap-2.5">
                      <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MessageCircle className="w-5 h-5 text-white" />
                      <span>{post.comments}</span>
                    </div>
                  </div>

                  <div className="text-xs text-center text-slate-300">
                    View on Instagram →
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};
