import React from 'react';
import { Product } from '../types';
import { Heart, ShoppingCart, Sparkles, Star, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  key?: any;
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void;
  onBuyNow: (product: Product) => void;
  onWishlistToggle: (productId: string) => void;
  isWishlisted: boolean;
  onOpenDetails: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onBuyNow,
  onWishlistToggle,
  isWishlisted,
  onOpenDetails,
}: ProductCardProps) {
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-full relative group">
      
      {/* Sparkly Star Floating decor in corners on hover */}
      <div className="absolute top-3 left-3 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <Sparkles className="w-4 h-4 text-brand-pink-rose animate-spin" />
      </div>

      {/* Badges Overlay */}
      <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5 items-end">
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onWishlistToggle(product.id);
          }}
          className="p-2.5 rounded-full bg-white/90 hover:bg-white text-brand-purple-dark hover:text-brand-pink-rose shadow-md transition-all duration-300 transform active:scale-90"
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-300 hover:scale-110 ${
              isWishlisted ? 'fill-brand-pink-rose text-brand-pink-rose' : 'text-brand-purple-dark/70'
            }`}
          />
        </button>

        {/* Stock / Promotion Badges */}
        {isOutOfStock ? (
          <span className="bg-gray-500 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm font-sans">
            Sold Out
          </span>
        ) : product.stock <= 5 ? (
          <span className="bg-brand-pink-rose text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm font-sans animate-pulse">
            Only {product.stock} Left
          </span>
        ) : null}

        {product.isBestSeller && !isOutOfStock && (
          <span className="bg-brand-purple-dark text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm font-sans">
            Best Seller
          </span>
        )}

        {product.isNewArrival && !isOutOfStock && (
          <span className="bg-brand-pink-rose text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm font-sans">
            New Arrival
          </span>
        )}
      </div>

      {/* Image Pedestal Frame - Beautiful Artistic Arched Window Design */}
      <div 
        onClick={() => onOpenDetails(product)}
        className="aspect-[4/5] overflow-hidden bg-gradient-to-b from-brand-pink-light to-brand-pink-soft relative cursor-pointer rounded-t-full rounded-b-2xl mt-4 mx-4 border border-white/60 shadow-inner"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-brand-pink-rose/5 to-transparent z-10 pointer-events-none" />
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Quick View Cover Overlay */}
        <div className="absolute inset-0 bg-brand-purple-dark/15 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <span className="bg-white/95 text-brand-purple-dark text-[10px] font-sans font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            View Details
          </span>
        </div>
      </div>

      {/* Product Information Details */}
      <div className="p-4 md:p-5 flex flex-col flex-grow bg-white/40">
        
        {/* Category Label */}
        <span className="text-[10px] font-bold tracking-widest text-brand-pink-rose/90 uppercase font-sans mb-1 block">
          {product.category}
        </span>

        {/* Title */}
        <h3 
          onClick={() => onOpenDetails(product)}
          className="font-serif text-sm md:text-base font-extrabold text-brand-purple-dark hover:text-brand-pink-rose transition-colors cursor-pointer line-clamp-1 mb-1.5"
        >
          {product.name}
        </h3>

        {/* Stars review rating */}
        <div className="flex items-center gap-1 mb-2.5">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-brand-purple-dark/60 font-medium font-sans">
            ({product.reviewsCount})
          </span>
        </div>

        {/* Description Summary */}
        <p className="text-xs text-brand-purple-dark/70 font-medium line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>

        {/* Pricing tag */}
        <div className="flex justify-between items-baseline mb-4">
          <span className="text-xs text-brand-purple-dark/50 uppercase font-bold tracking-wider font-sans">
            Price
          </span>
          <span className="font-sans text-lg md:text-xl font-bold text-brand-purple-dark">
            Rs. {product.price.toLocaleString()}
          </span>
        </div>

        {/* Interactive CTA buttons: Add to Cart, Quick Checkout Buy */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          
          <button
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
            className={`w-full py-2.5 text-[10px] font-sans font-bold uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 border ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                : 'bg-white hover:bg-brand-pink-light/30 text-brand-purple-dark border-brand-pink-soft/60 hover:border-brand-pink-rose shadow-sm cursor-pointer'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>

          <button
            onClick={() => onBuyNow(product)}
            disabled={isOutOfStock}
            className={`w-full py-2.5 text-[10px] font-sans font-bold uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-1 shadow-sm ${
              isOutOfStock
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark hover:from-brand-purple-dark hover:to-brand-pink-rose text-white cursor-pointer hover:shadow-md'
            }`}
          >
            <span>Buy Now</span>
            <ArrowRight className="w-3 h-3" />
          </button>

        </div>

      </div>

    </div>
  );
}
