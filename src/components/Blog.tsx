import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, User, Clock, Heart, BookOpen, X, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Fitness' | 'Nutrition' | 'Lifestyle' | 'Workout Guides'>('All');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const categories = ['All', 'Fitness', 'Nutrition', 'Lifestyle', 'Workout Guides'] as const;

  const handleLikePost = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blog" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-0 left-0 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">The Iron Ledger</span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
            FITNESS & NUTRITION <span className="text-brand-red">BLOG</span>
          </h2>
          <p className="text-sm text-gray-400">
            Read scientifically certified workout guides, metabolic health summaries, and lifestyle advices straight from our coaching roster.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search bar input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
            <input
              type="text"
              placeholder="Search fitness guides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black border border-white/10 focus:border-brand-red text-white placeholder-gray-500 rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none transition-colors"
            />
          </div>

          {/* Filtering Category buttons */}
          <div className="flex overflow-x-auto gap-1.5 pb-2 md:pb-0 w-full md:w-auto scrollbar-none justify-start md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-3.5 py-1.5 text-[10px] uppercase font-bold tracking-widest rounded-full border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white border-white text-black font-extrabold'
                    : 'bg-transparent border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => {
              const isLiked = likedPosts[post.id];
              return (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setActiveArticle(post)}
                  className="group rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 hover:border-brand-red/20 transition-all duration-300 flex flex-col h-full text-left cursor-pointer"
                >
                  {/* Photo cover */}
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/30 to-transparent" />
                    
                    {/* Category Badge */}
                    <span className="absolute top-4 left-4 bg-brand-red/90 text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                      {post.category}
                    </span>
                  </div>

                  {/* Body details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Meta stats */}
                      <div className="flex items-center gap-4 text-[10px] text-gray-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-brand-red" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-brand-red" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-extrabold uppercase text-white tracking-wide leading-snug mb-2.5 group-hover:text-brand-red transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs text-gray-400 leading-relaxed mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Author Signature & Interaction */}
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-gray-500" />
                        <span className="text-[10px] font-mono text-gray-300 uppercase">By {post.author}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        {/* Like toggle */}
                        <button
                          id={`like-post-${post.id}`}
                          onClick={(e) => handleLikePost(post.id, e)}
                          className={`flex items-center gap-1.5 text-[10px] font-mono transition-colors focus:outline-none cursor-pointer ${
                            isLiked ? 'text-brand-red' : 'text-gray-500 hover:text-white'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-brand-red' : ''}`} />
                          <span>{post.likes + (isLiked ? 1 : 0)}</span>
                        </button>

                        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-gray-400 group-hover:text-white transition-colors">
                          Read
                          <BookOpen className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic Full Article Modal */}
        <AnimatePresence>
          {activeArticle && (
            <div id="blog-article-modal" className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md overflow-y-auto p-4 md:p-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                className="max-w-3xl mx-auto bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative mt-4 mb-8"
              >
                {/* Header photo cover */}
                <div className="h-64 sm:h-96 relative">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                  
                  {/* Close button inside modal */}
                  <button
                    id="close-article-modal"
                    onClick={() => setActiveArticle(null)}
                    className="absolute top-4 right-4 p-2 bg-black/85 hover:bg-black/100 text-white rounded-full transition-colors border border-white/10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-6 left-6 right-6 text-left">
                    <span className="bg-brand-red text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                      {activeArticle.category}
                    </span>
                    <h1 className="font-display text-xl sm:text-3xl md:text-4xl font-black uppercase text-white mt-2 leading-tight">
                      {activeArticle.title}
                    </h1>
                  </div>
                </div>

                {/* Article Info & Body */}
                <div className="p-6 sm:p-8 text-left">
                  <div className="flex flex-wrap items-center gap-6 text-xs text-gray-400 pb-5 mb-8 border-b border-white/10">
                    <span className="flex items-center gap-1.5 font-mono uppercase">
                      <User className="w-4 h-4 text-brand-red" />
                      Author: {activeArticle.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-brand-red" />
                      Published: {activeArticle.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-brand-red" />
                      {activeArticle.readTime}
                    </span>
                  </div>

                  {/* Complete markdown or text body */}
                  <div className="prose prose-invert max-w-none text-gray-300 text-sm sm:text-base leading-relaxed space-y-5">
                    {activeArticle.content.split('\n\n').map((paragraph, idx) => {
                      if (paragraph.startsWith('### ')) {
                        return (
                          <h3 key={idx} className="font-display text-lg sm:text-xl font-bold uppercase text-white pt-4">
                            {paragraph.replace('### ', '')}
                          </h3>
                        );
                      }
                      if (paragraph.startsWith('1. ') || paragraph.startsWith('* ')) {
                        return (
                          <ul key={idx} className="space-y-2.5 list-disc pl-5 py-2">
                            {paragraph.split('\n').map((item, itemIdx) => (
                              <li key={itemIdx} className="text-xs sm:text-sm text-gray-300">
                                {item.replace(/^(\d+\.\s+\*\*|\*\s+\*\*|\*\s+|\d+\.\s+)/, '').replace(/\*\*/g, '')}
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <p key={idx}>
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>

                  <div className="h-[1px] bg-white/10 my-8" />

                  {/* Back CTA */}
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => setActiveArticle(null)}
                      className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Blog list
                    </button>

                    <div className="text-xs font-mono text-brand-red">
                      APEX LEDGER 2026
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
