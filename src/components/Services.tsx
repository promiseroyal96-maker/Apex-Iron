import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, Dumbbell, Sparkles, X, Clock, HelpCircle } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Strength' | 'Cardio' | 'Mind & Body' | 'Nutrition'>('All');
  const [activeServiceDetails, setActiveServiceDetails] = useState<Service | null>(null);

  const filterCategories = [
    { label: 'All Programs', id: 'All' },
    { label: 'Strength & Iron', id: 'Strength' },
    { label: 'MetCon & Cardio', id: 'Cardio' },
    { label: 'Mind & Recovery', id: 'Mind & Body' },
    { label: 'Diet & Nutrition', id: 'Nutrition' },
  ] as const;

  const filteredServices = SERVICES.filter((service) => {
    if (selectedCategory === 'All') return true;
    
    // Simple category mapping based on ID
    if (selectedCategory === 'Strength') {
      return ['pt', 'muscle-building', 'crossfit', 'strength'].includes(service.id);
    }
    if (selectedCategory === 'Cardio') {
      return ['weight-loss', 'crossfit'].includes(service.id);
    }
    if (selectedCategory === 'Mind & Body') {
      return ['yoga'].includes(service.id);
    }
    if (selectedCategory === 'Nutrition') {
      return ['nutrition'].includes(service.id);
    }
    return true;
  });

  const handleBookConsultation = (serviceName: string) => {
    setActiveServiceDetails(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerOffset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      
      // Focus on the message field and fill in interest
      const msgField = document.getElementById('contact-message') as HTMLTextAreaElement;
      if (msgField) {
        msgField.value = `Hi Apex, I am highly interested in scheduling a consultation regarding your [${serviceName}] program. Please advise on slot availability.`;
        msgField.focus();
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">Specialized Services</span>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mt-1.5 mb-4">
              ELITE ATHLETIC <span className="text-stroke-red text-white uppercase font-black">PROGRAMMING</span>
            </h2>
            <p className="text-sm text-gray-400">
              Every training option is curated by Master Coaches and supported by biological composition analysis. Discover your ideal path.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs uppercase font-bold tracking-wider rounded-lg border transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-brand-red border-brand-red text-white font-extrabold shadow-lg shadow-brand-red/15'
                    : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 hover:border-brand-red/20 transition-all duration-300 flex flex-col h-full text-left"
              >
                {/* Image panel */}
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/30 to-transparent" />
                  
                  {service.duration && (
                    <span className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 text-[10px] font-mono uppercase text-gray-300 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-red" />
                      {service.duration}
                    </span>
                  )}
                </div>

                {/* Content block */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-white mb-2.5">
                      {service.name}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Benefit list */}
                    <ul className="space-y-2.5 mb-8">
                      {service.benefits.slice(0, 3).map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-300">
                          <span className="w-4.5 h-4.5 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-brand-red" />
                          </span>
                          <span className="leading-tight">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions bar */}
                  <button
                    id={`learn-service-${service.id}`}
                    onClick={() => setActiveServiceDetails(service)}
                    className="w-full py-3 border border-white/10 hover:border-brand-red hover:bg-brand-red/5 rounded-lg text-xs font-bold uppercase tracking-wider text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer group"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 text-brand-red group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Detail Modal */}
        <AnimatePresence>
          {activeServiceDetails && (
            <div id="service-details-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-xl rounded-2xl overflow-hidden glassmorphism shadow-2xl glow-red border border-white/10"
              >
                {/* Image cover */}
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={activeServiceDetails.image}
                    alt={activeServiceDetails.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                  <button
                    id="close-service-modal"
                    onClick={() => setActiveServiceDetails(null)}
                    className="absolute top-4 right-4 p-2 text-gray-400 bg-black/75 hover:text-white rounded-full transition-colors hover:bg-black/90 border border-white/5"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>

                  <div className="absolute bottom-4 left-6">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-mono font-bold rounded bg-brand-red text-white uppercase tracking-wider">
                      <Dumbbell className="w-3 h-3" />
                      Apex Specialized
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-white mt-1">
                      {activeServiceDetails.name}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 text-left">
                  <p className="text-xs text-gray-300 leading-relaxed mb-6">
                    {activeServiceDetails.description}
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-3.5 bg-brand-red rounded-sm" />
                    Key Core Program Benefits
                  </h4>

                  <ul className="space-y-2.5 mb-8">
                    {activeServiceDetails.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-300">
                        <span className="w-4.5 h-4.5 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-brand-red" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setActiveServiceDetails(null)}
                      className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      Back
                    </button>
                    <button
                      id="book-service-consult"
                      onClick={() => handleBookConsultation(activeServiceDetails.name)}
                      className="flex-1 py-3 bg-brand-red hover:bg-brand-red-dark text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-brand-red/20 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Book Consultation
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
