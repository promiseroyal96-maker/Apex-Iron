import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Dumbbell, Sparkles, Scale, Info, ArrowUpRight } from 'lucide-react';
import { GYM_ADDRESS, GYM_EMAIL, GYM_PHONE } from '../data';

export default function Contact() {
  // Form state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Membership',
    message: '',
  });

  // BMI Calculator State
  const [bmiSystem, setBmiSystem] = useState<'imperial' | 'metric'>('imperial');
  const [weight, setWeight] = useState(175); // lbs or kg
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(10);
  const [heightCm, setHeightCm] = useState(178);
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState<'Underweight' | 'Normal' | 'Overweight' | 'Obese' | null>(null);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'Membership', message: '' });
    }, 3000);
  };

  const calculateBMI = () => {
    let score = 0;
    if (bmiSystem === 'imperial') {
      const totalInches = heightFt * 12 + heightIn;
      if (totalInches > 0) {
        score = (weight / (totalInches * totalInches)) * 703;
      }
    } else {
      if (heightCm > 0) {
        const heightMeters = heightCm / 100;
        score = weight / (heightMeters * heightMeters);
      }
    }

    if (score > 0) {
      const finalScore = parseFloat(score.toFixed(1));
      setBmiResult(finalScore);

      if (finalScore < 18.5) {
        setBmiCategory('Underweight');
      } else if (finalScore >= 18.5 && finalScore < 25) {
        setBmiCategory('Normal');
      } else if (finalScore >= 25 && finalScore < 30) {
        setBmiCategory('Overweight');
      } else {
        setBmiCategory('Obese');
      }
    }
  };

  const getBmiCoachingAdvice = () => {
    if (!bmiCategory) return '';
    switch (bmiCategory) {
      case 'Underweight':
        return 'Focus: Hypertrophy & Caloric Surplus. We recommend our [Muscle Building & Nutrition Coaching] to safely pack on lean muscle mass.';
      case 'Normal':
        return 'Focus: Maintenance & Athletics. Your range is optimal! We recommend joining our [Apex CrossFit] or advanced [Strength & Powerlifting] to maximize output.';
      case 'Overweight':
        return 'Focus: Caloric Shred & MetCon. We recommend our customized [Weight Loss Programs] and high-tempo group conditioning.';
      case 'Obese':
        return 'Focus: Metabolic Restoration & Fat Shred. Work 1-on-1 with our [Personal Training Coaches] and Register with our Registered Dietitian for sustainable wellness.';
      default:
        return '';
    }
  };

  const getBmiCategoryColor = () => {
    if (!bmiCategory) return '';
    switch (bmiCategory) {
      case 'Underweight': return 'text-amber-400';
      case 'Normal': return 'text-emerald-400';
      case 'Overweight': return 'text-orange-400';
      case 'Obese': return 'text-brand-red font-bold';
      default: return '';
    }
  };

  const openMapDirections = () => {
    window.open('https://maps.google.com/?q=Los+Angeles+Olympic+Boulevard', '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">Contact Desk & Assessment</span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
            CONNECT WITH <span className="text-stroke-red text-white font-black">APEX IRON</span>
          </h2>
          <p className="text-sm text-gray-400">
            Submit a membership inquiry, claim your complimentary free trial pass, or run an assessment on your BMI metrics below.
          </p>
        </div>

        {/* Top Segment: Contact details + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-24 max-w-6xl mx-auto">
          
          {/* Left Block: Credentials & Schedule */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left space-y-8">
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red flex items-center gap-1.5">
                <Dumbbell className="w-4 h-4" />
                Apex HQ Details
              </span>
              
              <h3 className="font-display text-2xl font-black uppercase text-white tracking-wide">
                WE ARE ALWAYS READY TO COACH
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Have specific questions about corporate billing accounts or trainer session schedules? Get in touch with our receptionist desk.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-red shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-500">Call Us Direct</span>
                  <a href={`tel:${GYM_PHONE}`} className="text-sm font-semibold text-white hover:text-brand-red transition-colors">{GYM_PHONE}</a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-red shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-500">Email Address</span>
                  <a href={`mailto:${GYM_EMAIL}`} className="text-sm font-semibold text-white hover:text-brand-red transition-colors">{GYM_EMAIL}</a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-red shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-500">Apex Facility location</span>
                  <address className="text-xs font-semibold text-white not-italic leading-normal">{GYM_ADDRESS}</address>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-red shrink-0">
                  <Clock className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-500">Operating hours</span>
                  <p className="text-xs text-gray-300">
                    Weekdays: <span className="font-semibold text-white">5:00 AM - 11:00 PM</span><br />
                    Saturdays: <span className="font-semibold text-white">6:00 AM - 10:00 PM</span><br />
                    Sundays: <span className="font-semibold text-white">7:00 AM - 8:00 PM</span><br />
                    <span className="text-[10px] text-brand-red font-bold font-mono">VIP Access: 24 Hours Unrestricted</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Functional Contact Form */}
          <div className="lg:col-span-7 bg-zinc-950 p-6 md:p-8 rounded-2xl border border-white/5 text-left flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleFormSubmit}
                  className="space-y-4"
                >
                  <h4 className="font-display text-lg font-bold uppercase text-white mb-2">
                    Inquire Online / Request Free Trial Pass
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 bg-black border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-brand-red text-xs transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 bg-black border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-brand-red text-xs transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2 bg-black border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-brand-red text-xs transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Subject Interest</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-brand-red text-xs cursor-pointer"
                      >
                        <option value="Membership">Membership Inquiry</option>
                        <option value="Trial">Book Free 1-Day Trial</option>
                        <option value="Personal Coaching">Personal 1-on-1 Coaching</option>
                        <option value="Feedback">Inquire Corporate Account</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Inquiry Message</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder="Share your physical goals or specific question..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-black border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-brand-red text-xs transition-colors resize-none"
                    />
                  </div>

                  <button
                    id="submit-contact-btn"
                    type="submit"
                    className="w-full py-3 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-brand-red/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Transmit Inquiry
                  </button>
                </motion.form>
              ) : (
                /* Success placeholder */
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="py-12 text-center flex flex-col items-center justify-center"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-4 animate-bounce" />
                  <h4 className="font-display text-lg font-bold uppercase text-white mb-1">Inquiry Dispatched!</h4>
                  <p className="text-xs text-gray-400 max-w-sm">
                    Thank you. Your message has been routed to our Membership Desk. One of our performance agents will email or call you within 12 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Middle Segment: Google Maps custom interactive dark component */}
        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden border border-white/10 bg-neutral-950 mb-24 relative shadow-2xl">
          {/* Map Image Placeholder (stylized dark design) */}
          <div className="h-64 sm:h-80 relative overflow-hidden flex flex-col items-center justify-center bg-[#111]">
            {/* Visual Grid Backdrop simulating map lines */}
            <div className="absolute inset-0 bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />

            {/* Stylized visual PIN */}
            <div className="z-10 text-center relative flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center shadow-2xl shadow-brand-red/30 mb-2"
              >
                <MapPin className="w-6 h-6 text-brand-red" />
              </motion.div>
              <h4 className="font-display text-base font-extrabold uppercase text-white tracking-wider">
                APEX ATHLETIC CAMPUS
              </h4>
              <p className="text-[10px] text-gray-400 mt-0.5">{GYM_ADDRESS}</p>
            </div>

            {/* Bottom panel */}
            <div className="absolute bottom-4 right-4 z-10 flex gap-2">
              <button
                id="google-maps-redirect"
                onClick={openMapDirections}
                className="px-4 py-2 bg-black border border-white/10 hover:border-brand-red hover:bg-brand-red/5 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>Navigate Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-red" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Segment: Advanced active BMI Calculator */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-neutral-900 to-zinc-950 p-6 md:p-8 rounded-2xl border border-white/5 relative shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 blur-2xl rounded-full" />
          
          <div className="flex flex-col md:flex-row gap-8 items-center text-left">
            
            {/* Calculator Inputs panel */}
            <div className="flex-1 space-y-5 w-full">
              <div className="flex items-center gap-2">
                <Scale className="w-5.5 h-5.5 text-brand-red" />
                <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white leading-none">
                  METABOLIC BMI CALCULATOR
                </h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Determine your Body Mass Index (BMI) instantly. Select your system, enter metrics, and get a recommended physical path.
              </p>

              {/* System selector */}
              <div className="flex gap-2">
                {['imperial', 'metric'].map((sys) => (
                  <button
                    key={sys}
                    onClick={() => {
                      setBmiSystem(sys as 'imperial' | 'metric');
                      setWeight(sys === 'imperial' ? 175 : 80);
                      setBmiResult(null);
                      setBmiCategory(null);
                    }}
                    className={`px-3 py-1.5 capitalize text-[10px] font-bold tracking-widest rounded border transition-all cursor-pointer ${
                      bmiSystem === sys
                        ? 'bg-brand-red border-brand-red text-white'
                        : 'bg-black/40 border-white/5 text-gray-400'
                    }`}
                  >
                    {sys} System
                  </button>
                ))}
              </div>

              {/* Imperial Inputs */}
              {bmiSystem === 'imperial' ? (
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block mb-1 text-[9px] uppercase tracking-wider text-gray-500 font-bold">Weight (lbs)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded text-white text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-[9px] uppercase tracking-wider text-gray-500 font-bold">Height (feet)</label>
                    <input
                      type="number"
                      value={heightFt}
                      onChange={(e) => setHeightFt(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded text-white text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-[9px] uppercase tracking-wider text-gray-500 font-bold">Height (inches)</label>
                    <input
                      type="number"
                      value={heightIn}
                      onChange={(e) => setHeightIn(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded text-white text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>
                </div>
              ) : (
                /* Metric Inputs */
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-[9px] uppercase tracking-wider text-gray-500 font-bold">Weight (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded text-white text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-[9px] uppercase tracking-wider text-gray-500 font-bold">Height (cm)</label>
                    <input
                      type="number"
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded text-white text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>
                </div>
              )}

              <button
                id="calculate-bmi-btn"
                onClick={calculateBMI}
                className="w-full py-2.5 bg-white text-black hover:bg-brand-red hover:text-white font-extrabold text-xs uppercase tracking-wider rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Analyze BMI Metrics
              </button>
            </div>

            {/* Assessment outputs card details */}
            <div className="w-full md:w-80 bg-black/60 border border-white/5 rounded-xl p-5 shrink-0 flex flex-col justify-center min-h-[220px]">
              {bmiResult !== null && bmiCategory !== null ? (
                <div className="space-y-4">
                  <div>
                    <span className="block text-[9px] uppercase font-mono tracking-wider text-gray-500 font-bold">Computed Score</span>
                    <span className="text-4xl font-black text-white font-mono">{bmiResult}</span>
                  </div>

                  <div className="py-2.5 px-3.5 bg-white/5 border border-white/10 rounded-lg">
                    <span className="block text-[9px] uppercase tracking-wider text-gray-500">Category Classification</span>
                    <span className={`text-sm font-extrabold uppercase tracking-wider ${getBmiCategoryColor()}`}>
                      {bmiCategory}
                    </span>
                  </div>

                  <div className="flex gap-2 items-start p-2 bg-brand-red/5 border border-brand-red/10 rounded text-left">
                    <Info className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                    <p className="text-[10px] text-gray-300 leading-normal">
                      {getBmiCoachingAdvice()}
                    </p>
                  </div>
                </div>
              ) : (
                /* Empty state prompt */
                <div className="text-center py-6 flex flex-col items-center">
                  <Scale className="w-8 h-8 text-gray-600 mb-2" />
                  <span className="text-xs uppercase font-bold text-gray-400">Awaiting Calculations</span>
                  <p className="text-[10px] text-gray-500 mt-1 max-w-xs">Enter your physical dimensions and click calculate to view classification analysis.</p>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
