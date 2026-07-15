import React, { useState } from 'react';
import { CartItem, Order, Product } from '../types';
import { PAKISTAN_CITIES } from '../data';
import { ShieldCheck, Truck, CreditCard, Sparkles, AlertCircle, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface CheckoutSectionProps {
  cart: CartItem[];
  cartSubtotal: number;
  shippingCost: number;
  cartTotal: number;
  onPlaceOrder: (orderData: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
  }) => void;
  onBackToCart: () => void;
}

export default function CheckoutSection({
  cart,
  cartSubtotal,
  shippingCost,
  cartTotal,
  onPlaceOrder,
  onBackToCart,
}: CheckoutSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Lahore');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const validatePhone = (num: string) => {
    // Standard Pakistan phone pattern (03xx-xxxxxxx or 03xxxxxxxxx)
    const regex = /^03\d{9}$/;
    if (!num) {
      setPhoneError('Phone number is required');
      return false;
    }
    const cleanNum = num.replace(/[-\s]/g, '');
    if (!regex.test(cleanNum)) {
      setPhoneError('Please enter a valid Pakistan number (e.g. 03095590059)');
      return false;
    }
    setPhoneError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[-\s]/g, '');
    if (!validatePhone(cleanPhone)) return;

    setIsSubmitting(true);
    setTimeout(() => {
      onPlaceOrder({
        name,
        email,
        phone: cleanPhone,
        address,
        city,
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
      
      {/* Return to cart shortcut */}
      <button
        onClick={onBackToCart}
        className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-brand-purple-dark hover:text-brand-pink-rose uppercase tracking-widest mb-8 cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Return to Shopping Bag</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Pakistan Delivery Details Form */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="border-b border-brand-pink-soft/30 pb-4">
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-purple-dark">
              Secure Checkout
            </h2>
            <p className="text-xs text-brand-purple-dark/60 font-medium font-sans uppercase tracking-widest mt-1">
              Cash on Delivery (COD) Available All Over Pakistan
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Delivery Info */}
            <div className="bg-brand-lavender/30 border border-brand-pink-soft/30 rounded-2xl p-5 space-y-4">
              <h3 className="font-sans font-bold text-xs uppercase text-brand-purple-dark tracking-widest flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-brand-pink-rose" />
                Shipping & Customer Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Fatima Ahmed"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 text-xs border border-brand-pink-soft/50 bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose focus:ring-1 focus:ring-brand-pink-rose transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. fatima@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-xs border border-brand-pink-soft/50 bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose focus:ring-1 focus:ring-brand-pink-rose transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                    Mobile Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 03095590059"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (phoneError) validatePhone(e.target.value);
                    }}
                    onBlur={() => validatePhone(phone)}
                    className={`w-full px-4 py-3 text-xs border bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:ring-1 transition-colors ${
                      phoneError 
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500' 
                        : 'border-brand-pink-soft/50 focus:border-brand-pink-rose focus:ring-brand-pink-rose'
                    }`}
                  />
                  {phoneError ? (
                    <span className="text-[10px] text-red-500 font-bold font-sans mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {phoneError}
                    </span>
                  ) : (
                    <span className="text-[10px] text-brand-purple-dark/40 font-sans block mt-1">
                      Required for Cash on Delivery confirmation.
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                    Select City *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 text-xs border border-brand-pink-soft/50 bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose focus:ring-1 focus:ring-brand-pink-rose transition-colors cursor-pointer"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                  Complete Delivery Address *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. House No. 24, Street 3, Block G, Phase 2, Johar Town"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 text-xs border border-brand-pink-soft/50 bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose focus:ring-1 focus:ring-brand-pink-rose transition-colors"
                />
              </div>

            </div>

            {/* Payment Method - cash on delivery by default */}
            <div className="bg-white border border-brand-pink-soft/40 rounded-2xl p-5 space-y-3">
              <h3 className="font-sans font-bold text-xs uppercase text-brand-purple-dark tracking-widest flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-brand-pink-rose" />
                Payment Method
              </h3>

              <div className="border-2 border-brand-pink-rose bg-brand-pink-light/30 rounded-xl p-4 flex justify-between items-center cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-4 border-brand-pink-rose bg-white flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-brand-pink-rose" />
                  </div>
                  <div>
                    <span className="font-sans font-bold text-xs text-brand-purple-dark uppercase tracking-wide block">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-[10px] text-brand-purple-dark/60 font-medium">
                      Pay with cash when your gorgeous bracelet package arrives!
                    </span>
                  </div>
                </div>
                <Truck className="w-6 h-6 text-brand-pink-rose" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || cart.length === 0}
              className="w-full py-4 bg-gradient-to-r from-brand-pink-rose via-brand-purple-dark to-brand-pink-rose hover:from-brand-purple-dark hover:to-brand-pink-rose text-white font-sans font-bold text-sm uppercase tracking-widest rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  Processing Order...
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 animate-pulse" />
                  Place Order (COD) - Rs. {cartTotal.toLocaleString()}
                </span>
              )}
            </button>

          </form>

        </div>

        {/* Right Column: Beautiful Order Review Invoice Summary */}
        <div className="lg:col-span-5">
          
          <div className="bg-white/80 border border-brand-pink-soft/40 rounded-3xl p-6 shadow-md sticky top-28 space-y-6">
            
            <h3 className="font-serif text-lg font-bold text-brand-purple-dark pb-3 border-b border-brand-pink-rose/15 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-pink-rose" />
              Your Selection ({cart.length})
            </h3>

            {/* Cart item elements in receipt format */}
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-4 items-center">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-brand-pink-light/30 shrink-0 border border-brand-pink-soft/30">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="font-sans font-bold text-xs text-brand-purple-dark truncate">
                      {item.product.name}
                    </h4>
                    <span className="text-[10px] font-sans text-brand-purple-dark/50 font-bold block">
                      Qty: {item.quantity} × Rs. {item.product.price.toLocaleString()}
                    </span>
                  </div>
                  <span className="font-sans font-bold text-xs text-brand-purple-dark">
                    Rs. {(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations Breakdown */}
            <div className="border-t border-dashed border-brand-pink-rose/25 pt-4 space-y-2 text-xs font-sans font-medium text-brand-purple-dark">
              
              <div className="flex justify-between">
                <span className="text-brand-purple-dark/60">Subtotal</span>
                <span>Rs. {cartSubtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-brand-purple-dark/60">Shipping (COD Flat Rate)</span>
                {shippingCost === 0 ? (
                  <span className="text-green-600 font-bold uppercase tracking-wider text-[10px]">
                    Free Shipping
                  </span>
                ) : (
                  <span>Rs. {shippingCost}</span>
                )}
              </div>

              {shippingCost > 0 && (
                <div className="bg-brand-pink-light/30 border border-brand-pink-soft/30 rounded-lg p-2.5 text-[10px] text-brand-purple-dark/70 text-center">
                  ✨ Add <span className="font-bold text-brand-pink-rose">Rs. {(4000 - cartSubtotal).toLocaleString()}</span> more to unlock <span className="font-bold text-green-600">FREE SHIPPING</span>!
                </div>
              )}

              <div className="border-t border-brand-pink-rose/15 pt-3 flex justify-between items-baseline">
                <span className="font-serif text-sm font-bold">Grand Total</span>
                <span className="font-sans text-xl font-bold text-brand-purple-dark">
                  Rs. {cartTotal.toLocaleString()}
                </span>
              </div>

            </div>

            {/* Trust Badges */}
            <div className="border-t border-brand-pink-rose/15 pt-4 space-y-2.5 text-[10px] text-brand-purple-dark/60 font-sans">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                <span>Genuine materials and handcraftsmanship certificate included.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                <span>3-day hassle free local replacement guarantee.</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
