import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Mail,
  Phone,
  Clock,
  ChevronDown,
  ChevronUp,
  Send
} from 'lucide-react';

export const CustomerCareView: React.FC = () => {
  const { showToast, brandConfig } = useStore();

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    orderNumber: '',
    subject: 'Order Tracking & Delivery',
    message: ''
  });

  const faqs = [
    {
      q: 'How does the Free Shipping & Cash on Delivery (COD) policy work?',
      a: 'We offer free Pan-India standard courier shipping on all orders of ₹999 and above (₹99 flat fee below ₹999). Cash on Delivery (COD), UPI, and all major debit/credit cards are supported across 26,000+ Indian pincodes.'
    },
    {
      q: 'How long do Dal Al Areej Extraits and Solid Perfumes last?',
      a: 'Our Perfume Sprays are compounded at up to 30%+ oil concentration for 8–12+ hours of wear (and 12–14+ hours for beast-mode extraits like Aghori and Nomad). Solid Perfumes last 6–8 hours on pulse points and act as an amazing moisture primer underneath sprays.'
    },
    {
      q: 'What is included with the 2 free 2ml sample vials?',
      a: 'With every order, you can choose two complimentary 2ml glass sample vials right on the product page. Test the samples on your skin first before unsealing your main 50ml or 100ml collector box.'
    },
    {
      q: 'How do I use the DriveTherapy car hanging perfume?',
      a: 'Unscrew the wooden cap, remove the plastic inner stopper plug, screw the beechwood cap back tightly, and invert the bottle for 2–3 seconds once a week so the wood saturates gently—delivering up to 45 days of luxury cabin aroma.'
    },
    {
      q: 'Are Dal Al Areej solid perfumes safe for sensitive skin?',
      a: 'Yes! Our 12g Solid Perfume tins are 100% alcohol-free and formulated using pure beeswax, organic shea butter, and cold-pressed jojoba oil, making them soothing on dry or sensitive skin.'
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast('Missing Fields', 'Please complete all required fields.', 'error');
      return;
    }
    showToast(
      'Support Ticket Logged',
      `Our ${brandConfig.brandName || 'Dal Al Areej'} support team will reply within 4 business hours.`,
      'success'
    );
    setForm({
      name: '',
      email: '',
      orderNumber: '',
      subject: 'Order Tracking & Delivery',
      message: ''
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#FAF3EB] text-[#2A0D18]">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
        <span className="text-xs uppercase tracking-[0.28em] text-[#C59B56] font-bold">
          Customer Support
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#3B1020]">
          {brandConfig.brandName || 'Dal Al Areej'} Care &amp; Helpdesk
        </h1>
        <p className="text-xs sm:text-sm text-[#6B4C58] leading-relaxed">
          Need help picking your signature scent, tracking an order, or setting up bulk wedding gifts?
          Our fragrance specialists are ready to help.
        </p>
      </div>

      {/* Contact Channels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
        <div className="p-6 bg-[#F3E8DC] border border-[#E5D7C8] text-center space-y-2">
          <Phone className="w-6 h-6 text-[#C59B56] mx-auto mb-2" />
          <h3 className="font-serif text-base font-bold text-[#3B1020]">Phone &amp; WhatsApp</h3>
          <p className="text-xs text-[#2A0D18] font-mono font-semibold">+91 731 408 5520</p>
          <p className="text-[11px] text-[#6B4C58]">Mon–Sat · 10:00 AM to 7:00 PM IST</p>
        </div>

        <div className="p-6 bg-[#F3E8DC] border border-[#E5D7C8] text-center space-y-2">
          <Mail className="w-6 h-6 text-[#C59B56] mx-auto mb-2" />
          <h3 className="font-serif text-base font-bold text-[#3B1020]">Email Support</h3>
          <p className="text-xs text-[#2A0D18] font-mono font-semibold">{brandConfig.supportEmail || 'care@dalalareej.com'}</p>
          <p className="text-[11px] text-[#6B4C58]">Replies within 4 business hours</p>
        </div>

        <div className="p-6 bg-[#F3E8DC] border border-[#E5D7C8] text-center space-y-2">
          <Clock className="w-6 h-6 text-[#C59B56] mx-auto mb-2" />
          <h3 className="font-serif text-base font-bold text-[#3B1020]">Studio Dispatch</h3>
          <p className="text-xs text-[#2A0D18] font-semibold">Vijay Nagar, Indore, MP</p>
          <p className="text-[11px] text-[#6B4C58]">Same-day dispatch before 2 PM IST</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* FAQ Accordion */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-2xl text-[#3B1020] mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-[#E5D7C8] bg-[#F3E8DC] transition-all overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between text-xs sm:text-sm font-serif font-semibold text-[#2A0D18] hover:text-[#3B1020] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#C59B56] shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#C59B56] shrink-0 ml-2" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 text-xs text-[#6B4C58] leading-relaxed border-t border-[#E5D7C8] bg-[#FAF3EB]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-5 bg-[#F3E8DC] border border-[#E5D7C8] p-6 sm:p-8">
          <h3 className="font-serif text-xl text-[#3B1020] mb-1">
            Message Our Fragrance Desk
          </h3>
          <p className="text-xs text-[#6B4C58] mb-6">
            Questions about scent notes, layering combos, or order tracking? Write to us below.
          </p>

          <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[#2A0D18] mb-1 font-semibold">Your Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:outline-none focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] text-[#2A0D18]"
                placeholder="e.g. Rohan Malhotra"
              />
            </div>

            <div>
              <label className="block text-[#2A0D18] mb-1 font-semibold">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:outline-none focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] text-[#2A0D18]"
                placeholder="you@example.in"
              />
            </div>

            <div>
              <label className="block text-[#2A0D18] mb-1 font-semibold">Order Number (Optional)</label>
              <input
                type="text"
                value={form.orderNumber}
                onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:outline-none focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] text-[#2A0D18]"
                placeholder="e.g. DAA-492810"
              />
            </div>

            <div>
              <label className="block text-[#2A0D18] mb-1 font-semibold">Topic</label>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:outline-none focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] text-[#2A0D18]"
              >
                <option value="Order Tracking & Delivery">Order Tracking &amp; Delivery</option>
                <option value="Fragrance Recommendation">Fragrance Recommendation</option>
                <option value="Wedding / Corporate Gifting">Wedding / Corporate Gifting</option>
                <option value="Returns & Exchanges">Returns &amp; Exchanges</option>
              </select>
            </div>

            <div>
              <label className="block text-[#2A0D18] mb-1 font-semibold">Message *</label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:outline-none focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] text-[#2A0D18]"
                placeholder="How can we help you today?"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
