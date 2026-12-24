import React from 'react';
import { X, Laptop, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BatchSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BatchSelectionModal: React.FC<BatchSelectionModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSelectCategory = (path: string) => {
    onClose();
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 dark:bg-slate-950/80 bg-slate-900/60 backdrop-blur-md overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg rounded-3xl dark:bg-slate-900 bg-white shadow-2xl overflow-hidden my-auto border border-slate-200 dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Accent Bar */}
        <div className="h-2 bg-gradient-to-r from-red-800 via-amber-500 to-red-800 dark:from-[#facc15] dark:via-amber-300 dark:to-[#facc15]" />

        {/* Header */}
        <div className="pt-6 pb-3 px-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-red-800/10 dark:bg-[#facc15]/10 flex items-center justify-center text-red-800 dark:text-[#facc15]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black dark:text-white text-slate-900 tracking-tight">
                Select Batch Category
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                Which batch would you like to explore today?
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full dark:bg-slate-800 bg-slate-100 dark:text-slate-400 text-slate-500 hover:text-red-700 dark:hover:text-[#facc15] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: Two Big Interactive Cards */}
        <div className="p-6 space-y-4">
          
          {/* Card 1: Computer Batches */}
          <div 
            onClick={() => handleSelectCategory('/batch')}
            className="group relative p-5 sm:p-6 rounded-2xl border-2 border-red-800/20 dark:border-[#facc15]/20 bg-gradient-to-br from-red-50/50 via-white to-amber-50/30 dark:from-slate-800/80 dark:via-slate-900 dark:to-slate-900 hover:border-red-800 dark:hover:border-[#facc15] shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-800 dark:bg-[#facc15] text-white dark:text-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform shrink-0">
                <Laptop className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-red-800/10 dark:bg-[#facc15]/10 text-red-800 dark:text-[#facc15] font-extrabold text-[10px] sm:text-xs uppercase tracking-wider">
                14+ Courses
              </span>
            </div>

            <div className="mt-4 space-y-1.5">
              <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-red-800 dark:group-hover:text-[#facc15] transition-colors">
                💻 Computer Batches
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-snug">
                ADCA, DCA, Tally Prime, Advanced Excel, MIS, Python, Data Analytics, Graphic Design & Typing.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs sm:text-sm font-bold text-red-800 dark:text-[#facc15]">
              <span>Explore All Computer Courses</span>
              <div className="w-7 h-7 rounded-full bg-red-800 dark:bg-[#facc15] text-white dark:text-black flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Card 2: Academic Batches */}
          <div 
            onClick={() => handleSelectCategory('/academic-batches')}
            className="group relative p-5 sm:p-6 rounded-2xl border-2 border-amber-500/20 dark:border-amber-400/20 bg-gradient-to-br from-amber-50/50 via-white to-orange-50/30 dark:from-slate-800/80 dark:via-slate-900 dark:to-slate-900 hover:border-amber-500 dark:hover:border-amber-400 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold text-[10px] sm:text-xs uppercase tracking-wider">
                Nursery to 10th, 11th & 12th (Arts) + BA
              </span>
            </div>

            <div className="mt-4 space-y-1.5">
              <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                🎓 Academic Batches
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-snug">
                CBSE & State Board School Tuitions: Mathematics, Science, Physics, Chemistry, English & Commerce.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-400">
              <span>Explore Academic Tuitions</span>
              <div className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-slate-50 dark:bg-slate-950/60 text-center border-t border-slate-100 dark:border-slate-800">
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            Both 100% Practical Lab Training & Dedicated Doubt Classes Available
          </p>
        </div>

      </div>
    </div>
  );
};
