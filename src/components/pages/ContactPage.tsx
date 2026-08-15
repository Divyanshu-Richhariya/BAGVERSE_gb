import React, { useState } from 'react';
import { useNotification } from '../../context/NotificationContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Building2,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useNotification();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [org, setOrg] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    showToast('success', 'Message Sent!', 'Our factory sales desk will contact you within 2 hours.');
  };

  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-widest bg-[#141414] border border-[#c5a059]/40 px-3.5 py-1">
            Direct Factory Connect
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
            Get in Touch with GB Pvt. Limited
          </h1>
          <p className="text-xs sm:text-sm text-[#888888]">
            For retail queries, factory sample kits, institutional bulk orders, and corporate partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0d0d0d] text-white p-8 border border-[#222222] shadow-2xl space-y-6">
              <div>
                <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-wider block mb-1">
                  Manufacturing Hub & Headquarters
                </span>
                <h3 className="text-lg font-serif text-white">GB Pvt. Limited (Gurugram Plant)</h3>
              </div>

              <div className="space-y-4 text-xs text-[#888888]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Plant & Office:</p>
                    <p className="text-[#888888]">
                      Plot No. 42, Udyog Vihar Phase IV, Industrial Area, Gurugram, Haryana - 122016
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Direct Phone & WhatsApp:</p>
                    <p className="text-[#888888]">+91 98765 43210 / +91 124 492 8800</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Institutional Sales Desk:</p>
                    <p className="text-[#888888]">bulk-orders@gbpvt.com / info@gbpvt.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Factory Operating Hours:</p>
                    <p className="text-[#888888]">Monday to Saturday: 9:00 AM – 7:00 PM IST</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1f1f1f]">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#111111] hover:bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Factory Helpline</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Inquiry Form */}
          <div className="lg:col-span-7 bg-[#0d0d0d] p-8 border border-[#222222] shadow-2xl">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#c5a059] mx-auto" />
                <h3 className="text-xl font-serif text-white">Thank You for Connecting!</h3>
                <p className="text-xs text-[#888888] max-w-sm mx-auto">
                  Our regional institutional manager will call you shortly to discuss your requirement.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 bg-[#c5a059] text-black text-[10px] uppercase font-bold tracking-widest cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <h3 className="font-serif text-lg text-white mb-2">Send an Official Inquiry</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#aaaaaa] mb-1 uppercase tracking-wider text-[10px]">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Vivek Agrawal"
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#aaaaaa] mb-1 uppercase tracking-wider text-[10px]">Organization / School Name</label>
                    <input
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="e.g. Allen Career Institute"
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#aaaaaa] mb-1 uppercase tracking-wider text-[10px]">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organization.com"
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#aaaaaa] mb-1 uppercase tracking-wider text-[10px]">Mobile / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#aaaaaa] mb-1 uppercase tracking-wider text-[10px]">How Can We Help You? *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the bag type, required quantity, target delivery timeline..."
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-black" />
                  <span>Send Inquiry to Factory Desk</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
