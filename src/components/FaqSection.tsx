import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      q: "What materials do you use to handcraft Luki Charms bracelets?",
      a: "We handpick only premium grade materials. This includes genuine rose quartz, deep amethyst beads, AAA-selected freshwater pearls, iridescent glass crystal beads, and polymer clay elements. All metallic spacer rings, chains, and butterfly or star charms are finished in tarnish-resistant rhodium or 18k rose gold alloys."
    },
    {
      q: "How do I choose the correct bracelet size for my wrist?",
      a: "Most of our crystal and beaded bracelets are constructed on heavy-gauge double-bound elastic stretch cord, which comfortably fits standard wrist sizes between 6.0 to 7.0 inches. Our charm and chain closure bracelets come with a standard 1.5-inch extendable silver chain so you can adjust the clasp tightness easily."
    },
    {
      q: "Are the bracelets water-resistant? Can I wash hands with them?",
      a: "While our bracelets are made of high-quality materials, to preserve the long-term shimmer of the crystals and prevent alloy discoloration, we strongly advise removing your bracelets before bathing, swimming, or using heavy soaps and perfumes."
    },
    {
      q: "Do you offer Cash on Delivery (COD) across Pakistan?",
      a: "Yes! We proudly offer Cash on Delivery (COD) to all cities across Pakistan, including Karachi, Lahore, Islamabad, Multan, Faisalabad, Peshawar, and Quetta. You pay in cash to the rider only when your gorgeous package is delivered."
    },
    {
      q: "What is your typical delivery timeline and shipping fee?",
      a: "Orders within Lahore typically arrive in 1-2 days. Deliveries to other major cities (Karachi, Islamabad, Rawalpindi) take 2-3 days, and remote areas may take up to 4 days. Shipping is Rs. 200 flat-rate, but we offer FREE shipping on all orders above Rs. 4,000!"
    },
    {
      q: "Do the bracelets come in gift-ready packaging?",
      a: "Absolutely! Since Luki Charms represents premium luxury, every single bracelet is nested inside our signature custom soft pink drawer box, lined with velvet padding and completed with a sweet handwritten card—making it the ultimate aesthetic gift for yourself or your besties."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 space-y-8">
      
      <div className="text-center space-y-2 mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-pink-soft/50 text-brand-purple-dark text-[10px] font-sans font-bold tracking-widest uppercase">
          <HelpCircle className="w-3.5 h-3.5 text-brand-pink-rose" />
          Got Questions?
        </div>
        <h2 className="font-serif text-3xl font-extrabold text-brand-purple-dark">
          Frequently Asked Questions
        </h2>
        <p className="text-xs text-brand-purple-dark/60 font-sans font-medium">
          Everything you need to know about bracelet caring, custom sizes, and Cash on Delivery dispatching.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="bg-white border border-brand-pink-soft/30 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-4.5 px-6 flex justify-between items-center text-left hover:bg-brand-pink-light/20 transition-colors cursor-pointer"
              >
                <span className="font-sans font-bold text-xs md:text-sm text-brand-purple-dark pr-4 leading-snug">
                  {faq.q}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-brand-pink-rose shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-brand-purple-dark/50 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-brand-purple-dark/80 font-medium leading-relaxed border-t border-brand-pink-light/30 bg-brand-pink-light/5 animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
