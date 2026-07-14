import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Schedule from './components/Schedule';
import Pricing from './components/Pricing';
import Trainers from './components/Trainers';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import RegistrationModal from './components/RegistrationModal';
import { PricingPlan } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [regModalOpen, setRegModalOpen] = useState(false);
  const [selectedPlanForReg, setSelectedPlanForReg] = useState<PricingPlan | null>(null);

  // Active section scroll tracking
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'services',
      'schedule',
      'membership',
      'trainers',
      'gallery',
      'testimonials',
      'blog',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // Header threshold offset

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenJoinWithPlan = (plan: PricingPlan) => {
    setSelectedPlanForReg(plan);
    setRegModalOpen(true);
  };

  const handleOpenJoinNow = () => {
    setSelectedPlanForReg(null); // defaults to Apex Elite standard
    setRegModalOpen(true);
  };

  const handleRegistrationSuccess = (name: string, planName: string) => {
    console.log(`Successfully registered: ${name} to ${planName}`);
  };

  return (
    <div id="apex-gym-app-container" className="min-h-screen bg-[#050505] text-f5f5f5 selection:bg-brand-red selection:text-white antialiased overflow-hidden">
      
      {/* Sticky Header Navigation */}
      <Header onJoinClick={handleOpenJoinNow} activeSection={activeSection} />

      {/* Main Sections flow */}
      <main>
        {/* 1. Home stage */}
        <Hero onJoinClick={handleOpenJoinNow} />

        {/* 2. About Us */}
        <About />

        {/* 4. Services Grid */}
        <Services />

        {/* 5. Class Schedule calendar */}
        <Schedule />

        {/* 3. Membership pricing cards */}
        <Pricing onJoinClick={handleOpenJoinWithPlan} />

        {/* 6. Trainers profiles */}
        <Trainers />

        {/* 7. Gallery masonry */}
        <Gallery />

        {/* 8. Testimonials reviews */}
        <Testimonials />

        {/* 9. Blog tips */}
        <Blog />

        {/* FAQ Accordion collapsible */}
        <FAQ />

        {/* 10. Contact form & Map & BMI Calculator */}
        <Contact />
      </main>

      {/* Footer credits and newsletter */}
      <Footer />

      {/* Floating interactive help widget (collapsible chatbot) */}
      <ChatWidget />

      {/* Membership registration overlay pass generator */}
      <RegistrationModal
        isOpen={regModalOpen}
        onClose={() => setRegModalOpen(false)}
        selectedPlan={selectedPlanForReg}
        onSuccess={handleRegistrationSuccess}
      />

    </div>
  );
}
