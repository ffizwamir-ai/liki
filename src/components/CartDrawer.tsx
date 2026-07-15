import React from 'react';
import { CartItem, Product } from '../types';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, Sparkles } from 'lucide-react';

interface CartDrawerProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onClose: () => void;
}

export default function CartDrawer({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onClose,
}: CartDrawerProps) {
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = subtotal >= 4000 ? 0 : 200;
  const total = subtotal + shippingCost;

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
      
      {/* Title */}
      <div className="border-b border-brand-pink-soft/30 pb-4 mb-8 flex justify-between items-center">
        <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-purple-dark flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-brand-pink-rose" />
          Your Shopping Bag ({cart.length})
        </h2>
        <button
          onClick={onClose}
          className="text-xs font-sans font-bold text-brand-purple-dark/60 hover:text-brand-pink-rose uppercase tracking-widest cursor-pointer"
        >
          Keep Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white/40 border border-brand-pink-soft/20 rounded-3xl p-8 max-w-xl mx-auto space-y-4">
          <div className="inline-flex p-4 bg-brand-pink-light rounded-full text-brand-pink-rose animate-bounce">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-xl font-bold text-brand-purple-dark">Your Bag is Empty</h3>
          <p className="text-xs text-brand-purple-dark/70 font-medium max-w-sm mx-auto leading-relaxed">
            It looks like you haven’t added any of our cute handmade bracelets to your bag yet. Start browsing to find your perfect arm candy!
          </p>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark hover:from-brand-purple-dark hover:to-brand-pink-rose text-white text-xs font-sans font-bold uppercase tracking-widest rounded-full shadow transition-all duration-300 cursor-pointer"
          >
            Go Shop Bracelets
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white/80 border border-brand-pink-soft/20 rounded-2xl p-4 md:p-5 flex gap-4 md:gap-6 items-center shadow-sm hover:border-brand-pink-rose/40 transition-colors"
              >
                {/* Product image */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-brand-pink-light/30 shrink-0 border border-brand-pink-soft/30">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info and Quantity counters */}
                <div className="flex-grow min-w-0">
                  <span className="text-[9px] font-bold tracking-widest text-brand-pink-rose uppercase block font-sans">
                    {item.product.category}
                  </span>
                  <h4 className="font-serif text-sm md:text-base font-bold text-brand-purple-dark truncate mb-1">
                    {item.product.name}
                  </h4>
                  <span className="font-sans text-xs font-bold text-brand-purple-dark/80 block mb-3">
                    Rs. {item.product.price.toLocaleString()}
                  </span>

                  {/* Quantity adjustment */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-brand-pink-soft/40 rounded-lg bg-white p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-brand-pink-light rounded-md text-brand-purple-dark hover:text-brand-pink-rose cursor-pointer transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 font-sans font-bold text-xs text-brand-purple-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-brand-pink-light rounded-md text-brand-purple-dark hover:text-brand-pink-rose cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-brand-purple-dark/40 hover:text-red-500 transition-colors flex items-center gap-1.5 text-xs font-sans font-medium"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                </div>

                {/* Final Cost calculation */}
                <div className="text-right shrink-0">
                  <span className="font-sans font-extrabold text-sm md:text-base text-brand-purple-dark block">
                    Rs. {(item.product.price * item.quantity).toLocaleString()}
                  </span>
                  <span className="text-[10px] text-brand-purple-dark/40 font-sans font-bold">
                    ({item.quantity} pieces)
                  </span>
                </div>

              </div>
            ))}
          </div>

          {/* Right: Summary Box with Checkout Trigger */}
          <div className="lg:col-span-4 bg-white/90 border border-brand-pink-soft/30 rounded-3xl p-6 shadow-md space-y-6">
            <h3 className="font-serif text-lg font-bold text-brand-purple-dark pb-3 border-b border-brand-pink-rose/15">
              Order Summary
            </h3>

            <div className="space-y-3.5 text-xs font-sans font-medium text-brand-purple-dark">
              
              <div className="flex justify-between">
                <span className="text-brand-purple-dark/60">Subtotal</span>
                <span className="font-bold">Rs. {subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-brand-purple-dark/60">Shipping (Flat Rate)</span>
                {shippingCost === 0 ? (
                  <span className="text-green-600 font-bold uppercase tracking-wider text-[10px]">
                    Free Shipping
                  </span>
                ) : (
                  <span>Rs. {shippingCost}</span>
                )}
              </div>

              {shippingCost > 0 ? (
                <div className="bg-brand-pink-light/40 border border-brand-pink-soft/30 rounded-xl p-3 text-[10px] text-brand-purple-dark/70 text-center leading-relaxed">
                  ✨ Add <span className="font-bold text-brand-pink-rose">Rs. {(4000 - subtotal).toLocaleString()}</span> more to enjoy <span className="font-bold text-green-600">FREE SHIPPING</span> in Pakistan!
                </div>
              ) : (
                <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 text-[10px] text-center font-bold uppercase tracking-wider flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-green-500 animate-spin" />
                  Your shipping is 100% free!
                </div>
              )}

              <div className="border-t border-brand-pink-rose/15 pt-3 flex justify-between items-baseline">
                <span className="font-serif text-sm font-bold">Total Amount</span>
                <span className="font-sans text-xl font-bold text-brand-purple-dark">
                  Rs. {total.toLocaleString()}
                </span>
              </div>

            </div>

            <button
              onClick={onCheckout}
              className="w-full py-3.5 bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark hover:from-brand-purple-dark hover:to-brand-pink-rose text-white font-sans font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="w-full py-3 bg-brand-pink-light/50 hover:bg-brand-pink-soft text-brand-purple-dark hover:text-brand-pink-rose font-sans font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer text-center block"
            >
              Add More Bracelets
            </button>

          </div>

        </div>
      )}

    </div>
  );
}
