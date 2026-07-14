import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ArrowLeft, ArrowRight, Sparkles, Trophy, Dumbbell } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const testimonialsWithSuccess = TESTIMONIALS.filter((t) => t.hasSuccessStory);
  const currentSuccessTestimonial = testimonialsWithSuccess[activeIndex % testimonialsWithSuccess.length];

  const handlePrevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">Success Chronicles</span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
            ATHLETE <span className="text-brand-red">TESTIMONIALS</span>
          </h2>
          <p className="text-sm text-gray-400">
            Read authentic reviews from members who reprogrammed their physical limitations and forged elite shapes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Left Panel: Review & Slider Controls */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full text-left">
            <div className="relative">
              <Quote className="w-12 h-12 text-brand-red/10 absolute -top-6 -left-4" />
              
              {/* Star rating block */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: currentTestimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-brand-red text-brand-red" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed font-sans mb-6">
                "{currentTestimonial.comment}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-brand-red/35">
                  <img
                    src={currentTestimonial.photo}
                    alt={currentTestimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <cite className="block not-italic font-display text-base font-extrabold text-white uppercase">
                    {currentTestimonial.name}
                  </cite>
                  <span className="text-xs text-gray-400 font-mono">
                    {currentTestimonial.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Slider Switcher buttons */}
            <div className="flex gap-3.5 mt-10">
              <button
                id="prev-testimonial-btn"
                onClick={handlePrevTestimonial}
                className="w-11 h-11 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                id="next-testimonial-btn"
                onClick={handleNextTestimonial}
                className="w-11 h-11 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Panel: Before / After interactive split slider */}
          <div className="lg:col-span-5 relative">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1 px-3 py-1 text-[10px] font-mono font-bold uppercase rounded bg-brand-red/10 border border-brand-red/25 text-brand-red">
                <Trophy className="w-3.5 h-3.5" />
                Drag Slider: Before & After
              </span>
            </div>

            {/* Slide block container */}
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900 select-none">
              
              {/* BEFORE image (Left) */}
              <div className="absolute inset-0">
                <img
                  src={currentSuccessTestimonial.beforeImage || 'https://images.unsplash.com/photo-1505230895246-764734020ebd?q=80&w=1000&auto=format&fit=crop'}
                  alt="Before transformation figure"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-black/80 border border-white/10 px-3 py-1 rounded text-[10px] font-mono uppercase text-gray-400 font-bold">
                  Before Program
                </div>
              </div>

              {/* AFTER image (Right, clipped) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={currentSuccessTestimonial.afterImage || 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop'}
                  alt="After transformation figure"
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-brand-red border border-brand-red-light/20 px-3 py-1 rounded text-[10px] font-mono uppercase text-white font-bold">
                  After Evolution
                </div>
              </div>

              {/* Sliding handle bar line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-brand-red pointer-events-none z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Knob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-brand-red border-2 border-white text-white flex items-center justify-center text-xs shadow-2xl font-bold font-mono">
                  ↔
                </div>
              </div>

              {/* Real hidden input capture range */}
              <input
                id="before-after-drag-slider"
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
            </div>

            {/* Metric flag */}
            {currentSuccessTestimonial.successMetric && (
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-zinc-950 border border-brand-red/30 px-4 py-2 rounded-xl text-xs font-bold font-mono uppercase text-brand-red flex items-center gap-1.5 shadow-xl glow-red">
                <Dumbbell className="w-4 h-4" />
                {currentSuccessTestimonial.successMetric}
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
