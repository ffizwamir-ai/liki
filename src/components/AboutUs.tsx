import React from 'react';
import { Sparkles, Heart, Award, ShieldCheck } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-16 space-y-16">
      
      {/* Intro block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-1 bg-brand-pink-soft/50 text-brand-purple-dark text-[10px] font-sans font-bold tracking-widest px-3 py-1 rounded-full uppercase">
            <Heart className="w-3.5 h-3.5 text-brand-pink-rose fill-brand-pink-rose" />
            Our Story
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-brand-purple-dark leading-tight">
            Designed for Dreamers, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink-rose to-brand-purple-dark">
              Handcrafted in Pakistan
            </span>
          </h2>
          <p className="font-sans text-sm text-brand-purple-dark/70 font-medium leading-relaxed">
            Welcome to <strong>Luki Charms</strong>, where every single bracelet tells a tiny, sparkling story of love, artistry, and aesthetic dreams. What started as a passionate workspace hobby in Lahore has blossomed into a beloved premium jewelry brand, delivering joy and custom arm candy to fashion lovers across Pakistan.
          </p>
          <p className="font-sans text-sm text-brand-purple-dark/70 font-medium leading-relaxed">
            Each bead is hand-sorted, and each metallic charm is individually polished before assembly. We believe that true luxury lies in the details—which is why we use premium rose quartz crystals, high-shine silver spacers, AAA freshwater pearls, and tarnish-resistant alloys, ensuring your bracelet stays beautiful for years.
          </p>
        </div>

        {/* Right side mockup display */}
        <div className="md:col-span-5 relative flex justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-pink-soft/30 to-brand-purple-soft/30 rounded-full blur-3xl pointer-events-none animate-glow-pulse" />
          
          <div className="relative z-10 p-6 bg-white/70 backdrop-blur-md rounded-3xl border border-brand-pink-soft/40 shadow-xl max-w-[320px] text-center space-y-4">
            <span className="font-script text-4xl text-brand-pink-rose block">
              Luki Charms
            </span>
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-4 border-brand-pink-soft/50">
              <img
                src="/src/assets/images/cute_bracelet_1784099867759.jpg"
                alt="Aesthetic workspace"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[11px] text-brand-purple-dark/60 font-medium italic">
              "We assemble delicate charms that elevate daily styles into aesthetic statements."
            </p>
            <div className="text-xs font-bold text-brand-purple-dark font-sans uppercase tracking-widest">
              — Founder, Luki Charms
            </div>
          </div>
        </div>
      </div>

      {/* Trust Values list */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-brand-pink-rose/15">
        <div className="bg-white border border-brand-pink-soft/30 rounded-2xl p-5 text-center space-y-3">
          <div className="p-3 bg-brand-pink-light rounded-full text-brand-pink-rose w-12 h-12 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6 text-brand-pink-rose animate-spin" />
          </div>
          <h3 className="font-serif text-base font-bold text-brand-purple-dark">100% Original Designs</h3>
          <p className="text-xs text-brand-purple-dark/70 font-medium leading-relaxed">
            All bracelets are entirely original creations, meticulously compiled by our Lahore artists with high-grade components.
          </p>
        </div>

        <div className="bg-white border border-brand-pink-soft/30 rounded-2xl p-5 text-center space-y-3">
          <div className="p-3 bg-brand-pink-light rounded-full text-brand-pink-rose w-12 h-12 flex items-center justify-center mx-auto">
            <Award className="w-6 h-6 text-brand-pink-rose" />
          </div>
          <h3 className="font-serif text-base font-bold text-brand-purple-dark">Premium Durability</h3>
          <p className="text-xs text-brand-purple-dark/70 font-medium leading-relaxed">
            Using ultra-tough double-bound silicone cords and tarnish-resistant silver alloys, our pieces stand up beautifully to daily wear.
          </p>
        </div>

        <div className="bg-white border border-brand-pink-soft/30 rounded-2xl p-5 text-center space-y-3">
          <div className="p-3 bg-brand-pink-light rounded-full text-brand-pink-rose w-12 h-12 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6 text-brand-pink-rose" />
          </div>
          <h3 className="font-serif text-base font-bold text-brand-purple-dark">Bespoke Pakistan Delivery</h3>
          <p className="text-xs text-brand-purple-dark/70 font-medium leading-relaxed">
            We package each creation in a gorgeous keepsake pink drawer box, dispatched safely with reliable local couriers.
          </p>
        </div>
      </div>

    </div>
  );
}
