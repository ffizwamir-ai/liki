import React from 'react';
import { Sparkles, ArrowRight, Heart, Gift, ShieldCheck, Truck } from 'lucide-react';
import { ViewType } from '../types';

interface HeroProps {
  setView: (view: ViewType) => void;
  featuredProductImage: string;
}

export default function Hero({ setView, featuredProductImage }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-12 md:py-20 lg:py-28 px-4 md:px-8 bg-gradient-to-br from-brand-pink-light via-brand-lavender to-brand-pink-soft">
      
      {/* Absolute Decorative Shimmer Floating Balls */}
      <div className="absolute top-12 left-10 w-48 h-48 bg-brand-pink-soft/30 rounded-full blur-3xl pointer-events-none animate-glow-pulse" />
      <div className="absolute bottom-10 right-20 w-72 h-72 bg-brand-purple-soft/30 rounded-full blur-3xl pointer-events-none animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Exquisite Floating Hearts & Sparks */}
      <div className="absolute top-1/4 left-[8%] text-brand-pink-rose/40 animate-float-slow pointer-events-none">
        <Heart className="w-8 h-8 fill-brand-pink-rose/20 text-brand-pink-rose" />
      </div>
      <div className="absolute bottom-1/4 right-[10%] text-brand-purple-dark/30 animate-float-delayed pointer-events-none">
        <Sparkles className="w-10 h-10 animate-spin text-brand-purple-dark" />
      </div>
      <div className="absolute top-20 right-1/4 text-brand-pink-rose/50 animate-sparkle-1 pointer-events-none">
        <Sparkles className="w-6 h-6 text-brand-pink-rose" />
      </div>
      <div className="absolute bottom-12 left-1/4 text-brand-purple-soft/60 animate-sparkle-3 pointer-events-none">
        <Heart className="w-6 h-6 fill-brand-purple-soft/30 text-brand-purple-soft" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Elegant Brand Intro & Premium CTA */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 md:space-y-8">
          
          {/* Sparkly Elegant Mini Banner */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-pink-soft/40 border border-brand-pink-rose/20 text-brand-purple-dark text-xs font-semibold tracking-wider uppercase animate-bounce shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink-rose animate-spin" />
            <span>Exquisite Handcrafted Charms</span>
            <Sparkles className="w-3.5 h-3.5 text-brand-pink-rose animate-spin" />
          </div>

          {/* Majestic Hero Typography */}
          <div className="space-y-3">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold text-brand-purple-dark leading-[1.1] tracking-tight">
              Handcrafted <br />
              <span className="italic font-light opacity-95 text-transparent bg-clip-text bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark">
                Boutique Elegance
              </span>
            </h1>
            <p className="font-sans text-sm md:text-base text-brand-purple-dark/70 font-medium max-w-xl leading-relaxed mx-auto lg:mx-0">
              Discover a magical realm of premium pink crystals, sparkling butterflies, celestial stars, and genuine freshwater pearls. At <span className="text-brand-pink-rose font-bold">Luki Charms</span>, we handcraft delicate arm candy designed to glow up your signature aesthetic.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => setView('shop')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark hover:from-brand-purple-dark hover:to-brand-pink-rose text-white font-sans font-bold text-sm uppercase tracking-widest rounded-full shadow-[0_10px_25px_-5px_rgba(255,133,161,0.4)] hover:shadow-[0_15px_30px_rgba(126,34,206,0.3)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Explore Boutique</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => {
                const element = document.getElementById('new-arrivals-section');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setView('shop');
                }
              }}
              className="w-full sm:w-auto px-8 py-4 bg-white/75 hover:bg-white text-brand-purple-dark border border-brand-pink-soft font-sans font-bold text-sm uppercase tracking-widest rounded-full hover:shadow-md transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>View New Arrivals</span>
            </button>
          </div>

          {/* Micro Value Propositions */}
          <div className="grid grid-cols-3 gap-2 md:gap-6 pt-4 border-t border-brand-pink-rose/15 w-full">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="p-2 bg-white rounded-full shadow-sm text-brand-pink-rose mb-2">
                <Truck className="w-4 h-4" />
              </span>
              <span className="font-sans font-bold text-[10px] md:text-xs text-brand-purple-dark uppercase tracking-wider block">
                Pakistan Wide
              </span>
              <span className="font-sans text-[9px] md:text-[10px] text-brand-purple-dark/50 block">
                Cash On Delivery
              </span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="p-2 bg-white rounded-full shadow-sm text-brand-pink-rose mb-2">
                <Gift className="w-4 h-4" />
              </span>
              <span className="font-sans font-bold text-[10px] md:text-xs text-brand-purple-dark uppercase tracking-wider block">
                Luxury Packing
              </span>
              <span className="font-sans text-[9px] md:text-[10px] text-brand-purple-dark/50 block">
                Premium Gift Box
              </span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="p-2 bg-white rounded-full shadow-sm text-brand-pink-rose mb-2">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <span className="font-sans font-bold text-[10px] md:text-xs text-brand-purple-dark uppercase tracking-wider block">
                100% Handmade
              </span>
              <span className="font-sans text-[9px] md:text-[10px] text-brand-purple-dark/50 block">
                By Local Artisans
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Stunning Luxury Floating Pedestal Image Showcase */}
        <div className="lg:col-span-5 flex justify-center relative">
          
          {/* Pedestal Back Plate Glow circles */}
          <div className="absolute w-72 h-72 rounded-full border border-brand-pink-rose/20 animate-spin-slow pointer-events-none" />
          <div className="absolute w-80 h-80 rounded-full border border-dashed border-brand-purple-dark/10 pointer-events-none" />

          {/* Majestic Hero Product Card Frame - Beautiful Arched Boutique Design */}
          <div className="relative z-10 w-full max-w-[340px] md:max-w-[380px] aspect-[4/5] rounded-t-full rounded-b-[40px] overflow-hidden shadow-[0_25px_60px_-15px_rgba(75,44,94,0.3)] border-4 border-white/90 bg-gradient-to-b from-brand-pink-light to-brand-pink-soft/80 backdrop-blur-md animate-float-slow transform group">
            
            {/* Custom glowing tag */}
            <div className="absolute top-6 right-6 z-20 bg-brand-purple-dark text-white text-[10px] font-sans font-bold tracking-widest px-3 py-1 rounded-full uppercase shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-brand-pink-soft animate-spin" />
              Best Seller
            </div>

            {/* Glowing sparkle dots overlaid on product */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-purple-dark/50 via-transparent to-transparent z-10 pointer-events-none" />
            
            {/* Featured Image */}
            <img
              src={featuredProductImage}
              alt="Luki Charms Signature Pink Crystal Handmade Bracelet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out rounded-t-full"
            />

            {/* Card Content Footer Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-5 z-20 text-white flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold tracking-wide">
                Pink Blossom Aura
              </span>
              <span className="font-sans text-xs text-brand-pink-light/90">
                Signature Rose Quartz & Sparkle Charms
              </span>
              <div className="flex justify-between items-center mt-2.5 pt-2.5 border-t border-white/20">
                <span className="font-sans text-lg font-bold text-brand-pink-soft">
                  Rs. 2,450
                </span>
                <button
                  onClick={() => setView('shop')}
                  className="bg-brand-pink-rose hover:bg-white hover:text-brand-purple-dark text-white text-[10px] font-bold tracking-wider uppercase px-4 py-1.5 rounded-full shadow-md transition-all duration-300 cursor-pointer"
                >
                  Buy Now
                </button>
              </div>
            </div>

          </div>

          {/* Floating Micro-Badge */}
          <div className="absolute -bottom-4 -left-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-brand-pink-soft/50 flex items-center gap-2 animate-float-delayed">
            <div className="bg-brand-pink-rose/15 p-1.5 rounded-xl text-brand-pink-rose">
              <Heart className="w-4 h-4 fill-brand-pink-rose" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-brand-purple-dark/50 font-sans font-bold uppercase tracking-wider">
                Sonia M.
              </span>
              <span className="text-xs text-brand-purple-dark font-bold">
                "So aesthetic & dreamy! ✨"
              </span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
