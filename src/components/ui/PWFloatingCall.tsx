import React, { useState, useRef } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { instituteInfo } from '../../data/instituteData';

export const PWFloatingCall: React.FC = () => {
  const [open, setOpen] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* Invisible full-screen container to constrain the drag boundary */}
      <div ref={constraintsRef} className="fixed inset-4 sm:inset-6 pointer-events-none z-40" />

      <motion.div 
        drag
        dragMomentum={false}
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        style={{ touchAction: 'none' }}
        className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-3 transition-colors duration-300"
      >
        {/* Quick Menu Popover */}
        {open && (
          <div className="p-4 rounded-[20px] bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 shadow-2xl space-y-3 w-64 animate-fade-in text-slate-900 dark:text-white pointer-events-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2">
              <span className="text-xs font-bold text-slate-800 dark:text-white">1:1 Student Helpline</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                }}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <a
              href={`tel:${instituteInfo.rawPhone}`}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-purple-700 dark:text-[#22c55e] font-bold text-xs border border-purple-200 dark:border-[#22c55e]/20 transition-colors"
            >
              <div className="p-2 rounded-lg bg-purple-600 text-white">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-semibold">Direct Call Helpline</div>
                <div className="text-sm">{instituteInfo.phonePrimary}</div>
              </div>
            </a>

            <a
              href={`https://wa.me/${instituteInfo.whatsappNumber}?text=Hi%20Gupta%20Computer%20Class,%20I%20want%20to%20know%20about%20courses`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold text-xs border border-emerald-200 dark:border-[#22c55e]/20 transition-colors"
            >
              <div className="p-2 rounded-lg bg-emerald-600 text-white">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-semibold">WhatsApp Chat Support</div>
                <div className="text-sm">Instant Reply</div>
              </div>
            </a>
          </div>
        )}

        {/* Main PW-Style Floating Call Button */}
        <div className="relative pointer-events-auto">
          {/* Pulsing rings */}
          <div className="absolute inset-0 bg-[#22c55e] rounded-full animate-ping opacity-75 duration-1000 pointer-events-none"></div>
          <div className="absolute -inset-2 bg-[#22c55e] rounded-full animate-pulse opacity-30 pointer-events-none"></div>
          
          <button
            onClick={() => setOpen(!open)}
            className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-[0_0_15px_rgba(34,197,94,0.6)] flex items-center justify-center transition-transform transform hover:scale-110 active:scale-95 group z-10 border-2 border-white dark:border-black cursor-grab active:cursor-grabbing"
            aria-label="Direct Phone Helpline"
            title="Call Helpline"
          >
            <Phone className="w-5 h-5 sm:w-6 sm:h-6 group-hover:animate-bounce pointer-events-none" />
          </button>
        </div>
      </motion.div>
    </>
  );
};

