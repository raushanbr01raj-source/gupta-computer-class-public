import React from 'react';
import { Sparkles, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { instituteInfo } from '../../data/instituteData';

interface AdmissionCTAProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export const AdmissionCTA: React.FC<AdmissionCTAProps> = ({ onOpenEnrollModal }) => {
  return (
    <section className="pt-10 pb-4 sm:py-20 relative bg-amber-50 dark:bg-black overflow-hidden transition-colors duration-300 border-t border-amber-100 dark:border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Playful Banner Frame */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative rounded-[2rem] sm:rounded-[3rem] bg-gradient-to-br from-red-800 to-red-950 dark:from-zinc-950 dark:to-black p-6 sm:p-14 shadow-2xl overflow-hidden border-4 border-red-700/50 dark:border-white/5"
        >
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 font-black text-xs uppercase tracking-widest backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Join the new batch</span>
              </div>

              <h2 className="text-2xl sm:text-5xl lg:text-6xl font-black text-white leading-tight drop-shadow-md">
                Ready to <span className="text-red-400 dark:text-[#facc15] underline decoration-wavy decoration-white/30 dark:decoration-[#facc15]/30 underline-offset-8">Level Up?</span>
              </h2>
              
              <p className="hidden sm:block text-red-100/90 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Take the first step towards a successful career. Learn practical skills that matter in the real world.
              </p>
            </div>

            {/* Right Action Buttons */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center gap-5">
              <button
                onClick={() => onOpenEnrollModal()}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-red-400 dark:bg-[#facc15] hover:bg-red-300 dark:hover:bg-[#fef08a] text-red-950 dark:text-black font-black text-lg sm:text-xl shadow-[0_8px_0_rgb(153,27,27)] dark:shadow-[0_8px_0_rgb(161,98,7)] hover:shadow-[0_4px_0_rgb(153,27,27)] dark:hover:shadow-[0_4px_0_rgb(161,98,7)] hover:translate-y-1 transition-all flex items-center justify-center gap-3 border-2 border-red-900 dark:border-yellow-600 active:scale-95"
              >
                <span>Apply For Admission</span>
              </button>

              <a
                href={`tel:${instituteInfo.phonePrimary}`}
                className="hidden sm:flex w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border-2 border-white/20 transition-all items-center justify-center gap-2 backdrop-blur-sm hover:scale-105 active:scale-95"
              >
                <Phone className="w-4 h-4 text-red-400" />
                <span>Call Helpline: {instituteInfo.phonePrimary}</span>
              </a>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};
