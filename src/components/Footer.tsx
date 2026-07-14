import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Instagram, Twitter, Youtube, Facebook, ArrowUp, Send, CheckCircle, ShieldCheck, FileText, X } from 'lucide-react';
import { GYM_NAME, GYM_ADDRESS, GYM_EMAIL, GYM_PHONE } from '../data';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer id="footer-section" className="bg-[#050505] border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-4 space-y-5">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 text-left cursor-pointer focus:outline-none"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-red flex items-center justify-center shadow-lg">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-display text-base font-extrabold tracking-widest text-white leading-none">
                  {GYM_NAME}
                </span>
                <span className="text-[9px] font-mono tracking-widest text-brand-red font-bold uppercase">
                  Hybrid Athletics
                </span>
              </div>
            </button>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              We provide uncompromised heavy machinery, premium recovery infrastructure, and master-certified trainers dedicated to progressive overload and body transformation.
            </p>

            {/* Social media connections */}
            <div className="flex gap-2.5 pt-2">
              {[
                { icon: Instagram, href: 'https://instagram.com' },
                { icon: Twitter, href: 'https://twitter.com' },
                { icon: Youtube, href: 'https://youtube.com' },
                { icon: Facebook, href: 'https://facebook.com' },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8.5 h-8.5 rounded-lg bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red hover:text-white flex items-center justify-center text-gray-400 transition-colors cursor-pointer"
                >
                  <item.icon className="w-4 h-4 text-current" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Home Stage', id: 'home' },
                { label: 'About Story', id: 'about' },
                { label: 'Services Grid', id: 'services' },
                { label: 'Class Schedules', id: 'schedule' },
                { label: 'Meet Coaches', id: 'trainers' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="text-gray-400 hover:text-brand-red transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Membership Tiers */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Membership</h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Pricing Plans', id: 'membership' },
                { label: 'Campus Gallery', id: 'gallery' },
                { label: 'Client Reviews', id: 'testimonials' },
                { label: 'Fitness Ledger', id: 'blog' },
                { label: 'Contact Help Desk', id: 'contact' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="text-gray-400 hover:text-brand-red transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Join the Ledger</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Subscribe to get certified bio-programming tips, macro recipes, and initial discount alerts.
            </p>

            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form
                  key="subscribe-form"
                  onSubmit={handleSubscribe}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-black border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-red transition-colors"
                  />
                  <button
                    id="subscribe-newsletter-btn"
                    type="submit"
                    className="w-9 h-9 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center shrink-0 cursor-pointer shadow-lg hover:shadow-brand-red/15"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-1 flex items-center gap-2 text-xs text-emerald-400"
                >
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  Subscribed to Ledger updates!
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        <div className="h-[1px] bg-white/10 my-8" />

        {/* Bottom Bar: Legal + Back to Top */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-500 font-mono">
          
          <div>
            &copy; {new Date().getFullYear()} {GYM_NAME} Athletics. All rights reserved.
          </div>

          {/* Policy Links */}
          <div className="flex gap-4">
            <button
              onClick={() => setActiveLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>&bull;</span>
            <button
              onClick={() => setActiveLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>

          {/* Back to top scroll trigger */}
          <button
            id="back-to-top-btn"
            onClick={handleScrollToTop}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors border border-white/10 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

      </div>

      {/* Legal terms overlays */}
      <AnimatePresence>
        {activeLegalModal && (
          <div id="legal-overlay-modal" className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-xl overflow-hidden glassmorphism shadow-2xl p-6 md:p-8 border border-white/10 text-left"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-red flex items-center gap-1.5">
                  {activeLegalModal === 'privacy' ? <ShieldCheck className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                  {activeLegalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </span>
                <button
                  id="close-legal-modal"
                  onClick={() => setActiveLegalModal(null)}
                  className="p-1 text-gray-400 hover:text-white rounded hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Terms mock copy */}
              <div className="text-xs text-gray-300 leading-relaxed space-y-4 max-h-[50vh] overflow-y-auto pr-2 scrollbar-thin">
                {activeLegalModal === 'privacy' ? (
                  <>
                    <h5 className="font-bold text-white uppercase">1. Information We Collect</h5>
                    <p>At Apex Iron, your privacy is paramount. We collect personal credentials such as your name, email address, phone number, and physical fitness goals during registration solely to customize training sheets and issue digital access tokens.</p>
                    <h5 className="font-bold text-white uppercase">2. Security Matrix</h5>
                    <p>We implement Secure Socket Layering (SSL) and secure hosting configurations to ensure your membership variables are stored without unauthorized risk. We never rent or distribute lists to external third-party agencies.</p>
                    <h5 className="font-bold text-white uppercase">3. Cookies and Analytics</h5>
                    <p>Our website utilizes local state keys and light browser cookies to remember your visual settings and filter categories. This supports speed optimization and mobile responsiveness.</p>
                  </>
                ) : (
                  <>
                    <h5 className="font-bold text-white uppercase">1. Physical Activity Disclaimer</h5>
                    <p>Physical progressive overload involves strenuous cardiac and muscular exertion. By selecting any membership plan or booking a trial session, you certify that you have consulted a certified physical advisor and do not possess any underlying structural impairments.</p>
                    <h5 className="font-bold text-white uppercase">2. Billing Cycle and Refunds</h5>
                    <p>Monthly plans run on rolling cycles with no exit penalties, subject to a 10-day notice prior to the next automatic billing date. Annual memberships commit to a 12-month period and are billed in one lump sum; we do not process partial refunds.</p>
                    <h5 className="font-bold text-white uppercase">3. Conduct Policies</h5>
                    <p>Members must wipe machinery after physical usage and return dumbbells to designated racks. Extreme verbal misconduct or deliberate structural facility vandalism is grounds for instant keycard cancellation.</p>
                  </>
                )}
              </div>

              <button
                onClick={() => setActiveLegalModal(null)}
                className="w-full py-2.5 bg-brand-red hover:bg-brand-red-dark text-white rounded text-xs font-bold uppercase tracking-wider transition-colors mt-6 cursor-pointer"
              >
                Accept & Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
}
