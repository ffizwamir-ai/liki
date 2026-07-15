import React, { useState } from 'react';
import { ViewType } from '../types';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, Phone, Mail, MapPin, Grid, HelpCircle, FileText, Lock } from 'lucide-react';

interface HeaderProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({
  currentView,
  setView,
  cartCount,
  wishlistCount,
  searchQuery,
  setSearchQuery,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop Bracelets' },
    { id: 'about', label: 'Our Story' },
    { id: 'faq', label: 'FAQs' },
    { id: 'contact', label: 'Get in Touch' },
  ];

  const handleNavClick = (viewId: string) => {
    setView(viewId as ViewType);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Bar - Pakistan Delivery Info & Phone Contact */}
      <div className="bg-gradient-to-r from-brand-pink-rose via-brand-purple-dark to-brand-pink-rose text-white px-4 py-2 text-xs md:text-sm font-sans tracking-widest text-center relative overflow-hidden flex flex-col md:flex-row justify-center items-center gap-1 md:gap-4 font-medium shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent animate-pulse pointer-events-none" />
        <span className="flex items-center gap-1.5 z-10">
          <Sparkles className="w-3.5 h-3.5 text-brand-pink-soft animate-spin" />
          DELIVERY AVAILABLE ALL OVER PAKISTAN (COD)
          <Sparkles className="w-3.5 h-3.5 text-brand-pink-soft animate-spin" />
        </span>
        <span className="hidden md:inline text-white/50">|</span>
        <span className="flex items-center gap-1.5 z-10">
          <Phone className="w-3.5 h-3.5 text-brand-pink-light" />
          Order Hotline: <a href="tel:03095590059" className="hover:underline">03095590059</a>
        </span>
      </div>

      {/* Main Luxury Navigation Bar */}
      <div className="glass-panel w-full border-b border-brand-pink-soft/30 px-4 md:px-8 py-3.5 flex justify-between items-center relative shadow-[0_4px_30px_rgba(255,133,161,0.03)]">
        
        {/* Floating background glowing ball */}
        <div className="absolute -top-12 left-1/3 w-32 h-32 bg-brand-pink-soft/20 rounded-full blur-3xl pointer-events-none animate-glow-pulse" />

        {/* Brand Logo & Name */}
        <div 
          onClick={() => setView('home')} 
          className="flex flex-col cursor-pointer group relative select-none"
        >
          <div className="flex items-center gap-1">
            <span className="font-serif text-2xl md:text-3xl font-extrabold tracking-wider text-brand-purple-dark group-hover:text-brand-pink-rose transition-colors duration-300">
              Luki
            </span>
            <span className="font-script text-3xl md:text-4xl text-brand-pink-rose group-hover:text-brand-purple-dark transition-colors duration-300 relative -top-0.5">
              Charms
            </span>
            <Sparkles className="w-4 h-4 text-brand-pink-rose animate-pulse-slow ml-0.5" />
          </div>
          <span className="text-[9px] md:text-[10px] tracking-[0.25em] font-sans font-semibold text-brand-purple-dark/60 -mt-1 uppercase text-center">
            Handmade Jewelry Boutique
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 font-sans font-medium text-xs md:text-sm tracking-wider uppercase text-brand-purple-dark/80">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative py-1.5 cursor-pointer hover:text-brand-pink-rose transition-colors duration-300 ${
                currentView === item.id 
                  ? 'text-brand-pink-rose font-bold after:scale-x-100' 
                  : 'after:scale-x-0'
              } after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-pink-rose after:transition-transform after:duration-300`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons: Search, Wishlist, Cart, Admin */}
        <div className="flex items-center gap-2 md:gap-4 relative z-10">
          {/* Elegant Search Bar */}
          <div className="relative flex items-center">
            {isSearchExpanded ? (
              <div className="flex items-center bg-white/90 border border-brand-pink-soft rounded-full px-3 py-1.5 shadow-sm animate-fade-in">
                <input
                  type="text"
                  placeholder="Search bracelets..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (currentView !== 'shop') setView('shop');
                  }}
                  className="w-36 md:w-56 bg-transparent border-none text-xs text-brand-purple-dark focus:outline-none focus:ring-0"
                  autoFocus
                />
                <button 
                  onClick={() => {
                    setIsSearchExpanded(false);
                    setSearchQuery('');
                  }}
                  className="text-brand-purple-dark/50 hover:text-brand-pink-rose"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchExpanded(true)}
                className="p-2 text-brand-purple-dark/80 hover:text-brand-pink-rose rounded-full hover:bg-brand-pink-light/50 transition-colors"
                title="Search Products"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={() => setView('wishlist')}
            className="p-2 text-brand-purple-dark/80 hover:text-brand-pink-rose rounded-full hover:bg-brand-pink-light/50 transition-colors relative"
            title="My Wishlist"
          >
            <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-brand-pink-rose text-brand-pink-rose' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-brand-pink-rose text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans animate-bounce shadow-sm">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={() => setView('cart')}
            className="p-2 text-brand-purple-dark/80 hover:text-brand-pink-rose rounded-full hover:bg-brand-pink-light/50 transition-colors relative"
            title="My Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-brand-purple-dark text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* Secure Admin Portal Shortcut */}
          <button
            onClick={() => setView(currentView === 'admin-dashboard' ? 'admin-dashboard' : 'admin-login')}
            className={`p-2 rounded-full transition-colors flex items-center gap-1 text-xs font-sans uppercase font-bold tracking-wider px-3 py-1.5 ${
              currentView === 'admin-dashboard' || currentView === 'admin-login'
                ? 'bg-brand-purple-dark text-white shadow-sm'
                : 'text-brand-purple-dark/60 hover:text-brand-purple-dark hover:bg-brand-lavender'
            }`}
            title="Admin Login Dashboard"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-brand-purple-dark/80 hover:text-brand-pink-rose rounded-full"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-brand-pink-soft/30 animate-fade-in absolute w-full left-0 z-50 py-4 shadow-xl px-6 flex flex-col gap-4">
          <div className="flex flex-col gap-3 font-sans font-medium text-sm tracking-wider uppercase text-brand-purple-dark">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left py-2 border-b border-brand-pink-light ${
                  currentView === item.id ? 'text-brand-pink-rose font-bold pl-2 border-l-2 border-l-brand-pink-rose' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Info Details in Mobile Menu */}
          <div className="mt-2 pt-4 border-t border-brand-pink-light text-xs text-brand-purple-dark/60 flex flex-col gap-2">
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-brand-pink-rose" /> Delivery Across Pakistan
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-brand-pink-rose" /> WhatsApp/Call: 03095590059
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-brand-pink-rose" /> lukizimeka@gmail.com
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
