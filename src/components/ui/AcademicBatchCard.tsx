import React from 'react';
import { BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import type { AcademicBatch } from '../../data/academicData';

interface AcademicBatchCardProps {
  batch: AcademicBatch;
  onOpenDetails: (batch: AcademicBatch) => void;
  onEnroll: (batchId: string) => void;
}

export const AcademicBatchCard: React.FC<AcademicBatchCardProps> = ({ batch, onOpenDetails, onEnroll }) => {
  // Poster typography title map matching exact thumbnail style
  const posterTitles: Record<string, { bigText: string; subText: string; duration: string; gradient: string }> = {
    'nursery-to-5': {
      bigText: 'NURSERY TO CLASS 5',
      subText: 'FOUNDATIONAL ACADEMIC BATCH',
      duration: '1 Year',
      gradient: 'from-[#4a0072] via-[#6a008a] to-[#8e05c2]'
    },
    'class-5-to-8': {
      bigText: 'CLASS 5TH TO 8TH',
      subText: 'MIDDLE SCHOOL EXCELLENCE',
      duration: '1 Year',
      gradient: 'from-[#c2410c] via-[#dc2626] to-[#991b1b]'
    },
    'class-8-to-10': {
      bigText: 'CLASS 8TH TO 10TH',
      subText: 'TARGET 95%+ BOARD EXAM',
      duration: '1 Year',
      gradient: 'from-[#0284c7] via-[#0369a1] to-[#1e3a8a]'
    },
    'class-10-to-12-arts': {
      bigText: 'CLASS 10-12 ARTS',
      subText: 'HUMANITIES SPECIALIST BATCH',
      duration: '2 Years',
      gradient: 'from-[#047857] via-[#059669] to-[#0f766e]'
    },
    'ba-honours': {
      bigText: 'B.A. (HONOURS)',
      subText: 'POL SCI • HIST • ECO • ENG',
      duration: '3 Years',
      gradient: 'from-[#4338ca] via-[#5b21b6] to-[#701a75]'
    },
    'ba-program': {
      bigText: 'B.A. (PROGRAM)',
      subText: 'DU SOL • REGULAR • IGNOU',
      duration: '3 Years',
      gradient: 'from-[#be185d] via-[#9d174d] to-[#831843]'
    }
  };

  const titleInfo = posterTitles[batch.id] || {
    bigText: batch.shortTitle.toUpperCase(),
    subText: 'ACADEMIC BATCH',
    duration: '1 Year',
    gradient: 'from-red-900 via-rose-900 to-slate-900'
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border-2 border-slate-300 dark:border-slate-700 hover:border-red-600 dark:hover:border-[#facc15] hover:shadow-2xl transition-all duration-300 group relative flex flex-col justify-between"
    >
      {/* THUMBNAIL POSTER BANNER HEADER (16:9 Thumbnail Ratio matching Computer Course Poster graphics) */}
      <div 
        className={`relative w-full aspect-video bg-gradient-to-br ${titleInfo.gradient} overflow-hidden cursor-pointer select-none p-4 sm:p-5 flex items-center justify-between`}
        onClick={() => onOpenDetails(batch)}
      >
        {/* Background Radial Grid & Glow Pattern Effects */}
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none"></div>
        <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute top-1/4 left-1/3 w-36 h-36 bg-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>
        
        {/* Abstract Geometric Shapes */}
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-32 h-32 border-[8px] border-white/10 rounded-full pointer-events-none"></div>

        {/* LEFT CONTENT: Live Badge & Big Bold Typography */}
        <div className="relative z-20 space-y-2 max-w-[62%] sm:max-w-[65%]">
          
          {/* Live Course Capsule Badge (Matching reference screenshot) */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white font-black text-[9px] sm:text-[10px] uppercase tracking-wider shadow-md">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span>LIVE BATCH • OFFLINE + ONLINE</span>
          </div>

          {/* Big Bold 3D Typography Title */}
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight leading-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)] font-sans uppercase">
            {titleInfo.bigText}
          </h3>

          {/* Subtitle Accent Badge */}
          <p className="text-[10px] sm:text-[11px] font-extrabold text-amber-300 uppercase tracking-wider drop-shadow-md">
            {titleInfo.subText}
          </p>

        </div>

        {/* RIGHT CONTENT: Vikas Sir Model Portrait (Using /vikas nobg.png matching powerbi.jpg reference style) */}
        <div className="absolute right-0 top-0 bottom-0 w-[44%] sm:w-[47%] pointer-events-none overflow-hidden z-10 flex items-end justify-center pt-2 pb-0">
          <img
            src="/vikas nobg.png"
            alt="Vikas Kumar Gupta - Director & Chief Mentor"
            className="h-[94%] sm:h-[96%] w-auto max-w-none object-contain object-bottom filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </div>

      </div>

      {/* CARD BODY (Matching exact format from reference screenshot) */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white dark:bg-slate-900">
        <div>
          {/* Course Main Title */}
          <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-3 leading-snug">
            {batch.shortTitle} Batch for {new Date().getFullYear()}
          </h4>

          {/* Meta Info Pills (Matching HINGLISH | FULL SYLLABUS | Duration tag pills) */}
          <div className="space-y-2 mb-2">
            <div className="flex items-center flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider rounded-md">
                HINGLISH
              </span>
              <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider rounded-md">
                FULL SYLLABUS
              </span>
              <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider rounded-md flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                <span>{titleInfo.duration}</span>
              </span>
            </div>

            <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Morning & Evening</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-red-700 dark:text-amber-400" />
                <span>Vikas Kumar Gupta</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action Buttons (Details outline button & Dark Red Enroll button) */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 sm:gap-3">
          <button
            onClick={() => onOpenDetails(batch)}
            className="w-full py-2.5 px-2 flex items-center justify-center gap-1.5 rounded-xl text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-2 border-slate-300 dark:border-slate-700"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>
          
          <button
            onClick={() => onEnroll(batch.id)}
            className="w-full py-2.5 px-2 flex items-center justify-center gap-1.5 rounded-xl bg-[#8f1d1d] hover:bg-[#751616] dark:bg-[#991b1b] dark:hover:bg-[#7f1d1d] text-white font-extrabold text-xs sm:text-sm transition-colors shadow-md"
          >
            <span>Enroll</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </motion.div>
  );
};

