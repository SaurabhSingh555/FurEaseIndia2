import React, { useState, useMemo } from 'react';
import { Product } from '../supabase';
import { Search, Sparkles, AlertCircle, CheckCircle, ShoppingBag, ShieldCheck } from 'lucide-react';

interface ProductShowcaseProps {
  products: Product[];
  isLoading: boolean;
  onSelectProduct: (product: Product) => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ products, isLoading, onSelectProduct }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter out inactive products for public display
  const activeProducts = useMemo(() => {
    return products.filter(p => p.is_active !== false);
  }, [products]);

  // Extract unique categories
  const categories = useMemo(() => {
    const list = new Set<string>();
    activeProducts.forEach(p => {
      if (p.category) list.add(p.category);
    });
    return ['All', ...Array.from(list)];
  }, [activeProducts]);

  // Filtered products based on search and category
  const filteredProducts = useMemo(() => {
    return activeProducts.filter(p => {
      const matchesSearch = p.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [activeProducts, searchQuery, selectedCategory]);

  return (
    <section id="products" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Premium Pet Essentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Designed for Ultimate Pet Luxury & Care
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Handpicked, veterinarian-tested formulas and high-comfort accessories. 100% Cash on Delivery across India.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Products Grid / Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-slate-100 rounded-3xl h-96 w-full" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-700 mb-2">No products found</h3>
            <p className="text-slate-500 text-sm mb-6">Try adjusting your search query or category filter.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="bg-slate-800 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-900 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredProducts.map(product => {
              const discountPercentage = product.original_price > product.price
                ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
                : 0;
              
              const isLowStock = product.stock <= 5 && product.stock > 0;
              const isOutOfStock = product.stock <= 0;

              return (
                <div 
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Image Container */}
                  <div className="relative w-full aspect-square bg-slate-100 overflow-hidden">
                    <img
                      src={product.image_url || 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=600'}
                      alt={product.product_name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      loading="lazy"
                    />

                    {/* Discount Tag */}
                    {discountPercentage > 0 && (
                      <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-md tracking-wider uppercase">
                        Save {discountPercentage}%
                      </span>
                    )}

                    {/* Inventory Badge */}
                    <div className="absolute top-4 right-4">
                      {isOutOfStock ? (
                        <span className="bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-400" /> Sold Out
                        </span>
                      ) : isLowStock ? (
                        <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1 animate-pulse">
                          <AlertCircle className="w-3.5 h-3.5 text-white" /> Only {product.stock} Left!
                        </span>
                      ) : (
                        <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-100" /> In Stock
                        </span>
                      )}
                    </div>

                    {/* COD Overlay Strip */}
                    <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 backdrop-blur-sm text-amber-400 py-1.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 border-t border-white/10">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>100% Cash On Delivery Available</span>
                    </div>
                  </div>

                  {/* Details Container */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-2">
                      <span className="text-xs font-extrabold text-amber-600 tracking-wider uppercase bg-amber-50 px-2.5 py-1 rounded-md">
                        {product.category || 'Premium Care'}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 line-clamp-1 group-hover:text-amber-600 transition-colors">
                        {product.product_name}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {product.description || 'Highly premium formulation designed specifically for Indian pets. Ultimate care and comfort guaranteed.'}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-4">
                      {/* Price Strip */}
                      <div className="flex items-baseline gap-3">
                        <span className="text-2xl sm:text-3xl font-black text-slate-900">
                          ₹{product.price}
                        </span>
                        {product.original_price > product.price && (
                          <span className="text-base text-slate-400 font-medium line-through">
                            ₹{product.original_price}
                          </span>
                        )}
                      </div>

                      {/* Buy Button */}
                      <button
                        disabled={isOutOfStock}
                        onClick={() => onSelectProduct(product)}
                        className={`w-full py-3.5 px-6 rounded-2xl font-bold text-base shadow-md transition-all duration-200 flex items-center justify-center gap-2 ${
                          isOutOfStock
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                            : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                        }`}
                      >
                        <ShoppingBag className="w-5 h-5" />
                        <span>{isOutOfStock ? 'Sold Out' : 'Buy Now (Cash On Delivery)'}</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
