import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Target, Award, CheckCircle, Zap } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Shield,
      title: 'Elite Certified Trainers',
      description: 'All coaches hold certified CSCS or Level-3 credentials with years of real athletic background.',
    },
    {
      icon: Zap,
      title: 'Premium Machinery',
      description: 'Train with Olympic-standard bumper plates, customized steel dumbbells, and high-tech biomechanics cardio cages.',
    },
    {
      icon: Target,
      title: 'Personalized Programming',
      description: 'Get custom sheets tracking progressive overload and specialized organic macro calculations.',
    },
    {
      icon: Award,
      title: 'World Class Recovery',
      description: 'Decompress in our infrared cedar wood saunas and high-performance 45°F cold-plunge pools.',
    },
  ];

  const handleLearnMore = () => {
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
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Image Block */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1.5 bg-brand-red/20 rounded-2xl blur-lg group-hover:bg-brand-red/30 transition duration-300" />
            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-neutral-900 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1500&auto=format&fit=crop"
                alt="Athlete preparing to lift barbell"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Overlay shading */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-red font-bold">Inspiration</span>
                <p className="font-display text-lg font-bold text-white uppercase mt-1">"The only bad workout is the one that did not happen."</p>
              </div>
            </div>
          </div>

          {/* Text Story Block */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1 px-3 py-1 mb-4 text-[10px] font-semibold rounded-full bg-brand-red/10 text-brand-red border border-brand-red/25 uppercase tracking-wider font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              Our Story & Ethos
            </div>
            
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
              REDEFINING THE BOUNDARIES OF <span className="text-brand-red">HUMAN EXCELLENCE</span>
            </h2>

            <div className="space-y-4 text-gray-400 text-sm sm:text-base leading-relaxed">
              <p>
                Founded in 2014, Apex Iron is not just a gym—it is an elite athletic sanctuary. We was established with a singular, uncompromised goal: to build a state-of-the-art training environment where everyday athletes can discover their biological peak.
              </p>
              <p>
                We reject the cookie-cutter corporate model of casual fitness. Apex is for those who are serious about progress. By marrying heavy physical mechanical principles with meticulous scientific nutritional counseling, we enable life-changing, structural transformations.
              </p>
            </div>

            {/* Mission & Vision Mini Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-8 border-t border-white/10">
              <div>
                <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-white mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-3 bg-brand-red rounded" />
                  Our Mission
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  To provide absolute elite-level coaching, clinical body composition tracking, and uncompromised facilities that empower members to forge mental resilience and physical power.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-white mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-3 bg-white rounded" />
                  Our Vision
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  To construct a legendary global fitness community where performance is tracked, science guides programming, and members elevate one another into elite standard bearers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us Highlight cards */}
        <div className="pt-16 border-t border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">The Apex Advantage</span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase text-white mt-1.5">
              WHY ELITE ATHLETES CHOOSE US
            </h3>
            <p className="text-sm text-gray-400 mt-2">
              We stand distinct from casual fitness franchises. Every metric, machine, and coach is dialed to perfection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-white/3 border border-white/5 rounded-xl hover:border-brand-red/30 hover:bg-brand-red/5 transition-all duration-300 group text-left relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-brand-red/5 blur-xl group-hover:bg-brand-red/10 rounded-full" />
                <div className="w-11 h-11 rounded-lg bg-white/5 flex items-center justify-center mb-4 border border-white/10 group-hover:border-brand-red group-hover:bg-brand-red/10 transition-colors">
                  <item.icon className="w-5.5 h-5.5 text-gray-300 group-hover:text-brand-red transition-colors" />
                </div>
                <h4 className="font-display text-base font-extrabold uppercase tracking-wider text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              id="about-explore-services"
              onClick={handleLearnMore}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              Explore Our Custom Programs
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
