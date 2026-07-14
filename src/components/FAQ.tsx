import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquare } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('f1');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Membership' | 'Facilities' | 'Training'>('All');

  const categories = ['All', 'Membership', 'Facilities', 'Training'] as const;

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter((faq) => {
    return selectedCategory === 'All' || faq.category === selectedCategory;
  });

  const handleOpenChat = () => {
    const launcher = document.getElementById('chat-widget-launcher-btn');
    if (launcher) {
      launcher.click();
    }
  };

  return (
    <section id="faq" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">Resolving Ambiguity</span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
            FREQUENTLY ASKED <span className="text-brand-red">QUESTIONS</span>
          </h2>
          <p className="text-sm text-gray-400">
            Find answers regarding our memberships, locker spaces, personal coaching hours, and cancellation terms.
          </p>
        </div>

        {/* Categories selector */}
        <div className="flex overflow-x-auto gap-2 pb-3 mb-10 border-b border-white/5 scrollbar-none justify-start sm:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenId(null);
              }}
              className={`shrink-0 px-4 py-2 text-xs uppercase font-bold tracking-wider rounded-lg border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-red border-brand-red text-white'
                  : 'bg-black/30 border-white/5 text-gray-400 hover:border-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-xl overflow-hidden bg-neutral-900 border transition-colors ${
                  isOpen ? 'border-brand-red/30 bg-neutral-900/90' : 'border-white/5 hover:border-white/10'
                }`}
              >
                {/* Accordion header trigger */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-5 py-4 flex justify-between items-center text-left focus:outline-none cursor-pointer"
                >
                  <span className="font-display text-sm font-extrabold uppercase text-white tracking-wider pr-4">
                    {faq.question}
                  </span>
                  <span className="text-brand-red shrink-0">
                    {isOpen ? <ChevronUp className="w-4.5 h-4.5" /> : <ChevronDown className="w-4.5 h-4.5" />}
                  </span>
                </button>

                {/* Animated accordion panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 text-xs text-gray-300 leading-relaxed border-t border-white/5 pt-3 font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quick desk consultation callout */}
        <div className="mt-12 text-center p-6 bg-white/3 border border-white/5 rounded-2xl max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-4">
          <HelpCircle className="w-10 h-10 text-brand-red shrink-0" />
          <div className="text-left">
            <h4 className="text-xs font-bold uppercase text-white tracking-wide">Still have a question?</h4>
            <p className="text-[11px] text-gray-400 mt-0.5 mb-2 leading-relaxed">
              Our automated help assistant chatbot can guide you through specific locker structures or trainer sheets in real-time.
            </p>
            <button
              onClick={handleOpenChat}
              className="inline-flex items-center gap-1.5 text-[10px] uppercase font-extrabold text-brand-red hover:text-brand-red-light transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Launch Chatbot Helper
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
