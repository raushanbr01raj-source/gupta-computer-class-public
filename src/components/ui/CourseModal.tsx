import React from 'react';
import { X, Clock, Award, CheckCircle, GraduationCap, ArrowRight, BookOpen, Layers } from 'lucide-react';
import type { Course } from '../../types';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
}

export const CourseModal: React.FC<CourseModalProps & { onEnroll: (courseId: string) => void }> = ({ course, onClose, onEnroll }) => {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 dark:bg-slate-950/85 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-700/80 border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="shrink-0 relative p-4 sm:p-5 bg-gradient-to-r from-red-950/90 via-slate-900 to-slate-900 border-b border-slate-800 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            {course.badge && (
              <span className="px-2 py-0.5 rounded-full bg-red-700/20 text-red-500 text-[10px] font-bold border border-red-700/30">
                {course.badge}
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-medium flex items-center gap-1">
              <Clock className="w-3 h-3 text-red-600" />
              {course.duration}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-white pr-8">
            {course.name}
          </h2>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-4 dark:bg-slate-900 bg-white overflow-y-auto flex-1">
          
          {/* Key Topics */}
          <div>
            <h3 className="text-xs font-bold dark:text-slate-300 text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>Key Topics</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {course.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 rounded-lg dark:bg-slate-950/60 bg-slate-50 border dark:border-slate-800 border-slate-200">
                  <CheckCircle className="w-3.5 h-3.5 text-red-700 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-tight dark:text-slate-200 text-slate-800 font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Module Breakdown */}
          <div>
            <h3 className="text-xs font-bold dark:text-slate-300 text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-red-700" />
              <span>Syllabus</span>
            </h3>
            <div className="space-y-2">
              {course.modules.map((mod, idx) => (
                <div key={idx} className="p-3 rounded-xl dark:bg-slate-950/90 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1.5">
                  <h4 className="text-[13px] font-bold text-red-800 dark:text-[#facc15] flex items-center justify-between">
                    <span>{mod.title}</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-1 pl-1">
                    {mod.topics.map((top, tIdx) => (
                      <li key={tIdx} className="text-[11px] dark:text-slate-300 text-slate-700 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-cyan-500 shrink-0"></span>
                        <span className="truncate">{top}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Career Opportunities */}
          <div>
            <div className="p-2.5 rounded-xl dark:bg-slate-950/60 bg-slate-50 border dark:border-slate-800 border-slate-200">
              <h4 className="text-[10px] font-bold dark:text-slate-400 text-slate-500 uppercase tracking-wider mb-0.5">Career Opportunities</h4>
              <p className="text-[11px] font-semibold text-red-800 dark:text-[#facc15] leading-snug">{course.careerOpportunities.join(', ')}</p>
            </div>
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="shrink-0 p-4 sm:p-5 dark:bg-slate-950 bg-slate-50 border-t dark:border-slate-800 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="hidden sm:block text-left">
            <div className="text-[11px] font-bold text-red-800 dark:text-[#22c55e] flex items-center gap-1 justify-start">
              <Award className="w-3.5 h-3.5" />
              <span>Includes Certificate & Practical</span>
            </div>
          </div>

          <div className="flex w-full sm:w-auto items-center gap-2">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Close</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onEnroll(course.id);
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-gradient-to-r from-red-800 to-red-700 hover:from-red-700 hover:to-red-600 text-white font-bold text-xs shadow-md shadow-red-800/30 flex items-center justify-center gap-1.5"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Apply</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
