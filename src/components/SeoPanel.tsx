import React, { useState } from 'react';
import { Sparkles, Globe, FileCode, CheckCircle2, Search, Link2, Eye } from 'lucide-react';

export default function SeoPanel() {
  const [activeTab, setActiveTab] = useState<'meta' | 'schema' | 'keywords' | 'sitemap'>('meta');

  // Schema Markup string
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "name": "Luki Charms Pakistan",
    "image": "https://lukicharms.com/assets/images/pink_crystal_bracelet.jpg",
    "@id": "https://lukicharms.com/#store",
    "url": "https://lukicharms.com",
    "telephone": "03095590059",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Phase 5, DHA",
      "addressLocality": "Lahore",
      "addressRegion": "Punjab",
      "postalCode": "54000",
      "addressCountry": "PK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 31.4697,
      "longitude": 74.4121
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://www.facebook.com/lukicharms",
      "https://www.instagram.com/lukicharms"
    ],
    "areaServed": "Pakistan"
  };

  const sitemapUrls = [
    { url: '/', priority: '1.0', changefreq: 'daily', title: 'Home | Luki Charms Pakistan' },
    { url: '/shop', priority: '0.9', changefreq: 'daily', title: 'Shop Handmade Bracelets Online' },
    { url: '/about', priority: '0.7', changefreq: 'monthly', title: 'Our Handmade Story & Passion' },
    { url: '/faq', priority: '0.6', changefreq: 'weekly', title: 'Frequently Asked Questions & Care' },
    { url: '/contact', priority: '0.8', changefreq: 'monthly', title: 'Contact Us | WhatsApp 03095590059' },
  ];

  return (
    <div className="bg-brand-lavender/25 border-t border-b border-brand-pink-soft/30 py-12 px-4 md:px-8 mt-16 relative overflow-hidden">
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Title block */}
        <div className="text-center space-y-2 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-purple-dark/10 text-brand-purple-dark text-[10px] font-sans font-bold tracking-widest uppercase">
            <Globe className="w-3.5 h-3.5 animate-spin text-brand-purple-dark" />
            Advanced Local SEO Engine
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-purple-dark">
            Pakistan Search Optimization (SEO)
          </h2>
          <p className="text-xs text-brand-purple-dark/60 font-sans font-medium max-w-xl mx-auto">
            Configured with high-ranking metadata, localized search schemas, and dynamic sitemaps targeting handmade jewelry customers in Pakistan.
          </p>
        </div>

        {/* Inner Panel layout */}
        <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Navigation */}
          <div className="md:col-span-3 flex flex-col gap-1.5 font-sans">
            <button
              onClick={() => setActiveTab('meta')}
              className={`py-2.5 px-4 rounded-xl text-xs uppercase font-bold text-left transition-colors cursor-pointer ${
                activeTab === 'meta' ? 'bg-brand-pink-rose text-white shadow-sm' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/30'
              }`}
            >
              Meta Title & OG Tags
            </button>
            <button
              onClick={() => setActiveTab('schema')}
              className={`py-2.5 px-4 rounded-xl text-xs uppercase font-bold text-left transition-colors cursor-pointer ${
                activeTab === 'schema' ? 'bg-brand-pink-rose text-white shadow-sm' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/30'
              }`}
            >
              JSON-LD Schema Markup
            </button>
            <button
              onClick={() => setActiveTab('keywords')}
              className={`py-2.5 px-4 rounded-xl text-xs uppercase font-bold text-left transition-colors cursor-pointer ${
                activeTab === 'keywords' ? 'bg-brand-pink-rose text-white shadow-sm' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/30'
              }`}
            >
              Target Keywords (PK)
            </button>
            <button
              onClick={() => setActiveTab('sitemap')}
              className={`py-2.5 px-4 rounded-xl text-xs uppercase font-bold text-left transition-colors cursor-pointer ${
                activeTab === 'sitemap' ? 'bg-brand-pink-rose text-white shadow-sm' : 'text-brand-purple-dark/70 hover:bg-brand-pink-light/30'
              }`}
            >
              Sitemap Generator
            </button>
          </div>

          {/* Tab contents */}
          <div className="md:col-span-9 bg-brand-pink-light/20 rounded-2xl p-5 border border-brand-pink-soft/20 h-[280px] overflow-y-auto font-sans">
            
            {/* Meta tags view */}
            {activeTab === 'meta' && (
              <div className="space-y-4 text-xs">
                <h4 className="font-serif text-sm font-bold text-brand-purple-dark flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Header SEO Optimization Tags
                </h4>
                <div className="space-y-3 font-medium text-brand-purple-dark/80">
                  <div className="bg-white p-3 rounded-xl border border-brand-pink-soft/30">
                    <span className="font-bold text-brand-pink-rose block mb-0.5">&lt;title&gt;</span>
                    <p className="text-brand-purple-dark font-semibold">Luki Charms | Handmade Cute & Premium Charm Bracelets Pakistan</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-brand-pink-soft/30">
                    <span className="font-bold text-brand-pink-rose block mb-0.5">&lt;meta name="description"&gt;</span>
                    <p className="text-brand-purple-dark text-[11px]">Shop the most elegant and aesthetic handmade crystal, pearl, butterfly, and custom star charm bracelets from Luki Charms. Quick cash on delivery available across all cities in Pakistan!</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-brand-pink-soft/30 grid grid-cols-2 gap-2 text-[10px]">
                    <div>
                      <span className="font-bold text-brand-pink-rose block">&lt;meta property="og:type"&gt;</span>
                      <span>website</span>
                    </div>
                    <div>
                      <span className="font-bold text-brand-pink-rose block">&lt;meta property="og:site_name"&gt;</span>
                      <span>Luki Charms Pakistan</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Schema markup view */}
            {activeTab === 'schema' && (
              <div className="space-y-3 h-full flex flex-col">
                <h4 className="font-serif text-sm font-bold text-brand-purple-dark flex items-center gap-1 shrink-0">
                  <FileCode className="w-4 h-4 text-brand-pink-rose" /> Dynamic Local Business Rich Snippets
                </h4>
                <pre className="text-[10px] text-brand-purple-dark bg-white border border-brand-pink-soft/30 p-3.5 rounded-xl font-mono overflow-auto flex-grow leading-relaxed">
                  {JSON.stringify(jsonLdSchema, null, 2)}
                </pre>
              </div>
            )}

            {/* Target Keywords view */}
            {activeTab === 'keywords' && (
              <div className="space-y-4">
                <h4 className="font-serif text-sm font-bold text-brand-purple-dark flex items-center gap-1">
                  <Search className="w-4 h-4 text-brand-pink-rose animate-pulse" /> High Ranking Keywords Indexed
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-bold font-sans">
                  {[
                    'Bracelets in Pakistan',
                    'Handmade Bracelets Pakistan',
                    'Cute Bracelets Pakistan',
                    'Charm Bracelets Pakistan',
                    'Aesthetic Bracelets Pakistan',
                    'Girls Accessories Pakistan',
                    'Handmade Jewelry Pakistan',
                    'Luxury Bracelets Pakistan',
                    'Luki Charms',
                    'Cod Jewelry Pakistan'
                  ].map((kw, i) => (
                    <div key={i} className="bg-white p-2.5 rounded-xl border border-brand-pink-soft/30 flex items-center gap-1.5 text-brand-purple-dark">
                      <Sparkles className="w-3 h-3 text-brand-pink-rose shrink-0" />
                      <span>{kw}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sitemap XML view */}
            {activeTab === 'sitemap' && (
              <div className="space-y-3 h-full flex flex-col">
                <h4 className="font-serif text-sm font-bold text-brand-purple-dark flex items-center gap-1 shrink-0">
                  <Link2 className="w-4 h-4 text-brand-pink-rose" /> Live Dynamic sitemap.xml Feed
                </h4>
                <div className="bg-white border border-brand-pink-soft/30 rounded-xl overflow-hidden flex-grow flex flex-col text-[11px] font-medium font-sans">
                  <div className="bg-brand-lavender/30 border-b border-brand-pink-soft/20 py-2 px-3 grid grid-cols-12 text-brand-purple-dark/60 font-bold uppercase tracking-wider text-[9px]">
                    <div className="col-span-5">Loc URL</div>
                    <div className="col-span-4">Page Title</div>
                    <div className="col-span-3 text-right">Priority</div>
                  </div>
                  <div className="divide-y divide-brand-pink-light overflow-y-auto flex-grow">
                    {sitemapUrls.map((sm, i) => (
                      <div key={i} className="py-2.5 px-3 grid grid-cols-12 text-brand-purple-dark/80 hover:bg-brand-pink-light/10">
                        <div className="col-span-5 font-mono text-brand-pink-rose font-bold">{sm.url}</div>
                        <div className="col-span-4 truncate">{sm.title}</div>
                        <div className="col-span-3 text-right font-bold text-brand-purple-dark">{sm.priority}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
