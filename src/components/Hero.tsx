import React from 'react';
import { Sparkles, ArrowDownCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onScheduleClick: () => void;
  setTab: (tab: string) => void;
}

export default function Hero({ onScheduleClick, setTab }: HeroProps) {
  return (
    <header className="relative min-h-[92vh] sm:min-h-[95vh] md:min-h-screen flex items-center overflow-hidden bg-slate-900 z-10">
      
      {/* Background Image with Deep Blue-Teal Gradient Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img 
          alt="Premium dental clinic technology background" 
          className="w-full h-full object-cover opacity-45 mix-blend-overlay"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBUfMiJzRshQ3ONOdqK7Sy0eVABwcCXEmZEGwoyXvQRQ-bH5-RyjVCdMdY5g9qQRG91cQ7-__4q7dLjQMPLnbn8mANutLi89ArBcZaW4B8zQXE28-NdOOnbejU3ymC9lr4AKQM8US5GcLSD1BZs_RZjUCusy879Tye0b6sWiWTEMfcYvnkEUpjLLEa7GC04aMczAbF5Qo2ENEMCHhdP68EI3YG7iZlN06Gk3m6xv_IevvNREZh-pwjQ4n0-k1FOGtxShNa77fXzePx"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#112233]/95 via-[#17333a]/90 to-[#122b31]/80"></div>
      </div>

      {/* Floating Sparkles decorative effect */}
      <div className="absolute top-[25%] right-[15%] w-64 h-64 bg-brand/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[5%] w-80 h-80 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-36">
        <div className="max-w-4xl text-left">
          
          {/* Accent sub-tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 bg-[#F2A668]/15 border border-[#F2A668]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#F2A668] tracking-wider uppercase mb-6 inline-flex"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Premium Dental Hospitality & Cosmetics</span>
          </motion.div>

          {/* Master Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-[1.12]"
          >
            Creating Confident &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-brand-peach">Healthy Smiles</span>
          </motion.h1>

          {/* Descriptive text */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mb-12 sm:mb-14 leading-relaxed font-sans"
          >
            Advanced dental care, cosmetic dentistry, teeth whitening, implants, and family dental services delivered with perfectionist precision and restorative comfort.
          </motion.p>

          {/* Buttons/CTA row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <button
              id="hero-btn-schedule"
              onClick={onScheduleClick}
              className="bg-[#F2A668] hover:bg-[#E08A44] hover:shadow-brand/20 hover:shadow-xl text-white px-8 py-4 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-lg active:scale-95 focus:outline-none cursor-pointer flex items-center gap-2"
            >
              Schedule Consultation
            </button>
            <button
              id="hero-btn-services"
              onClick={() => {
                const svcsElement = document.getElementById('services-section');
                if (svcsElement) {
                  svcsElement.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setTab('services');
                }
              }}
              className="border border-white/20 hover:border-white hover:bg-white/5 text-white px-7 py-4 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all focus:outline-none cursor-pointer flex items-center gap-2"
            >
              <span>Explore services</span>
              <ArrowDownCircle className="w-4 h-4 text-brand" />
            </button>
          </motion.div>

        </div>
      </div>

      {/* Elegant Curved Cutout Transition to Next Section */}
      <div className="absolute bottom-0 left-0 w-full leading-none z-20 pointer-events-none select-none">
        <svg 
          className="relative block w-full h-[80px] sm:h-[120px] md:h-[180px] lg:h-[220px]" 
          preserveAspectRatio="none" 
          viewBox="0 0 1200 120" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,0 C150,110 400,120 600,120 C800,120 1050,110 1200,0 L1200,120 L0,120 Z" fill="#F9FAFB"></path>
          <path className="opacity-40" d="M0,0 C150,110 400,120 600,120 C800,120 1050,110 1200,0" fill="none" stroke="#F2A668" strokeWidth="2.5"></path>
        </svg>
      </div>

    </header>
  );
}
