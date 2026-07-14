import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Dumbbell, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';
import { PricingPlan } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: PricingPlan | null;
  onSuccess: (name: string, planName: string) => void;
}

export default function RegistrationModal({ isOpen, onClose, selectedPlan, onSuccess }: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    planId: selectedPlan?.id || 'quarterly',
    billingCycle: selectedPlan?.billingCycle || 'monthly',
    fitnessGoal: 'muscle-building',
    experience: 'beginner',
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [memberId, setMemberId] = useState('');

  React.useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({
        ...prev,
        planId: selectedPlan.id,
      }));
    }
  }, [selectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;

    setIsSubmitting(true);
    
    // Simulate API registration call
    setTimeout(() => {
      setIsSubmitting(false);
      const randomId = 'APEX-' + Math.floor(100000 + Math.random() * 900000);
      setMemberId(randomId);
      setShowPass(true);
      onSuccess(formData.name, selectedPlan?.name || 'Apex Elite');
    }, 1500);
  };

  const selectedPlanName = () => {
    if (formData.planId === 'monthly') return 'Iron Access';
    if (formData.planId === 'quarterly') return 'Apex Elite';
    return 'Black Diamond VIP';
  };

  const getPriceText = () => {
    if (formData.planId === 'monthly') return '$99/mo';
    if (formData.planId === 'quarterly') return '$149/mo';
    return '$299/mo';
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="reg-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          id="reg-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl overflow-hidden rounded-2xl glassmorphism glow-red"
        >
          {/* Header Bar decoration */}
          <div className="h-1.5 w-full bg-brand-red" />

          {/* Close Button */}
          <button
            id="close-reg-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 transition-colors rounded-full hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          {!showPass ? (
            <div className="p-6 md:p-8">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-semibold rounded-full bg-brand-red/10 text-brand-red border border-brand-red/20">
                  <Dumbbell className="w-3.5 h-3.5" />
                  Apex Iron Club Registration
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
                  Begin Your Evolution
                </h3>
                <p className="mt-1 text-sm text-gray-400">
                  Fill out the credential details below to provision your digital member token.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-red transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="johndoe@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-red transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand-red transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">Selected Plan tier</label>
                    <select
                      value={formData.planId}
                      onChange={(e) => setFormData({ ...formData, planId: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-brand-red transition-colors text-sm cursor-pointer"
                    >
                      <option value="monthly">Iron Access (Basic) — $99/mo</option>
                      <option value="quarterly">Apex Elite (Standard) — $149/mo</option>
                      <option value="vip">Black Diamond VIP (All-inclusive) — $299/mo</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">Primary Fitness Goal</label>
                    <select
                      value={formData.fitnessGoal}
                      onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-brand-red transition-colors text-sm cursor-pointer"
                    >
                      <option value="muscle-building">Muscle Hypertrophy & Power</option>
                      <option value="weight-loss">Caloric Shred & Body Fat Loss</option>
                      <option value="crossfit">CrossFit Conditioning</option>
                      <option value="flexibility">Yoga & Mobility Restoration</option>
                      <option value="general">Overall Cardiac Health</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">Experience Level</label>
                    <div className="flex gap-2">
                      {['beginner', 'intermediate', 'advanced'].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setFormData({ ...formData, experience: lvl })}
                          className={`flex-1 py-2.5 capitalize text-xs font-semibold rounded-lg border transition-all ${
                            formData.experience === lvl
                              ? 'bg-brand-red/15 border-brand-red text-white font-bold'
                              : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Simulated Payment Notice */}
                <div className="flex items-start gap-3 p-3.5 bg-white/5 border border-white/10 rounded-lg">
                  <CreditCard className="w-5 h-5 text-brand-red mt-0.5 shrink-0" />
                  <div className="text-xs text-gray-400">
                    <span className="font-semibold text-white">Payment Method Setup:</span> You will complete payment setup at the gym reception desk using credit card or bank details. There is no charge processed today.
                  </div>
                </div>

                {/* Consent checkbox */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-1 accent-brand-red rounded border-white/10"
                  />
                  <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors select-none">
                    I agree to the <span className="text-brand-red hover:underline">Terms & Conditions</span> and <span className="text-brand-red hover:underline">Physical Waiver Agreement</span>. I certify that I am over 18 and physically capable of progressive exertion.
                  </span>
                </label>

                {/* Submit button */}
                <button
                  id="submit-reg-btn"
                  type="submit"
                  disabled={isSubmitting || !formData.consent}
                  className="w-full py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white bg-brand-red hover:bg-brand-red-dark disabled:bg-gray-800 disabled:text-gray-500 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-red/25 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Provisioning Pass...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      Confirm & Generate Member Pass
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* Digital Pass Ticket Output */
            <div className="p-6 md:p-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-emerald-400" />
              </div>
              
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white mb-1">
                Welcome to the Dynasty
              </h3>
              <p className="text-sm text-gray-400 mb-6 max-w-sm">
                Congratulations, <span className="font-semibold text-white">{formData.name}</span>! Your membership pass has been successfully provisioned. Present this to reception on your first visit.
              </p>

              {/* Digital Card Pass */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 100 }}
                className="w-full max-w-sm relative rounded-xl overflow-hidden bg-gradient-to-br from-neutral-900 via-zinc-950 to-neutral-900 border border-white/20 p-6 shadow-2xl text-left"
              >
                {/* Accent glows */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/10 blur-2xl rounded-full" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-rose-500/5 blur-2xl rounded-full" />

                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-display text-lg font-bold tracking-widest text-white leading-none">
                      APEX IRON
                    </h4>
                    <span className="text-[9px] uppercase tracking-widest text-brand-red font-mono font-bold">
                      Elite Athletic Token
                    </span>
                  </div>
                  <Sparkles className="w-5 h-5 text-brand-red animate-pulse" />
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-gray-500 font-mono">Member Name</span>
                    <span className="text-sm font-semibold text-white uppercase tracking-wide">{formData.name}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-gray-500 font-mono">Access Plan</span>
                      <span className="text-xs font-semibold text-brand-red uppercase">{selectedPlanName()}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-gray-500 font-mono">Cost Equiv.</span>
                      <span className="text-xs font-semibold text-white font-mono">{getPriceText()}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-gray-500 font-mono">Token Serial</span>
                      <span className="text-xs font-mono text-gray-300">{memberId}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-gray-500 font-mono">Status</span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        ACTIVE PASS
                      </span>
                    </div>
                  </div>
                </div>

                {/* Simulated Barcode */}
                <div className="bg-white p-3 rounded-md flex flex-col items-center">
                  <div className="w-full h-10 flex items-stretch gap-0.5 mb-1 select-none">
                    {/* Render random stripes */}
                    {Array.from({ length: 42 }).map((_, idx) => {
                      const widthClass = idx % 3 === 0 ? 'w-1.5' : idx % 5 === 0 ? 'w-2' : 'w-0.5';
                      const bgClass = [0, 4, 9, 14, 15, 21, 22, 28, 33, 34, 40].includes(idx) ? 'bg-transparent' : 'bg-black';
                      return <div key={idx} className={`${widthClass} ${bgClass}`} />;
                    })}
                  </div>
                  <span className="text-[10px] font-mono text-black tracking-widest">{memberId}</span>
                </div>
              </motion.div>

              <button
                id="finish-reg-btn"
                onClick={onClose}
                className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Close & Enter Site
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
