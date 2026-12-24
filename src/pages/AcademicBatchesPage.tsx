import React, { useState } from 'react';
import { Sparkles, Phone, ArrowRight, Star } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { academicBatchesData, type AcademicBatch } from '../data/academicData';
import { AcademicBatchCard } from '../components/ui/AcademicBatchCard';
import { AcademicBatchModal } from '../components/ui/AcademicBatchModal';
import { instituteInfo } from '../data/instituteData';

interface AcademicBatchesPageProps {
  onOpenEnrollModal: (batchId?: string) => void;
}

export const AcademicBatchesPage: React.FC<AcademicBatchesPageProps> = ({ onOpenEnrollModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedBatch, setSelectedBatch] = useState<AcademicBatch | null>(null);

  const categories = [
    { id: 'all', label: 'All Batches (6)' },
    { id: 'primary', label: 'Nursery to 5th' },
    { id: 'middle', label: '5th to 8th' },
    { id: 'highschool', label: '8th to 10th Board' },
    { id: 'senior_arts', label: '10th to 12th (Arts)' },
    { id: 'ba_hons', label: 'BA (Honours)' },
    { id: 'ba_prog', label: 'BA (Program)' }
  ];

  const filteredBatches = activeCategory === 'all'
    ? academicBatchesData
    : academicBatchesData.filter(b => b.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-20 bg-slate-50 dark:bg-black transition-colors duration-300">
      
      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Title & Category Filters */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-600 dark:text-amber-300 font-extrabold text-xs uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Academic Coaching Classes • Online + Offline</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            GCC Academic Batches <span className="bg-gradient-to-r from-amber-500 via-red-600 to-amber-600 dark:from-amber-300 dark:via-orange-400 dark:to-amber-200 bg-clip-text text-transparent">(Nursery to 10th, 11th & 12th Arts, BA)</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl font-medium">
            100% Concept Clarity & Exam Strategy by <strong>Vikas Kumar Gupta Sir</strong>.
          </p>

          <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-full font-extrabold text-xs sm:text-sm transition-all shadow-sm ${
                  activeCategory === cat.id
                    ? 'bg-red-800 dark:bg-[#facc15] text-white dark:text-black shadow-red-800/30 dark:shadow-[#facc15]/30 scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Posters Grid (3 cards per row, 2 rows for 6 batches) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredBatches.map((batch) => (
              <AcademicBatchCard
                key={batch.id}
                batch={batch}
                onOpenDetails={(b) => setSelectedBatch(b)}
                onEnroll={(bId) => onOpenEnrollModal(bId)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Vikas Sir Mentorship Poster Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-red-950 via-slate-900 to-black border-2 border-amber-400/40 p-8 sm:p-12 text-white shadow-2xl overflow-visible">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Director 3D Pop-Out Avatar Frame */}
            <div className="lg:col-span-4 flex justify-center py-4">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center">
                {/* Outer Golden Glow Circle */}
                <div className="absolute inset-0 rounded-full border-4 border-amber-400 bg-gradient-to-b from-amber-400/20 via-amber-950/60 to-black shadow-[0_0_30px_rgba(251,191,36,0.35)]"></div>
                
                {/* Pop-Out Vikas Sir Image */}
                <div className="absolute -top-10 inset-x-0 bottom-0 flex items-end justify-center overflow-visible pointer-events-none">
                  <img
                    src="/vikas nobg.png"
                    alt="Vikas Kumar Gupta - Director"
                    className="h-[125%] w-auto max-w-none object-contain object-bottom filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Floating Unclipped Badge OUTSIDE circle */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-30 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-black text-xs sm:text-sm px-5 py-1.5 rounded-full uppercase tracking-wider shadow-[0_6px_20px_rgba(251,191,36,0.6)] border-2 border-slate-950 whitespace-nowrap flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-black" />
                  <span>Vikas Sir (Director)</span>
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 fill-black" />
                <span>Special Academic Guidance</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                Personalized Care & High Quality Teaching for Every Student
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Gupta Computer Class me academic coaching me hum ensure karte hain ki har student ko simple hindi-english explanations, regular handwritten notes, aur weekly tests ke saath top marks score karne me sahyog mile.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => onOpenEnrollModal()}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2"
                >
                  <span>Enroll in Academic Batch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${instituteInfo.rawPhone}`}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call {instituteInfo.phonePrimary}</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Batch Detail Modal */}
      <AcademicBatchModal
        batch={selectedBatch}
        onClose={() => setSelectedBatch(null)}
        onEnroll={(bId) => onOpenEnrollModal(bId)}
      />

    </div>
  );
};
