import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Eye, X, Dumbbell, Map, Sparkles, Film } from 'lucide-react';
import { GALLERY } from '../data';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Facilities' | 'Equipment' | 'Classes'>('All');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const filterTabs = ['All', 'Facilities', 'Equipment', 'Classes'] as const;

  const filteredPhotos = GALLERY.filter((photo) => {
    return selectedCategory === 'All' || photo.category === selectedCategory;
  });

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      const nextIdx = activePhotoIndex === 0 ? filteredPhotos.length - 1 : activePhotoIndex - 1;
      setActivePhotoIndex(nextIdx);
    }
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      const nextIdx = activePhotoIndex === filteredPhotos.length - 1 ? 0 : activePhotoIndex + 1;
      setActivePhotoIndex(nextIdx);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">The Apex Campus</span>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
              VISUAL <span className="text-stroke-red text-white font-black">GALLERY</span>
            </h2>
            <p className="text-sm text-gray-400">
              Browse our premier training spaces. From custom lifting platform arrays to luxury recovery amenities.
            </p>
          </div>

          {/* Filtering Categories */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedCategory(tab)}
                className={`px-4 py-2 text-xs uppercase font-bold tracking-wider rounded-lg border transition-all cursor-pointer ${
                  selectedCategory === tab
                    ? 'bg-brand-red border-brand-red text-white'
                    : 'bg-black/30 border-white/5 text-gray-400 hover:border-white/15 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                onClick={() => setActivePhotoIndex(idx)}
                className="group rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-white/5 hover:border-brand-red/30 transition-all duration-300 relative cursor-zoom-in"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Grid Overlay with info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left" />
                
                <div className="absolute inset-x-5 bottom-5 flex justify-between items-end opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-brand-red font-bold">
                      {item.category}
                    </span>
                    <h4 className="font-display text-sm font-extrabold uppercase text-white mt-0.5 leading-tight">
                      {item.title}
                    </h4>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand-red/25">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Cinematic Video Walkthrough Tour Section */}
        <div className="pt-16 border-t border-white/5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red flex items-center justify-center gap-1.5">
              <Film className="w-4 h-4" />
              Immersive 4K Video Tour
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase text-white mt-1">
              TAKE A VIRTUAL TOUR
            </h3>
            <p className="text-sm text-gray-400 mt-2">
              Embark on a high-definition virtual flight through our pristine weight rooms, recovery suites, and private boxes.
            </p>
          </div>

          {/* Video Banner Play Card */}
          <div className="max-w-4xl mx-auto relative group rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute -inset-1 bg-brand-red/10 rounded-2xl blur-lg group-hover:bg-brand-red/25 transition duration-300" />
            
            <div className="relative aspect-video bg-neutral-950 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
                alt="Apex Iron Gym tour poster"
                className="w-full h-full object-cover opacity-60 scale-102 group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              {/* Overlay shadow shading */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* Play Trigger */}
              <button
                id="play-tour-video-btn"
                onClick={() => setVideoModalOpen(true)}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer glow-red border border-brand-red-light/20"
              >
                <Play className="w-8 h-8 text-white translate-x-0.5 shrink-0" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-left">
                <div>
                  <h4 className="font-display text-sm sm:text-lg font-bold text-white uppercase">
                    Apex Hybrid Club Walkthrough
                  </h4>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">Duration: 2 Minutes 15 Seconds • Captured in Ultra HD</p>
                </div>
                <span className="bg-black/60 backdrop-blur-md text-[10px] text-gray-300 border border-white/10 rounded px-2 py-1 font-mono uppercase">
                  4K Drone Film
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Fullscreen Photo Lightbox Modal */}
        <AnimatePresence>
          {activePhotoIndex !== null && (
            <div id="gallery-lightbox" className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
              <button
                id="close-lightbox-btn"
                onClick={() => setActivePhotoIndex(null)}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors border border-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full max-w-4xl max-h-[85vh] flex flex-col justify-center items-center">
                <img
                  src={filteredPhotos[activePhotoIndex].image}
                  alt={filteredPhotos[activePhotoIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/10"
                  referrerPolicy="no-referrer"
                />

                <div className="w-full text-left mt-4 max-w-2xl">
                  <span className="text-[9px] font-mono tracking-widest uppercase text-brand-red font-bold">
                    {filteredPhotos[activePhotoIndex].category}
                  </span>
                  <h4 className="font-display text-base sm:text-lg font-extrabold uppercase text-white mt-0.5">
                    {filteredPhotos[activePhotoIndex].title}
                  </h4>
                </div>

                {/* Lightbox slide controls */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:px-4 pointer-events-none">
                  <button
                    id="prev-lightbox-btn"
                    onClick={handlePrevPhoto}
                    className="p-3 bg-black/70 hover:bg-black/90 text-white border border-white/10 rounded-full transition-colors pointer-events-auto cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    id="next-lightbox-btn"
                    onClick={handleNextPhoto}
                    className="p-3 bg-black/70 hover:bg-black/90 text-white border border-white/10 rounded-full transition-colors pointer-events-auto cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* Cinematic Walkthrough Tour Video modal simulation */}
        <AnimatePresence>
          {videoModalOpen && (
            <div id="video-tour-modal" className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-3xl rounded-xl overflow-hidden glassmorphism shadow-2xl p-6 border border-white/10"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Now Streaming Virtual Tour
                  </span>
                  <button
                    id="close-video-modal"
                    onClick={() => setVideoModalOpen(false)}
                    className="p-1 text-gray-400 hover:text-white rounded hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Simulated playback panel */}
                <div className="relative aspect-video rounded-lg overflow-hidden bg-black border border-white/5 flex flex-col items-center justify-center">
                  <div className="absolute inset-0">
                    <img
                      src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000&auto=format&fit=crop"
                      alt="Active gym tour playback"
                      className="w-full h-full object-cover opacity-50 filter blur-xs animate-pulse"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="z-10 text-center p-6 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border-2 border-brand-red border-t-transparent animate-spin mb-4" />
                    <span className="text-xs font-mono text-gray-300 uppercase tracking-widest">Compiling HD Stream...</span>
                    <p className="text-[10px] text-gray-500 mt-1 max-w-xs">Initializing localized video frame pipeline. Presenting elite facilities walkthrough.</p>
                  </div>
                </div>

                <div className="mt-4 flex justify-between items-center text-xs text-gray-400">
                  <span>Apex Iron Facility Walkthrough HD</span>
                  <span>0:00 / 2:15</span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
