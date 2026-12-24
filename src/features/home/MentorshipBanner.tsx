import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface MentorshipBannerProps {
  onOpenEnrollModal?: (courseId?: string) => void;
}

export const MentorshipBanner: React.FC<MentorshipBannerProps> = ({ onOpenEnrollModal }) => {
  return (
    <section className="pt-6 pb-12 sm:py-12 bg-gradient-to-b from-red-950 dark:from-black to-black relative overflow-hidden flex justify-center px-4 border-y border-red-900/30 dark:border-white/10">
      {/* 3D Perspective Grid Background (from FAQ) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Light Mode Grid */}
        <div 
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.2) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(0,0,0,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(45deg) scale(2)',
            transformOrigin: 'top center'
          }}
        />
        {/* Dark Mode Grid */}
        <div 
          className="absolute inset-0 hidden dark:block"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(45deg) scale(2)',
            transformOrigin: 'top center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-red-950 dark:from-black via-red-950/80 dark:via-black/80 to-transparent" />
      </div>
      
      <div className="relative z-10 w-full max-w-5xl bg-white rounded-3xl sm:rounded-[40px] p-6 sm:p-10 md:p-20 text-center overflow-hidden shadow-2xl">
        
        {/* Decorative Doodles */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-40 pointer-events-none hidden sm:block">
          {/* Blue burst doodle */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-red-700 fill-none stroke-current" strokeWidth="4">
            <path d="M50 20 L50 80 M20 50 L80 50 M30 30 L70 70 M30 70 L70 30" />
          </svg>
        </div>
        <div className="absolute -top-10 -right-10 w-64 h-64 opacity-80 pointer-events-none hidden sm:block">
          {/* Yellow squiggle */}
          <svg viewBox="0 0 200 200" className="w-full h-full text-[#facc15] fill-none stroke-current" strokeWidth="12" strokeLinecap="round">
            <path d="M30 100 C 60 -20, 150 -20, 170 80 C 190 180, 20 180, 100 100" />
          </svg>
        </div>

        {/* Floating Tags */}
        <motion.div 
          initial={{ rotate: -20, scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="absolute bottom-10 left-6 md:left-24 px-8 py-3 bg-zinc-900 text-white font-black text-xl md:text-2xl rounded-2xl shadow-xl -rotate-[20deg]"
        >
          ADCA
        </motion.div>
        
        <motion.div 
          initial={{ rotate: 12, scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="absolute bottom-12 right-6 md:right-24 px-8 py-3 bg-[#facc15] text-black font-black text-xl md:text-2xl rounded-2xl shadow-xl rotate-[12deg]"
        >
          TALLY
        </motion.div>
        
        <motion.div 
          initial={{ rotate: 30, scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="absolute -bottom-6 right-1/3 px-8 py-3 bg-zinc-900 text-white font-black text-xl md:text-2xl rounded-2xl shadow-xl rotate-[30deg] hidden md:block z-20"
        >
          DCA
        </motion.div>

        <div className="relative z-20 max-w-3xl mx-auto space-y-4 sm:space-y-6 pt-4 pb-6 sm:pb-12">
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Your effort, our mentorship.
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-slate-700 font-semibold leading-relaxed max-w-2xl mx-auto">
            We don't just teach - we mentor, guide, and push you like toppers do. 
            If you show up, we guarantee you'll level up.
          </p>
          
          <div className="pt-4 sm:pt-8 flex justify-center">
            <button
              onClick={() => onOpenEnrollModal && onOpenEnrollModal()}
              className="group flex items-center gap-4 pl-8 pr-2 py-2 rounded-full bg-red-800 dark:bg-[#facc15] hover:bg-red-700 dark:hover:bg-[#fef08a] text-white dark:text-black font-black text-lg md:text-xl shadow-xl transition-all"
            >
              <span>Enroll Now</span>
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-red-800 dark:text-black group-hover:bg-black group-hover:text-white transition-colors">
                <ArrowRight className="w-6 h-6" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};


