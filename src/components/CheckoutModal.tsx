import React, { useState } from 'react';
import { Product, StoreSettings, supabase } from '../supabase';
import { X, ShieldCheck, Truck, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

interface CheckoutModalProps {
  product: Product | null;
  products: Product[];
  settings: StoreSettings;
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ product, products, settings, isOpen, onClose, onOrderSuccess }) => {
  // Preselect product or pick first active one
  const initialProduct = product || products.find(p => p.is_active !== false) || products[0];
  
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProduct?.id || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  // Selected product object
  const currentProduct = products.find(p => p.id === (selectedProductId || initialProduct?.id)) || initialProduct;

  if (!currentProduct) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center">
          <p className="text-slate-700 font-bold mb-4">No products available at the moment.</p>
          <button onClick={onClose} className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold">Close</button>
        </div>
      </div>
    );
  }

  // Cost calculations
  const subtotal = currentProduct.price * quantity;
  const isFreeShipping = subtotal >= settings.freeShippingLimit;
  const shippingFee = isFreeShipping ? 0 : settings.shippingCharges;
  const totalAmount = subtotal + shippingFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    if (!customerName || !mobileNumber || !address || !city || !state || !pincode) {
      setErrorMessage('Please fill in all required delivery details.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Insert into Supabase orders table exactly matching schema
      const { error } = await supabase.from('orders').insert([{
        customer_name: customerName,
        mobile_number: mobileNumber,
        address: address,
        city: city,
        state: state,
        pincode: pincode,
        product_name: currentProduct.product_name,
        quantity: quantity,
        payment_method: 'Cash On Delivery',
        total_amount: totalAmount,
        status: 'New',
        order_date: new Date().toISOString()
      }]);

      if (error) {
        console.error('Order submission error:', error);
        setErrorMessage('Failed to record order. Please try again or reach out on WhatsApp.');
        setIsSubmitting(false);
        return;
      }

      // Success
      setSuccessMessage(true);
      setIsSubmitting(false);
      onOrderSuccess();
    } catch (err: any) {
      console.error('Exception during order insert:', err);
      setErrorMessage(err.message || 'An unexpected error occurred.');
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    setSuccessMessage(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl my-8 relative animate-scale-up border border-slate-100">
        
        {/* Close Button */}
        <button 
          onClick={handleModalClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {successMessage ? (
          /* Success Screen */
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Order Confirmed Successfully! 🎉
              </h3>
              <p className="text-slate-600 text-base sm:text-lg max-w-md mx-auto">
                Thank you, <span className="font-bold text-slate-800">{customerName}</span>. Your premium order for <span className="font-bold text-slate-800">{currentProduct.product_name} ({quantity}x)</span> has been logged.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl max-w-md mx-auto text-left space-y-3 border border-slate-200">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Payment Method</span>
                <span className="font-bold text-emerald-600">Cash On Delivery</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Amount to Pay on Delivery</span>
                <span className="font-black text-slate-900 text-base">₹{totalAmount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Estimated Delivery</span>
                <span className="font-bold text-slate-700">2 - 5 Days</span>
              </div>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Our delivery executive will call you before arriving.</span>
            </div>

            <button
              onClick={handleModalClose}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-10 py-4 rounded-full shadow-lg transition-all"
            >
              Back to Home
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmit} className="p-6 sm:p-10 divide-y divide-slate-100">
            
            {/* Header */}
            <div className="pb-6 space-y-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-xs uppercase tracking-wider rounded-md">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Secure Cash On Delivery</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Premium Instant Checkout
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm">
                Fill in your correct address below. Pay only when the package reaches your hands.
              </p>
            </div>

            {/* Product Selection & Summary */}
            <div className="py-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-bold text-slate-700 block">
                  Select Product
                </label>
                <select
                  value={selectedProductId || initialProduct?.id}
                  onChange={e => setSelectedProductId(e.target.value)}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {products.filter(p => p.is_active !== false).map(p => (
                    <option key={p.id} value={p.id}>
                      {p.product_name} — ₹{p.price}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity & Item Card */}
              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200 gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={currentProduct.image_url || 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=200'}
                    alt={currentProduct.product_name}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{currentProduct.product_name}</h4>
                    <p className="text-amber-600 font-black text-sm">₹{currentProduct.price} each</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-black text-slate-700 flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-slate-900 text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-black text-slate-700 flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Delivery Address Details */}
            <div className="py-6 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Shipping Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Customer Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anand Sharma"
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number (10 Digits) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={mobileNumber}
                    onChange={e => setMobileNumber(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Complete House / Flat Address *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="House/Flat No., Building Name, Street, Landmark"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bengaluru"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Karnataka"
                    value={state}
                    onChange={e => setState(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Pincode *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 560001"
                    value={pincode}
                    onChange={e => setPincode(e.target.value)}
                    className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Price Calculations Summary */}
            <div className="py-6 space-y-3">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal ({quantity} item{quantity > 1 ? 's' : ''})</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Shipping Charges</span>
                {isFreeShipping ? (
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <Truck className="w-4 h-4" /> FREE
                  </span>
                ) : (
                  <span>₹{shippingFee}</span>
                )}
              </div>
              {!isFreeShipping && (
                <p className="text-xs text-amber-700 bg-amber-50 p-2.5 rounded-xl border border-amber-200 text-right">
                  Add items worth <span className="font-bold">₹{settings.freeShippingLimit - subtotal}</span> more for FREE Shipping!
                </p>
              )}
              <div className="flex justify-between text-base sm:text-lg font-black text-slate-900 pt-3 border-t border-slate-100">
                <span>Total Amount to Pay on Delivery</span>
                <span>₹{totalAmount}</span>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="py-3 px-4 bg-rose-50 text-rose-700 text-xs sm:text-sm font-bold rounded-2xl border border-rose-200">
                {errorMessage}
              </div>
            )}

            {/* Submission Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-8 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-black text-base sm:text-lg rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-6 h-6 text-amber-100" />
                    <span>Confirm Order (Cash On Delivery)</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
