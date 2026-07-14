import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Twitter, Youtube, Facebook, ShieldCheck, Dumbbell, Star, Award } from 'lucide-react';
import { TRAINERS } from '../data';
import { Trainer } from '../types';

export default function Trainers() {
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);

  const getSocialIcon = (key: string) => {
    switch (key) {
      case 'instagram': return <Instagram className="w-4 h-4 text-rose-400 hover:text-white" />;
      case 'twitter': return <Twitter className="w-4 h-4 text-sky-400 hover:text-white" />;
      case 'youtube': return <Youtube className="w-4 h-4 text-red-500 hover:text-white" />;
      case 'facebook': return <Facebook className="w-4 h-4 text-blue-500 hover:text-white" />;
      default: return null;
    }
  };

  return (
    <section id="trainers" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">Elite Coaching Roster</span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
            MEET OUR ELITE <span className="text-brand-red">TRAINERS</span>
          </h2>
          <p className="text-sm text-gray-400">
            Our master instructors have competitive athletic histories, university kinesiology degrees, and internationally accredited certifications. No amateurs.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              className="group rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 hover:border-brand-red/35 transition-all duration-300 flex flex-col relative"
            >
              {/* Photo cover */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={trainer.photo}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Advanced Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/30 to-transparent" />

                {/* Experience Tag */}
                <span className="absolute bottom-4 left-4 bg-black/85 backdrop-blur-md border border-brand-red/30 text-brand-red px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase">
                  {trainer.experienceYears} Years Experience
                </span>
              </div>

              {/* Text Card Content */}
              <div className="p-5 text-left flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-brand-red uppercase font-bold">
                    {trainer.role}
                  </span>
                  <h3 className="font-display text-lg font-extrabold uppercase text-white mt-0.5 mb-1.5">
                    {trainer.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-400 mb-4 font-medium">
                    <Dumbbell className="w-3.5 h-3.5 text-brand-red shrink-0" />
                    Specialty: {trainer.specialty}
                  </span>

                  {/* Certifications lists */}
                  <div className="mb-6">
                    <span className="block text-[9px] uppercase tracking-wider text-gray-500 font-bold mb-2">Accredited Credentials</span>
                    <div className="flex flex-wrap gap-1">
                      {trainer.certifications.slice(0, 3).map((cert, idx) => (
                        <span key={idx} className="bg-white/5 border border-white/5 rounded px-2 py-0.5 text-[9px] text-gray-300 font-mono">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Trainer Action Row */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  {/* Social media connections */}
                  <div className="flex items-center gap-2.5">
                    {Object.entries(trainer.socials).map(([key, val]) => (
                      <a
                        key={key}
                        href={val}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        {getSocialIcon(key)}
                      </a>
                    ))}
                  </div>

                  {/* Modal detailed inquiry */}
                  <button
                    id={`view-bio-trainer-${trainer.id}`}
                    onClick={() => setSelectedTrainer(trainer)}
                    className="text-[10px] uppercase font-bold tracking-widest text-white hover:text-brand-red transition-colors cursor-pointer flex items-center gap-1 focus:outline-none"
                  >
                    View Bio
                    <Award className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Bio Modal */}
        <AnimatePresence>
          {selectedTrainer && (
            <div id="trainer-details-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-xl rounded-2xl overflow-hidden glassmorphism shadow-2xl p-6 md:p-8 border border-white/10 text-left relative"
              >
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Photo Thumbnail */}
                  <div className="w-24 h-24 sm:w-36 sm:h-48 rounded-xl overflow-hidden shrink-0 border border-white/15">
                    <img
                      src={selectedTrainer.photo}
                      alt={selectedTrainer.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Detail bio specs */}
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-brand-red">
                      {selectedTrainer.role}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-white mt-1">
                      {selectedTrainer.name}
                    </h3>
                    
                    <span className="block text-xs text-brand-red font-semibold uppercase mt-1 mb-3">
                      {selectedTrainer.specialty}
                    </span>

                    <p className="text-xs text-gray-300 leading-relaxed mb-4">
                      {selectedTrainer.bio}
                    </p>

                    <h4 className="text-[10px] uppercase font-mono tracking-wider text-white font-bold mb-2">
                      Full Certified Qualifications
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {selectedTrainer.certifications.map((cert, idx) => (
                        <span key={idx} className="bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-[10px] text-gray-300 font-mono flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="h-[1px] bg-white/10 my-6" />

                <div className="flex justify-between items-center">
                  <div className="text-xs text-gray-400">
                    Experience: <span className="text-white font-bold">{selectedTrainer.experienceYears} Competitive Years</span>
                  </div>
                  
                  <button
                    onClick={() => setSelectedTrainer(null)}
                    className="px-6 py-2 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold uppercase rounded-lg transition-colors cursor-pointer"
                  >
                    Close Profile
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
