import React from 'react';
import { X, Clock, GraduationCap, ArrowRight, BookOpen, Layers, CheckCircle } from 'lucide-react';
import type { AcademicBatch } from '../../data/academicData';

interface AcademicBatchModalProps {
  batch: AcademicBatch | null;
  onClose: () => void;
  onEnroll: (batchId: string) => void;
}

export const AcademicBatchModal: React.FC<AcademicBatchModalProps> = ({ batch, onClose, onEnroll }) => {
  if (!batch) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 dark:bg-slate-950/85 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-700/80 border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner (Matching CourseModal compact style) */}
        <div className={`shrink-0 relative p-4 sm:p-5 bg-gradient-to-r ${batch.themeGradient} text-white border-b border-slate-800`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors z-20"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-black text-[10px] font-black uppercase tracking-wider shadow-sm">
              {batch.mode}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-black/40 text-amber-200 text-[10px] font-bold border border-white/20">
              {batch.badge}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-extrabold text-white pr-8 tracking-tight">
            {batch.title}
          </h2>
          <p className="text-xs text-white/90 mt-1 font-medium">
            {batch.tagline}
          </p>
        </div>

        {/* Content Body (Matching CourseModal compact padding & layout) */}
        <div className="p-4 sm:p-5 space-y-4 dark:bg-slate-900 bg-white overflow-y-auto flex-1">
          
          {/* Overview & Key Info */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-3 text-xs">
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Class Range</span>
              <span className="font-extrabold text-slate-900 dark:text-white">{batch.gradeRange}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Class Mode</span>
              <span className="font-extrabold text-emerald-600 dark:text-emerald-400">Online + Offline</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Chief Mentor</span>
              <span className="font-extrabold text-amber-600 dark:text-amber-400">Vikas Kumar Gupta</span>
            </div>
          </div>

          {/* Subjects Covered */}
          <div>
            <h3 className="text-xs font-bold dark:text-slate-300 text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-500" />
              <span>Subjects Covered</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {batch.subjects.map((subj, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700"
                >
                  📚 {subj}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-xs font-bold dark:text-slate-300 text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
              <span>Batch Highlights</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {batch.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 rounded-lg dark:bg-slate-950/60 bg-slate-50 border dark:border-slate-800 border-slate-200">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-tight dark:text-slate-200 text-slate-800 font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus Breakdown */}
          <div>
            <h3 className="text-xs font-bold dark:text-slate-300 text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-red-700" />
              <span>Syllabus Highlights</span>
            </h3>
            <div className="space-y-2">
              {batch.syllabusModules.map((mod, idx) => (
                <div key={idx} className="p-3 rounded-xl dark:bg-slate-950/90 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1.5">
                  <h4 className="text-[13px] font-bold text-red-800 dark:text-[#facc15]">
                    {mod.title}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-1 pl-1">
                    {mod.topics.map((top, tIdx) => (
                      <li key={tIdx} className="text-[11px] dark:text-slate-300 text-slate-700 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0"></span>
                        <span className="truncate">{top}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer (Matching CourseModal footer style) */}
        <div className="shrink-0 p-4 sm:p-5 dark:bg-slate-950 bg-slate-50 border-t dark:border-slate-800 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="hidden sm:block text-left">
            <span className="text-[10px] dark:text-slate-400 text-slate-500">Batch Timing: Morning & Evening</span>
            <div className="text-[11px] font-bold text-red-800 dark:text-[#facc15] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Online + Offline Mode Available</span>
            </div>
          </div>

          <div className="flex w-full sm:w-auto items-center gap-2">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs transition-colors flex items-center justify-center"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onEnroll(batch.id);
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-red-800 dark:bg-[#facc15] hover:bg-red-900 dark:hover:bg-[#fef08a] text-white dark:text-black font-extrabold text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Enroll Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
