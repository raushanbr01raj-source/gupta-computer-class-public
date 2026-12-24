import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { instituteInfo, heroBanners } from '../../data/instituteData';

interface HeroProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnrollModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [chatStep, setChatStep] = useState(0);

  useEffect(() => {
    const bannerTimer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroBanners.length);
    }, 5000); // 5 seconds for Netflix/Amazon feel
    
    return () => {
      clearInterval(bannerTimer);
    };
  }, []);

  useEffect(() => {
    // Loop chat sequence
    const sequenceTimer = setInterval(() => {
      setChatStep(0);
      const t1 = setTimeout(() => setChatStep(1), 500);
      const t2 = setTimeout(() => setChatStep(2), 2500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }, 7000); // 7 seconds per full cycle

    // Initial run
    const subTimer1 = setTimeout(() => setChatStep(1), 500);
    const subTimer2 = setTimeout(() => setChatStep(2), 2500);

    return () => {
      clearInterval(sequenceTimer);
      clearTimeout(subTimer1);
      clearTimeout(subTimer2);
    };
  }, []);

  // Fast and snappy variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.1 } 
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, opacity: 1, 
      transition: { type: "spring", stiffness: 400, damping: 20 } 
    }
  };

  return (
    <section id="home" className="pt-24 sm:pt-40 pb-4 sm:pb-16 transition-colors duration-300 border-b border-slate-200 dark:border-white/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
        
        {/* ================================================================== */}
        {/* 1. HERO CAROUSEL BANNER                                            */}
        {/* ================================================================== */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-[#facc15]/20 dark:shadow-[0_0_30px_rgba(250,204,21,0.1)]"
        >
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className={`p-3 sm:p-10 lg:p-12 sm:min-h-[380px] lg:min-h-[320px] flex flex-col justify-center bg-gradient-to-r ${heroBanners[currentSlide].bgColor} text-white transition-all duration-500`}
            >
              {/* Top badges row */}
              <div className="flex items-center justify-between gap-2 mb-2 sm:mb-6">
                <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1 rounded-full bg-white/20 backdrop-blur-md text-amber-300 text-[8.5px] sm:text-xs font-extrabold tracking-wider border border-white/30">
                  <Sparkles className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-amber-300" />
                  <span>{heroBanners[currentSlide].badge}</span>
                </div>
                <span className="px-2.5 sm:px-3 py-1 sm:py-1 rounded-md sm:rounded-lg bg-orange-500 text-white font-extrabold text-[8.5px] sm:text-[11px] uppercase tracking-wider shadow-md">
                  {heroBanners[currentSlide].tag}
                </span>
              </div>

              {/* ALWAYS side-by-side grid — 7+5 columns on all sizes */}
              <div className="grid grid-cols-12 gap-2 sm:gap-8 items-center flex-1">

                {/* Left: course info */}
                <div className="col-span-7 space-y-1.5 sm:space-y-4">
                  <div>
                    <span className="text-[8px] sm:text-xs font-bold text-amber-300 tracking-widest uppercase block mb-1 sm:mb-1">SPECIAL BATCHES WITH GCC</span>
                    <h2 className="text-[15px] sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase leading-tight">
                      {heroBanners[currentSlide].title}
                    </h2>
                  </div>
                  <p className="text-slate-100 text-[9.5px] sm:text-base font-semibold leading-snug">
                    {heroBanners[currentSlide].subtitle}
                  </p>
                  <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap">
                    <button
                      onClick={() => onOpenEnrollModal()}
                      className={`group flex items-center gap-1.5 sm:gap-3 pl-3 sm:pl-5 pr-1 sm:pr-1.5 py-1.5 sm:py-2 rounded-full ${heroBanners[currentSlide].btnColor} font-bold text-[10px] sm:text-sm shadow-xl transition-all hover:scale-105 active:scale-95`}
                    >
                      <span>{heroBanners[currentSlide].buttonText}</span>
                      <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-slate-950">
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                    </button>
                    <a
                      href={`tel:${instituteInfo.rawPhone}`}
                      className="px-2.5 sm:px-4 py-1.5 sm:py-3 rounded-lg sm:rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-[9px] sm:text-xs border border-white/30 transition-all flex items-center gap-1.5 sm:gap-2"
                    >
                      <Phone className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-amber-300" />
                      <span>{instituteInfo.phonePrimary}</span>
                    </a>
                  </div>
                </div>

                {/* Right: 1:1 info box — always visible, height fits content */}
                <div className="col-span-5 self-stretch">
                  <div className="h-full p-2.5 sm:p-6 rounded-xl sm:rounded-2xl bg-white/95 text-slate-900 border border-slate-100 shadow-2xl backdrop-blur-md text-center flex flex-col justify-center gap-2 sm:gap-3 dark:bg-black/80 dark:border-white/10 dark:text-white">
                    <div className="hidden sm:block text-2xl font-black text-red-950 dark:text-amber-400 tracking-tight leading-tight">
                      1:1 Practical Doubt Support
                    </div>
                    <div className="block sm:hidden text-[12px] font-black text-red-950 dark:text-amber-400 tracking-tight leading-tight">
                      1:1 Doubt Support
                    </div>
                    
                    <p className="hidden sm:block text-sm text-slate-700 dark:text-slate-300 font-semibold leading-snug">
                      Individual PC Included • Dedicated Teacher Support • {heroBanners[currentSlide].timing}
                    </p>
                    <p className="block sm:hidden text-[8.5px] text-slate-700 dark:text-slate-300 font-medium leading-snug">
                      Individual PC • Flexible Batches | 8:00 AM - 10:00 PM
                    </p>
                    
                    <button
                      onClick={() => onOpenEnrollModal()}
                      className={`w-full flex items-center justify-center gap-1.5 sm:gap-3 pl-2 sm:pl-5 pr-1 sm:pr-1.5 py-2 sm:py-2.5 rounded-full ${heroBanners[currentSlide].btnColor} font-black text-[10px] sm:text-sm shadow-lg transition-all mt-0.5 sm:mt-0 hover:scale-[1.02] active:scale-[0.98]`}
                    >
                      <span className="hidden sm:inline">Explore Now</span>
                      <span className="sm:hidden">Explore</span>
                      <ArrowRight className="w-3 h-3 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Controls */}
          <div className="bg-white dark:bg-black py-2 sm:py-3 px-4 sm:px-6 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
            <button
              onClick={() => setCurrentSlide((currentSlide - 1 + heroBanners.length) % heroBanners.length)}
              className="p-1 sm:p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white text-slate-700"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {heroBanners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all ${
                    currentSlide === idx
                      ? 'w-6 h-2 rounded-full bg-red-800 dark:bg-[#facc15] shadow-[0_0_8px_rgba(250,204,21,0.8)]'
                      : 'w-2 h-2 rounded-full bg-slate-300 hover:bg-slate-400 dark:bg-white/20'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentSlide((currentSlide + 1) % heroBanners.length)}
              className="p-1 sm:p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white text-slate-700"
              aria-label="Next slide"
            >
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>

        </motion.div>

        {/* ================================================================== */}
        {/* 2. TAGLINE & SPEECH BUBBLE AVATAR SECTION                         */}
        {/* ================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center py-2 sm:py-6">
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            
            {/* Target Classes Badge Pill */}
            <motion.div variants={itemVariants} className="hidden sm:inline-block">
              <span className="px-5 py-2 rounded-full bg-[#fff5ea] dark:bg-amber-950/60 text-[#d97706] dark:text-amber-300 font-black text-xs sm:text-sm tracking-wider uppercase border border-amber-200/80 dark:border-amber-700/50 shadow-sm">
                CLASS NURSERY TO 10TH, 11TH & 12TH (ARTS) + BA
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-2xl xs:text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              Delhi's <span className="gradient-text dark:text-[#facc15]">Trusted &amp; Affordable</span> Educational Platform
            </motion.h1>

            <motion.p variants={itemVariants} className="hidden sm:block text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Unlock your potential by signing up with Gupta Computer Class, the most affordable computer learning solution in Budh Vihar & Rohini.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col items-center lg:items-start gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-slate-200 dark:border-white/10 mt-4 sm:mt-6">
              {/* Buttons row — side by side on mobile */}
              <div className="flex items-center gap-2 xs:gap-3 sm:gap-4 w-full justify-center lg:justify-start">
                <button
                  onClick={() => onOpenEnrollModal()}
                  className="group flex items-center justify-between gap-2 xs:gap-3 sm:gap-4 pl-5 xs:pl-6 sm:pl-8 pr-1.5 sm:pr-2 py-2 rounded-full bg-red-800 dark:bg-[#facc15] hover:bg-red-700 dark:hover:bg-[#fef08a] text-white dark:text-black font-extrabold text-sm xs:text-base shadow-xl transition-all hover:scale-105 active:scale-95"
                >
                  <span>Enroll Now</span>
                  <div className="w-7 h-7 xs:w-9 xs:h-9 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center text-red-800 dark:text-black group-hover:bg-black group-hover:text-white transition-colors shadow-sm">
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </button>

                <Link
                  to="/batch"
                  className="flex items-center justify-center px-4 xs:px-6 sm:px-8 py-2 xs:py-2.5 sm:py-3.5 rounded-full bg-white hover:bg-slate-50 dark:bg-black dark:text-white dark:border-white/20 dark:hover:bg-white/5 text-slate-800 dark:text-white font-extrabold text-sm xs:text-base border border-slate-300 dark:border-white/20 transition-all shadow-md hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                  View Courses
                </Link>
              </div>

              <div 
                className="inline-flex items-center gap-2.5 sm:gap-4 px-3.5 sm:px-5 py-2 sm:py-3 rounded-2xl bg-white dark:bg-white/5 border-2 border-amber-200 dark:border-white/20 shadow-md cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <img 
                  src="/msme-hd-logo.png" 
                  alt="MSME Official Logo" 
                  className="h-8 sm:h-14 w-auto object-contain rounded-md"
                />
                <div className="flex flex-col justify-center text-left">
                  <span className="text-[9px] sm:text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest leading-none mb-0.5">
                    Govt. Authorized
                  </span>
                  <span className="text-[11px] sm:text-sm font-black text-slate-800 dark:text-white leading-tight">
                    Registered under MSME, Govt of India
                  </span>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Visual: Person Photo */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                opacity: { duration: 0.5 },
                scale: { type: "spring", stiffness: 200, damping: 20, delay: 0.2 }
              }}
              className="relative w-full max-w-sm lg:max-w-md aspect-square mx-auto lg:mr-0 z-10"
            >
              {/* Single Rotating Dotted Border */}
              <div className="absolute inset-0 rounded-full border-[3px] border-dotted border-red-800 dark:border-[#facc15] animate-[spin_60s_linear_infinite] z-0" style={{ transform: 'scale(1.06)' }}></div>
              
              {/* 3D Pop-Out Avatar Frame */}
              <div className="relative w-full h-full group z-10">
                {/* 1. Clean Bright Studio Circle Background Frame (No Dark Patches) */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-amber-100 via-amber-200/70 to-amber-300/50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 border-4 border-amber-400/80 shadow-2xl z-10" />

                {/* 2. Vikas Sir Image — 100% Full Uncut Head & Hair at Top (-200px headroom), Bottom clipped inside Circle */}
                <div className="absolute inset-0 overflow-visible flex items-end justify-center pointer-events-none z-20">
                  <img
                    src="/vikas nobg.png"
                    alt="Vikas Kumar Gupta - Director & Mentor"
                    className="h-[105%] w-auto max-w-none object-contain object-bottom filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.2)] origin-bottom group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                    style={{ clipPath: 'inset(-200px -100px 0px -100px)' }}
                  />
                </div>
              </div>
              
              {/* 3. Unclipped Floating Name Badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-800 via-amber-500 to-red-900 dark:from-[#facc15] dark:via-amber-300 dark:to-[#facc15] text-white dark:text-slate-950 px-5 py-1.5 rounded-full font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_6px_20px_rgba(0,0,0,0.5)] border-2 border-slate-950 z-30 whitespace-nowrap">
                Vikas Sir (Director)
              </div>

              {/* Interactive Student-Teacher Chat Animation */}
              
              {/* Student message - Top Left (pointing right) */}
              <motion.div 
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={chatStep >= 1 ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -20, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="absolute top-16 -left-4 sm:-left-12 lg:-left-32 z-40 w-[190px] sm:w-[240px] p-4 sm:p-5 rounded-2xl bg-white text-slate-800 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-slate-100/50"
              >
                <p className="text-[13px] sm:text-[15px] font-medium leading-relaxed tracking-wide">
                  Vikas Sir, I have zero computer knowledge. How will I learn? 😢
                </p>
                {/* Pointer (Tail) pointing right towards Vikas Sir */}
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-5 h-5 bg-white border-t border-r border-slate-100/50 rotate-45 rounded-sm z-[-1]"></div>
              </motion.div>

              {/* Teacher reply - Bottom Left (moved to left so it doesn't cover logo) */}
              <motion.div 
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={chatStep >= 2 ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -20, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="absolute bottom-12 -left-4 sm:-left-10 lg:-left-24 z-40 w-[190px] sm:w-[240px] p-4 sm:p-5 rounded-2xl bg-[#130d3f] text-white shadow-2xl"
              >
                <p className="text-[13px] sm:text-[15px] font-medium leading-relaxed tracking-wide">
                  Don't worry! I will guide you from zero to advanced!
                </p>
                {/* Pointer (Tail) pointing right towards Vikas Sir */}
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-5 h-5 bg-[#130d3f] rotate-45 rounded-sm z-[-1]"></div>
              </motion.div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
