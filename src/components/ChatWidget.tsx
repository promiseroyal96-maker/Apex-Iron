import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, HelpCircle, PhoneCall } from 'lucide-react';
import { GYM_NAME, GYM_PHONE } from '../data';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: `Welcome to ${GYM_NAME}! I'm IronBot, your digital performance assistant. How can I help you transform today?`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom of chat
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    // Hide notification badge after first opening
    if (isOpen) {
      setShowNotification(false);
    }
  }, [isOpen]);

  const getBotResponse = (userText: string): string => {
    const text = userText.toLowerCase();
    
    if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
      return "Hello athlete! Ready to crush your goals? Ask me about our membership plans, trainer availability, class schedules, or opening hours!";
    }
    if (text.includes('price') || text.includes('pricing') || text.includes('cost') || text.includes('membership') || text.includes('join')) {
      return "We have three premium tiers: 'Iron Access' ($99/mo) for pure gym equipment access, 'Apex Elite' ($149/mo) with full group classes, and 'Black Diamond VIP' ($299/mo) with unlimited 1-on-1 elite training and luxury amenities. You can review and join plans directly in our Membership Section!";
    }
    if (text.includes('hours') || text.includes('open') || text.includes('time') || text.includes('schedule')) {
      return "Apex Iron is open 24/7 for Black Diamond VIPs! For standard members, our hours are: Weekdays (5:00 AM - 11:00 PM), Saturdays (6:00 AM - 10:00 PM), and Sundays (7:00 AM - 8:00 PM). Group classes run morning and evening!";
    }
    if (text.includes('trainer') || text.includes('coach') || text.includes('personal training')) {
      return "Our elite coaches (Marcus, Elena, Damien, and Sarah) are all certified specialists in Strength, Conditioning, CrossFit, and Yoga. Private training is included in VIP, or can be added to any plan for $75/session!";
    }
    if (text.includes('bmi') || text.includes('calculate')) {
      return "You can use our active BMI (Body Mass Index) Calculator located at the bottom of our Contact section to instantly find your range and get targeted program suggestions!";
    }
    if (text.includes('contact') || text.includes('phone') || text.includes('email') || text.includes('address')) {
      return `You can call us directly at ${GYM_PHONE} or email us at membership@apexiron.com. Our elite facility is located at 100 Olympic Boulevard, LA.`;
    }
    if (text.includes('trial') || text.includes('free') || text.includes('book')) {
      return "Yes! We offer a complimentary, full-access 1-day pass for local residents. Click 'Book a Free Trial' at the top of the page to register!";
    }

    return "That sounds like an amazing fitness target! To give you specific advice or schedule an elite assessment, leave your number or connect directly with our WhatsApp Support line via the top button inside this panel!";
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response after a delay
    setTimeout(() => {
      const responseText = getBotResponse(userMsg.text);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: responseText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question);
  };

  const handleWhatsAppRedirect = () => {
    const message = encodeURIComponent(`Hi ${GYM_NAME}! I'm interested in joining the gym and booking a free assessment session.`);
    window.open(`https://wa.me/18005550199?text=${message}`, '_blank');
  };

  return (
    <div id="chat-widget-root" className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Interactive Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-window-box"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-80 md:w-96 h-[480px] rounded-2xl overflow-hidden glassmorphism shadow-2xl flex flex-col border border-white/10 glow-red mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-neutral-900 via-zinc-900 to-black border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-black" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold tracking-wide text-white leading-tight">
                    APEX ASSISTANT
                  </h4>
                  <span className="text-[10px] text-emerald-400 font-medium">Online • Response instant</span>
                </div>
              </div>
              <button
                id="close-chat-widget"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Quick WhatsApp Link header */}
            <div className="bg-emerald-600/10 border-b border-emerald-500/10 px-4 py-2 flex justify-between items-center">
              <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Direct Agent Hotline
              </span>
              <button
                id="whatsapp-chat-redirect"
                onClick={handleWhatsAppRedirect}
                className="text-[10px] bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-1 px-3 rounded-full flex items-center gap-1 transition-all"
              >
                <PhoneCall className="w-3 h-3" />
                WhatsApp Chat
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-black/60 scrollbar-thin">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                    msg.sender === 'user' ? 'bg-zinc-800' : 'bg-brand-red/10 border border-brand-red/30'
                  }`}>
                    {msg.sender === 'user' ? (
                      <User className="w-3.5 h-3.5 text-gray-300" />
                    ) : (
                      <Bot className="w-3.5 h-3.5 text-brand-red" />
                    )}
                  </div>
                  <div>
                    <div className={`p-3 rounded-xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-brand-red text-white font-medium rounded-tr-none'
                        : 'bg-zinc-900 border border-white/5 text-gray-300 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="block text-[9px] text-gray-500 mt-1 text-right">{msg.time}</span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 max-w-[85%]">
                  <div className="w-6 h-6 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-brand-red" />
                  </div>
                  <div className="bg-zinc-900 border border-white/5 p-3 rounded-xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions list */}
            {messages.length < 4 && !isTyping && (
              <div className="p-2.5 bg-black/80 border-t border-white/5 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
                {[
                  'Membership Prices?',
                  'Gym Open Hours?',
                  'How to book trial?',
                  'Calculate my BMI',
                ].map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSuggestedQuestion(q)}
                    className="shrink-0 px-2.5 py-1 text-[10px] bg-zinc-900 hover:bg-zinc-800 text-gray-300 border border-white/5 rounded-full transition-all flex items-center gap-1"
                  >
                    <HelpCircle className="w-3 h-3 text-brand-red" />
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Form Input */}
            <form onSubmit={handleSendMessage} className="p-3 bg-zinc-950 border-t border-white/10 flex gap-2">
              <input
                type="text"
                placeholder="Type your fitness question..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 bg-black border border-white/15 focus:border-brand-red text-white placeholder-gray-500 rounded-lg px-3.5 py-2 text-xs focus:outline-none transition-colors"
              />
              <button
                id="send-chat-msg-btn"
                type="submit"
                className="w-8 h-8 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <div className="relative">
        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute -top-12 right-0 bg-brand-red text-white font-semibold text-xs py-1.5 px-3 rounded-lg shadow-xl whitespace-nowrap glow-red border border-brand-red-light/20 flex items-center gap-1.5 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              Need help? Chat live!
            </motion.div>
          )}
        </AnimatePresence>

        <button
          id="chat-widget-launcher-btn"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-transform active:scale-95 border cursor-pointer ${
            isOpen
              ? 'bg-zinc-900 border-white/20 hover:bg-zinc-800'
              : 'bg-brand-red border-brand-red-light/25 hover:bg-brand-red-dark glow-red hover:scale-105'
          }`}
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
