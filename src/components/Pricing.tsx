import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Dumbbell, Sparkles, AlertCircle, Calendar } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data';
import { PricingPlan } from '../types';

interface PricingProps {
  onJoinClick: (plan: PricingPlan) => void;
}

export default function Pricing({ onJoinClick }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');

  const plans = MEMBERSHIP_PLANS(billingCycle);

  return (
    <section id="membership" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      {/* Decorative Glowing Elements */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">Membership Account Tiers</span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
            CHOOSE YOUR <span className="text-stroke-red text-white font-black">MEMBERSHIP</span>
          </h2>
          <p className="text-sm text-gray-400">
            Ditch contracts. All monthly options run month-to-month. Opting for annual billing grants an automatic 20% discount.
          </p>

          {/* Billing Toggle Switch */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-xs uppercase font-bold tracking-wider transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-500'}`}>
              Billed Monthly
            </span>
            
            <button
              id="billing-cycle-toggle-btn"
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annually' : 'monthly')}
              className="w-14 h-8 bg-zinc-800 rounded-full p-1 relative flex items-center transition-colors focus:outline-none cursor-pointer"
            >
              <motion.div
                layout
                className="w-6 h-6 bg-brand-red rounded-full"
                animate={{ x: billingCycle === 'monthly' ? 0 : 24 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>

            <span className={`text-xs uppercase font-bold tracking-wider transition-colors flex items-center gap-1.5 ${billingCycle === 'annually' ? 'text-white' : 'text-gray-500'}`}>
              Billed Annually
              <span className="bg-brand-red/15 text-brand-red border border-brand-red/20 text-[9px] font-mono px-2 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan) => {
            const isVip = plan.isVip;
            const popular = plan.popular;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-6 md:p-8 flex flex-col justify-between relative transition-all duration-300 text-left h-full ${
                  popular
                    ? 'bg-neutral-900/90 border-2 border-brand-red scale-105 shadow-2xl shadow-brand-red/10'
                    : 'bg-zinc-950/70 border border-white/5 hover:border-white/10'
                }`}
              >
                {/* Popular Badge indicator */}
                {popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-red text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1.5 glow-red shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    Most Demanded
                  </span>
                )}

                {/* VIP badge */}
                {isVip && (
                  <span className="absolute top-4 right-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                    Black Diamond VIP
                  </span>
                )}

                <div>
                  {/* Plan Name */}
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-brand-red">
                    {plan.id === 'monthly' ? 'Core Tier' : plan.id === 'quarterly' ? 'Complete Access' : 'Luxury Hybrid'}
                  </span>
                  
                  <h3 className="font-display text-2xl font-black uppercase text-white mt-1 leading-none">
                    {plan.name}
                  </h3>

                  {/* Price display block */}
                  <div className="my-6">
                    <div className="flex items-baseline gap-1.5 text-white">
                      <span className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
                        ${plan.price}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">/ month</span>
                    </div>

                    {billingCycle === 'annually' && (
                      <span className="block text-[10px] text-brand-red font-semibold mt-1 font-mono uppercase tracking-wide">
                        Billed annually (${plan.price * 12}/year)
                      </span>
                    )}
                  </div>

                  <div className="h-[1px] bg-white/10 my-6" />

                  {/* Feature Bullets */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs text-gray-300">
                        <span className={`w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          popular ? 'bg-brand-red/10 text-brand-red' : 'bg-white/5 text-gray-400'
                        }`}>
                          <Check className="w-3 h-3 text-current" />
                        </span>
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing select button action */}
                <button
                  id={`select-pricing-${plan.id}`}
                  onClick={() => onJoinClick(plan)}
                  className={`w-full py-4 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    popular
                      ? 'bg-brand-red hover:bg-brand-red-dark text-white font-extrabold shadow-lg shadow-brand-red/20'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  <Dumbbell className="w-4 h-4" />
                  Select & Register
                </button>
              </div>
            );
          })}
        </div>

        {/* Custom Comparison Matrix Accordion link teaser */}
        <div className="mt-16 text-center max-w-xl mx-auto p-4 bg-white/3 border border-white/5 rounded-xl flex items-center gap-3.5">
          <Calendar className="w-5 h-5 text-brand-red shrink-0" />
          <p className="text-xs text-gray-400 text-left">
            Need custom pricing structures for corporate brackets or groups above 5 members? Connect with our desk directly or send us an inquiry below!
          </p>
        </div>

      </div>
    </section>
  );
}
