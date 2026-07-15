import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, MessageSquare, Sparkles } from 'lucide-react';

interface ContactUsProps {
  onAddQuery: (name: string, email: string, phone: string, subject: string, message: string) => void;
}

export default function ContactUs({ onAddQuery }: ContactUsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Order Enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    onAddQuery(name, email, phone, subject, message);
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('Order Enquiry');
    setMessage('');

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
      
      {/* Title */}
      <div className="text-center space-y-2 mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-pink-soft/50 text-brand-purple-dark text-[10px] font-sans font-bold tracking-widest uppercase">
          <MessageSquare className="w-3.5 h-3.5 text-brand-pink-rose" />
          Get In Touch
        </div>
        <h2 className="font-serif text-3xl font-extrabold text-brand-purple-dark">
          We’d Love to Hear From You
        </h2>
        <p className="text-xs text-brand-purple-dark/60 font-sans font-medium">
          Have a design idea? Want to check on your delivery status? Speak with our friendly Lahore team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Contact Information Cards */}
        <div className="md:col-span-5 space-y-6">
          
          <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-serif text-lg font-bold text-brand-purple-dark pb-3 border-b border-brand-pink-rose/15">
              Contact Details
            </h3>

            <div className="space-y-4 font-sans text-xs md:text-sm font-medium text-brand-purple-dark">
              
              {/* Phone info */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-brand-pink-light rounded-xl text-brand-pink-rose shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-brand-purple-dark uppercase tracking-wider text-[10px] block">
                    Call / WhatsApp Hotline
                  </span>
                  <a href="tel:03095590059" className="text-sm font-bold text-brand-purple-dark hover:text-brand-pink-rose block mt-1">
                    03095590059
                  </a>
                  <span className="text-[10px] text-brand-purple-dark/50 font-bold block">
                    Daily 10:00 AM to 10:00 PM
                  </span>
                </div>
              </div>

              {/* Email info */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-brand-pink-light rounded-xl text-brand-pink-rose shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-brand-purple-dark uppercase tracking-wider text-[10px] block">
                    General Email
                  </span>
                  <a href="mailto:lukizimeka@gmail.com" className="text-sm font-bold text-brand-purple-dark hover:text-brand-pink-rose block mt-1">
                    lukizimeka@gmail.com
                  </a>
                  <span className="text-[10px] text-brand-purple-dark/50 font-bold block">
                    Usually replies in 12 hours
                  </span>
                </div>
              </div>

              {/* Location info */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-brand-pink-light rounded-xl text-brand-pink-rose shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-brand-purple-dark uppercase tracking-wider text-[10px] block">
                    Artisan Workshop Address
                  </span>
                  <p className="text-xs font-bold text-brand-purple-dark block mt-1">
                    DHA Phase 5, Lahore, Pakistan
                  </p>
                  <span className="text-[10px] text-brand-purple-dark/50 font-bold block">
                    Online deliveries all over Pakistan
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Social icons decorative */}
          <div className="bg-gradient-to-tr from-brand-pink-soft/30 to-brand-purple-soft/30 rounded-2xl p-5 text-center border border-brand-pink-soft/20 text-xs text-brand-purple-dark/80 font-medium">
            <span className="font-serif italic text-base block mb-2 text-brand-purple-dark font-bold">
              Join Luki Charms Sisterhood ✨
            </span>
            Follow our Instagram and Facebook stories to stay updated on new charm designs and daily flash sales!
          </div>

        </div>

        {/* Right Side: Contact Us form */}
        <div className="md:col-span-7">
          <div className="bg-white border border-brand-pink-soft/30 rounded-3xl p-6 md:p-8 shadow-sm">
            <h3 className="font-serif text-lg font-bold text-brand-purple-dark pb-3 border-b border-brand-pink-rose/15 mb-6">
              Write Us a Note
            </h3>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl p-8 text-center space-y-3 animate-fade-in">
                <div className="inline-flex p-3 bg-green-100 text-green-600 rounded-full">
                  <Check className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="font-sans font-bold text-sm uppercase tracking-wider">Message Received Successfully!</h4>
                <p className="text-xs max-w-sm mx-auto leading-relaxed">
                  Thank you for writing to Luki Charms! Your enquiry has been routed directly to our customer support desk. We will respond back via WhatsApp or Email within 12 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Fatima Ahmed"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl bg-white text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="fatima@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl bg-white text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 03214567890"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl bg-white text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 bg-white rounded-xl text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose cursor-pointer"
                    >
                      <option value="Order Enquiry">Order Enquiry / Update</option>
                      <option value="Custom Bracelet Sizing">Custom Bracelet Sizing</option>
                      <option value="Bulk Purchase Gift Set">Bulk Purchase / Gifting</option>
                      <option value="Feedback / Suggestion">Feedback / Suggestion</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-purple-dark/60 uppercase tracking-wider mb-1.5">
                    Your Message / Custom Request *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe what you would like to ask or custom changes you would like for your charm bracelet..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs border border-brand-pink-soft/50 rounded-xl bg-white text-brand-purple-dark focus:outline-none focus:border-brand-pink-rose"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-brand-purple-dark hover:bg-brand-pink-rose text-white font-sans font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
