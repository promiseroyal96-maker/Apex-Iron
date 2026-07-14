import React from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Trophy, CalendarCheck, ArrowDown } from 'lucide-react';
import { GYM_TAGLINE, STATS } from '../data';

interface HeroProps {
  onJoinClick: () => void;
}

export default function Hero({ onJoinClick }: HeroProps) {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerOffset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleScrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      const headerOffset = 80;
      const elementPosition = servicesSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-20"
    >
      {/* Background Image with advanced Cinematic Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2560&auto=format&fit=crop"
          alt="Apex Iron Premium Gym Background"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-[pulse_10s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic Dark Gradients to ensure exceptional legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 flex flex-col justify-center min-h-[85vh]">
        
        {/* Elite Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-semibold rounded-full bg-brand-red/10 border border-brand-red/35 text-brand-red glow-red w-fit uppercase tracking-widest font-mono"
        >
          <Trophy className="w-4 h-4 text-brand-red" />
          The Ultimate Standard of Hybrid Fitness
        </motion.div>

        {/* Dynamic Typography Headings */}
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white leading-none mb-4"
          >
            BECOME <span className="text-stroke-red text-white uppercase font-black">UNSTOPPABLE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-wide text-gray-200 uppercase mb-8 max-w-2xl border-l-4 border-brand-red pl-4"
          >
            {GYM_TAGLINE}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="text-sm sm:text-base text-gray-400 max-w-xl mb-10 leading-relaxed font-sans"
          >
            Uncompromising training facilities, custom macro nutritional layouts, and elite coaches driving measurable results. No excuses. Only pure power.
          </motion.p>
        </div>

        {/* Call to Actions Panel */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <button
            id="hero-join-now-btn"
            onClick={onJoinClick}
            className="px-8 py-4 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-bold uppercase tracking-wider rounded-xl transition-all shadow-xl hover:shadow-brand-red/30 cursor-pointer flex items-center justify-center gap-2 group border border-brand-red-light/20"
          >
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            Join Elite Access
          </button>
          
          <button
            id="hero-free-trial-btn"
            onClick={handleScrollToContact}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white text-sm font-bold uppercase tracking-wider rounded-xl transition-all border border-white/10 hover:border-white/20 hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-brand-red" />
            Book a Free Trial
          </button>
        </motion.div>

        {/* Quick Statistics Panels */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 pt-8 border-t border-white/10"
        >
          {STATS.map((stat, idx) => (
            <div key={idx} className="p-4 bg-white/3 border border-white/5 rounded-xl glassmorphism-light">
              <span className="block font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-none">
                {stat.value}
              </span>
              <span className="block text-xs uppercase tracking-wider text-brand-red font-mono font-bold mt-1.5">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <button
          onClick={handleScrollToServices}
          className="p-3 text-gray-500 hover:text-white transition-colors duration-200 flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest">Explore Apex</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-brand-red" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
