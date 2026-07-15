import React, { useState } from 'react';
import { Product, CustomerReview } from '../types';
import { X, Star, ShoppingCart, Sparkles, MessageSquare, Plus, Minus, Send, Check } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  reviews: CustomerReview[];
  onAddReview: (productId: string, rating: number, reviewerName: string, comment: string) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  reviews,
  onAddReview,
}: ProductDetailModalProps) {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [newReviewer, setNewReviewer] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const productReviews = reviews.filter((r) => r.productId === product.id && r.approved);
  const isOutOfStock = product.stock <= 0;

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewer.trim() || !newComment.trim()) return;

    onAddReview(product.id, newRating, newReviewer, newComment);
    setReviewSubmitted(true);
    setNewReviewer('');
    setNewComment('');
    setNewRating(5);
    setTimeout(() => {
      setReviewSubmitted(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-purple-dark/40 backdrop-blur-md flex items-center justify-center p-4">
      
      {/* Container Frame */}
      <div className="relative bg-white/95 backdrop-blur-2xl rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[0_25px_50px_-12px_rgba(255,133,161,0.25)] border border-brand-pink-soft/40 flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-brand-pink-light hover:bg-brand-pink-soft text-brand-purple-dark hover:text-brand-pink-rose transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
          
          {/* Left: Product Image on velvet cushion mock */}
          <div className="flex flex-col gap-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-brand-pink-light/30 border border-brand-pink-soft/30 relative">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-brand-pink-rose text-white text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow">
                100% Handcrafted
              </div>
            </div>

            {/* Spec / Details list */}
            {product.details && product.details.length > 0 && (
              <div className="bg-brand-pink-light/40 border border-brand-pink-soft/20 rounded-2xl p-4">
                <span className="font-sans font-bold text-xs uppercase text-brand-purple-dark tracking-widest block mb-2.5">
                  Handmade Quality Details
                </span>
                <ul className="space-y-1.5">
                  {product.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs text-brand-purple-dark/80 font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-brand-pink-rose shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Info and Interactive Purchase & Review controls */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-brand-pink-rose uppercase font-sans">
                {product.category}
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-purple-dark mt-1.5 mb-2">
                {product.name}
              </h2>

              {/* Stars & rating review */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-brand-purple-dark/80 font-bold font-sans">
                  {product.rating} / 5.0
                </span>
                <span className="text-xs text-brand-purple-dark/40 font-sans">
                  ({productReviews.length} Verified Reviews)
                </span>
              </div>

              {/* Price in PKR */}
              <div className="bg-brand-pink-light/50 border border-brand-pink-soft/30 rounded-2xl p-4 mb-6 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] text-brand-purple-dark/50 uppercase tracking-widest font-sans font-bold">
                    Retail Price (PKR)
                  </span>
                  <span className="font-sans text-2xl font-bold text-brand-purple-dark">
                    Rs. {product.price.toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-brand-purple-dark/50 uppercase tracking-widest font-sans font-bold block">
                    Stock Available
                  </span>
                  <span className={`text-xs font-bold font-sans ${isOutOfStock ? 'text-red-500 animate-pulse' : 'text-brand-purple-dark'}`}>
                    {isOutOfStock ? 'Out Of Stock' : `${product.stock} pieces in stock`}
                  </span>
                </div>
              </div>

              <p className="text-sm text-brand-purple-dark/80 font-medium leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Quantity selector & Add to Cart */}
              {!isOutOfStock && (
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
                  <div className="flex items-center border border-brand-pink-soft/50 rounded-xl bg-white p-1">
                    <button
                      onClick={handleDecrement}
                      className="p-2 hover:bg-brand-pink-light rounded-lg text-brand-purple-dark hover:text-brand-pink-rose transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-sans font-bold text-sm text-brand-purple-dark">
                      {quantity}
                    </span>
                    <button
                      onClick={handleIncrement}
                      className="p-2 hover:bg-brand-pink-light rounded-lg text-brand-purple-dark hover:text-brand-pink-rose transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(product, quantity);
                      onClose();
                    }}
                    className="w-full sm:flex-grow py-3 px-6 bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark hover:from-brand-purple-dark hover:to-brand-pink-rose text-white font-sans font-bold text-xs uppercase tracking-widest rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add {quantity} to Shopping Bag</span>
                  </button>
                </div>
              )}
            </div>

            {/* Delivery Alert Indicator */}
            <div className="border-t border-brand-pink-rose/15 pt-4 text-xs text-brand-purple-dark/60 font-medium flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink-rose opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-pink-rose"></span>
              </span>
              <span>Fast Cash on Delivery across Karachi, Lahore, Islamabad & All Pakistan cities.</span>
            </div>

          </div>

        </div>

        {/* Bottom Section: Customer Reviews list and Post Review Form */}
        <div className="bg-brand-lavender/30 border-t border-brand-pink-soft/30 p-6 md:p-8 flex flex-col md:flex-row gap-8">
          
          {/* List of reviews */}
          <div className="w-full md:w-3/5 space-y-4">
            <h3 className="font-serif text-lg font-bold text-brand-purple-dark flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-pink-rose" />
              Customer Feedbacks ({productReviews.length})
            </h3>

            {productReviews.length === 0 ? (
              <div className="bg-white/50 border border-dashed border-brand-pink-soft/50 rounded-2xl p-8 text-center">
                <span className="text-xs text-brand-purple-dark/50 font-medium font-sans">
                  No verified reviews for this bracelet yet. Be the first to tell us your feedback!
                </span>
              </div>
            ) : (
              <div className="max-h-[300px] overflow-y-auto space-y-3 pr-2">
                {productReviews.map((review) => (
                  <div key={review.id} className="bg-white border border-brand-pink-soft/20 rounded-2xl p-4 shadow-sm">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-sans font-bold text-xs text-brand-purple-dark">
                        {review.reviewerName}
                      </span>
                      <span className="text-[10px] font-sans text-brand-purple-dark/40 font-semibold">
                        {review.date}
                      </span>
                    </div>
                    <div className="flex text-amber-400 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < review.rating ? 'fill-amber-400' : 'text-gray-100'}`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-brand-purple-dark/80 font-medium leading-relaxed italic">
                      "{review.comment}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit review form */}
          <div className="w-full md:w-2/5">
            <div className="bg-white/80 border border-brand-pink-soft/40 rounded-2xl p-5 shadow-sm">
              <h4 className="font-sans font-bold text-xs uppercase text-brand-purple-dark tracking-widest mb-3 block">
                Share Your Love ✨
              </h4>

              {reviewSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center text-green-700 space-y-2 animate-fade-in">
                  <div className="inline-flex p-2 bg-green-100 rounded-full text-green-600">
                    <Check className="w-5 h-5" />
                  </div>
                  <h5 className="text-xs font-sans font-bold uppercase tracking-wider">Review Submitted!</h5>
                  <p className="text-[11px]">Thank you, your review has been received and will be live after admin moderation.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Saira Shah"
                      value={newReviewer}
                      onChange={(e) => setNewReviewer(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-brand-pink-soft/50 bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose focus:ring-1 focus:ring-brand-pink-rose"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1">
                      Your Rating
                    </label>
                    <div className="flex gap-1.5 items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-5 h-5 ${star <= newRating ? 'fill-amber-400' : 'text-gray-200'}`} />
                        </button>
                      ))}
                      <span className="text-xs text-brand-purple-dark/50 ml-1">
                        {newRating} / 5
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1">
                      Your Review
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Loved the bracelet? Tell the brand or others about your experience..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-brand-pink-soft/50 bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose focus:ring-1 focus:ring-brand-pink-rose"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-brand-purple-dark hover:bg-brand-pink-rose text-white font-sans font-bold text-[10px] uppercase tracking-widest rounded-xl shadow transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3 h-3" />
                    <span>Submit Review</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
