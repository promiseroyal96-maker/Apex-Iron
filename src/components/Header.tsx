import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Dumbbell, Sparkles } from 'lucide-react';
import { GYM_NAME } from '../data';

interface HeaderProps {
  onJoinClick: () => void;
  activeSection: string;
}

export default function Header({ onJoinClick, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Schedule', id: 'schedule' },
    { label: 'Membership', id: 'membership' },
    { label: 'Trainers', id: 'trainers' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        id="main-app-header"
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 ${
          isScrolled
            ? 'glassmorphism border-b border-white/10 py-3.5 shadow-2xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-red flex items-center justify-center shadow-lg shadow-brand-red/20 group-hover:scale-105 transition-transform">
              <Dumbbell className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <span className="block font-display text-lg font-extrabold tracking-widest text-white leading-none">
                {GYM_NAME}
              </span>
              <span className="text-[9px] font-mono tracking-widest text-brand-red font-bold uppercase">
                Hybrid Athletics
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-1.5 text-xs uppercase font-bold tracking-wider transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-brand-red' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-red"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Call */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="trial-cta-nav"
              onClick={() => handleNavClick('contact')}
              className="text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              Book Free Trial
            </button>
            <button
              id="join-cta-nav"
              onClick={onJoinClick}
              className="px-5 py-2 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-lg hover:shadow-brand-red/25 cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Join Now
            </button>
          </div>

          {/* Mobile Hamburguer Trigger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[70px] left-0 w-full z-40 lg:hidden glassmorphism-strong border-b border-white/10"
          >
            <div className="px-4 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`py-2.5 px-4 text-xs uppercase font-bold tracking-wider rounded-lg text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-brand-red/15 text-brand-red border border-brand-red/35'
                          : 'bg-black/30 text-gray-300 hover:text-white hover:bg-white/5 border border-white/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="h-[1px] bg-white/10 my-4" />

              <div className="flex flex-col gap-2.5">
                <button
                  id="mobile-trial-cta"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleNavClick('contact');
                  }}
                  className="w-full py-3 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all border border-white/10 text-center cursor-pointer"
                >
                  Book Free Trial
                </button>
                <button
                  id="mobile-join-cta"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onJoinClick();
                  }}
                  className="w-full py-3.5 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-lg text-center flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Join Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
