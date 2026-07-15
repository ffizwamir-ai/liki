import React from 'react';
import { ViewType } from '../types';
import { Mail, Phone, MapPin, Sparkles, Heart, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  setView: (view: ViewType) => void;
}

export default function Footer({ setView }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-purple-dark text-white font-sans mt-20 relative overflow-hidden">
      
      {/* Sparkles top glow overlay */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-pink-rose via-brand-pink-soft to-brand-pink-rose" />
      <div className="absolute top-10 left-1/3 w-96 h-96 bg-brand-pink-rose/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative z-10">
        
        {/* Brand Column (4 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-1 cursor-pointer" onClick={() => setView('home')}>
            <span className="font-serif text-2xl md:text-3xl font-extrabold tracking-wider text-brand-pink-light">
              Luki
            </span>
            <span className="font-script text-3xl md:text-4xl text-brand-pink-soft relative -top-0.5">
              Charms
            </span>
            <Sparkles className="w-4 h-4 text-brand-pink-soft animate-spin ml-0.5" />
          </div>
          <p className="text-xs md:text-sm text-brand-pink-light/70 font-medium leading-relaxed max-w-sm">
            Handcrafting dreamy, elegant, and aesthetic charm bracelets designed to spark joy. Combining precious pink quartz crystals, iridescent elements, and classic pearls.
          </p>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-pink-soft uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full w-fit">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>Delivery Across Pakistan</span>
          </div>
        </div>

        {/* Quick Links Column (3 cols) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-serif text-sm font-bold tracking-widest uppercase text-brand-pink-soft">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs md:text-sm font-medium text-brand-pink-light/80">
            <li>
              <button onClick={() => setView('shop')} className="hover:text-brand-pink-soft transition-colors cursor-pointer">
                Shop Beaded Bracelets
              </button>
            </li>
            <li>
              <button onClick={() => setView('about')} className="hover:text-brand-pink-soft transition-colors cursor-pointer">
                Our Handmade Story
              </button>
            </li>
            <li>
              <button onClick={() => setView('faq')} className="hover:text-brand-pink-soft transition-colors cursor-pointer">
                FAQs & Caring Guides
              </button>
            </li>
            <li>
              <button onClick={() => setView('contact')} className="hover:text-brand-pink-soft transition-colors cursor-pointer">
                Contact Customer Support
              </button>
            </li>
          </ul>
        </div>

        {/* Brand Contact details Column (4 cols) */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-serif text-sm font-bold tracking-widest uppercase text-brand-pink-soft">
            Support Desk
          </h4>
          <ul className="space-y-3 text-xs md:text-sm font-medium text-brand-pink-light/80">
            <li className="flex gap-2.5 items-start">
              <Phone className="w-4 h-4 text-brand-pink-soft shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold text-brand-pink-soft uppercase tracking-wider">Order / WhatsApp Hotline</span>
                <a href="tel:03095590059" className="text-sm font-bold hover:underline">03095590059</a>
              </div>
            </li>
            <li className="flex gap-2.5 items-start">
              <Mail className="w-4 h-4 text-brand-pink-soft shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold text-brand-pink-soft uppercase tracking-wider">Email Correspondence</span>
                <a href="mailto:lukizimeka@gmail.com" className="text-sm font-bold hover:underline">lukizimeka@gmail.com</a>
              </div>
            </li>
            <li className="flex gap-2.5 items-start">
              <MapPin className="w-4 h-4 text-brand-pink-soft shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold text-brand-pink-soft uppercase tracking-wider">Workshop Headquarters</span>
                <p className="text-xs">Lahore, Pakistan</p>
              </div>
            </li>
          </ul>

          {/* Social icons row */}
          <div className="flex gap-3 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 hover:bg-white/20 text-brand-pink-light hover:text-brand-pink-soft rounded-lg transition-all" title="Instagram Profile">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 hover:bg-white/20 text-brand-pink-light hover:text-brand-pink-soft rounded-lg transition-all" title="Facebook Page">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* Copy-right banner and footer credits */}
      <div className="border-t border-white/10 py-6 px-4 text-center text-[10px] md:text-xs text-brand-pink-light/50 font-medium font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <p>© {currentYear} Luki Charms. All Rights Reserved. Handmade with love in Lahore, Pakistan.</p>
          <p className="flex items-center gap-1 justify-center">
            Designed for <span>Luki Charms Sisterhood</span> <Heart className="w-3.5 h-3.5 text-brand-pink-rose fill-brand-pink-rose animate-pulse" />
          </p>
        </div>
      </div>

    </footer>
  );
}
