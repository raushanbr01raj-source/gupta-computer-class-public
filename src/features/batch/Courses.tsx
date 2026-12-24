import React, { useState } from 'react';
import {
  Clock,
  ArrowRight,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { coursesData } from '../../data/instituteData';
import type { Course } from '../../types';
import { CourseModal } from '../../components/ui/CourseModal';
import { Link } from 'react-router-dom';

interface CoursesProps {
  onOpenEnrollModal: (courseId?: string) => void;
  limit?: number;
  hideFilters?: boolean;
  showExploreMore?: boolean;
  customPadding?: string;
}

export const Courses: React.FC<CoursesProps> = ({ onOpenEnrollModal, limit, hideFilters, showExploreMore, customPadding = "py-8 sm:py-20" }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'basic', label: 'Basic & Typing' },
    { id: 'excel', label: 'Excel & MIS' },
    { id: 'accounting', label: 'Accounting' },
    { id: 'data', label: 'Data & DB' },
    { id: 'programming', label: 'Programming' },
    { id: 'design', label: 'Design' },
    { id: 'interview', label: 'Interview Prep' },
  ];

  // Dynamically generate categories that actually have courses
  const uniqueCategories = Array.from(new Set(coursesData.map(c => c.category)));
  const dynamicCategories = categories.filter(c => c.id === 'all' || (uniqueCategories as string[]).includes(c.id));

  let filteredCourses = activeCategory === 'all'
    ? coursesData
    : coursesData.filter(c => c.category === activeCategory);

  if (limit) {
    filteredCourses = filteredCourses.slice(0, limit);
  }

  const getCourseImage = (courseId: string) => {
    const thumbMap: Record<string, string> = {
      'adca': '/thumbnails/adca.jpg',
      'dca': '/thumbnails/dca.jpg',
      'basic-computer': '/thumbnails/basic.jpg',
      'typing': '/thumbnails/typing.jpg',
      'advanced-excel': '/thumbnails/excel.jpg',
      'tally-gst': '/thumbnails/tally.jpg',
      'mysql': '/thumbnails/mysql.jpg',
      'power-bi': '/thumbnails/powerbi.jpg',
      'data-analytics': '/thumbnails/data-analytics.jpg',
      'python-programming': '/thumbnails/python.jpg',
      'mis-executive': '/thumbnails/mis-executive.jpg',
      'mis-analysis': '/thumbnails/mis-analysis.jpg',
      'graphic-designing': '/thumbnails/graphic-designing.jpg',
      'interview-prep': '/thumbnails/interview-prep.jpg',
    };
    return thumbMap[courseId] || '/thumbnails/data-analytics.jpg';
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
  };

  return (
    <section id="courses" className={`${customPadding} relative transition-colors duration-300 dark:bg-black bg-white overflow-hidden`}>

      {/* Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-red-800/10 dark:bg-[#22c55e]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-red-800/5 dark:bg-[#facc15]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-4"
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold dark:text-white text-slate-900 tracking-tight">
            Our Certified <span className="text-red-800 dark:text-[#facc15]">Courses</span>
          </h2>
        </motion.div>

        {/* Category Filters */}
        {!hideFilters && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center flex-wrap gap-2 mb-8 sm:mb-12"
          >
            {dynamicCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95 ${activeCategory === cat.id
                    ? 'bg-red-800 dark:bg-[#facc15] dark:text-black text-white shadow-lg shadow-red-800/30 dark:shadow-[0_0_15px_rgba(250,204,21,0.5)] border border-red-700 dark:border-[#facc15]'
                    : 'dark:bg-black/40 bg-white dark:text-slate-300 text-slate-700 dark:border-white/10 border-slate-200 hover:text-red-800 dark:hover:text-[#facc15] dark:hover:border-[#facc15]/50'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        )}

        {/* Course Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, index) => (
              <motion.div
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                key={course.id}
                className={`bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden border-2 border-slate-300 dark:border-slate-700 hover:border-red-300 dark:hover:border-slate-600 hover:shadow-2xl hover:shadow-slate-200 dark:hover:shadow-black/50 transition-all duration-300 group relative flex-col ${index >= 3 && limit ? "hidden sm:flex" : "flex"}`}
              >
                {/* THUMBNAIL */}
                <div className="relative w-full aspect-video bg-slate-900 overflow-hidden cursor-pointer" onClick={() => setSelectedCourse(course)}>
                  <img
                    src={getCourseImage(course.id)}
                    alt={course.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* CARD BODY */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white dark:bg-slate-900">
                  <div>
                    {/* Main Title */}
                    <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-3 leading-snug line-clamp-1">
                      {course.name} Batch for {new Date().getFullYear()}
                    </h4>

                    {/* Meta Info Pills */}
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
                          <span>{course.duration}</span>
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

                  {/* Footer Actions */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 sm:gap-3">
                    <button
                      onClick={() => setSelectedCourse(course)}
                      className="w-full py-2.5 px-2 flex items-center justify-center gap-1.5 rounded-xl text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-2 border-slate-300 dark:border-slate-700"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={() => onOpenEnrollModal(course.id)}
                      className="w-full py-2.5 px-2 flex items-center justify-center gap-1.5 rounded-xl bg-[#8f1d1d] hover:bg-[#751616] dark:bg-[#991b1b] dark:hover:bg-[#7f1d1d] text-white font-extrabold text-xs sm:text-sm transition-colors shadow-md"
                    >
                      <span>Enroll</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Explore More Button */}
        {showExploreMore && (
          <div className="mt-8 flex justify-center">
            <Link to="/batch" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm sm:text-base hover:bg-slate-800 dark:hover:bg-[#facc15] transition-colors shadow-lg">
              Explore All Batches
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}

      </div>

      {/* Course Detail Modal */}
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnroll={(cId) => onOpenEnrollModal(cId)}
      />
    </section>
  );
};

