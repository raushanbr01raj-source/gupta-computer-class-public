import React, { useState } from 'react';
import { X, ZoomIn, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { galleryData } from '../../data/instituteData';
import type { GalleryItem } from '../../types';

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const tabs = [
    { id: 'all', label: 'All Photos' },
    { id: 'lab', label: 'Computer Lab' },
    { id: 'classroom', label: 'Classrooms' },
    { id: 'events', label: 'Events & Functions' },
    { id: 'certificates', label: 'Certificates & Awards' },
  ];

  const filteredItems = activeTab === 'all'
    ? galleryData
    : galleryData.filter(item => item.category === activeTab);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { 
      opacity: 1, scale: 1, y: 0,
      transition: { type: "spring", stiffness: 350, damping: 25 } 
    },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } }
  };

  return (
    <section id="gallery" className="py-24 relative transition-colors duration-300 dark:bg-black/20 bg-white border-t dark:border-white/5 border-slate-200 overflow-hidden">
      
      {/* Glow Background */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-red-800/5 dark:bg-white/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >

          <h2 className="text-3xl sm:text-5xl font-extrabold dark:text-white text-slate-900 tracking-tight">
            Our Life at <span className="gradient-text dark:text-white">Gupta Computer Class</span>
          </h2>
          <p className="dark:text-slate-400 text-slate-600 text-sm sm:text-base sm:whitespace-nowrap overflow-hidden text-ellipsis">
            Take a glimpse into our practical computer labs, ongoing batches, student celebrations, and award ceremonies.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center flex-wrap gap-2 mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95 ${
                activeTab === tab.id
                  ? 'bg-red-800 dark:bg-white text-white dark:text-black shadow-lg shadow-red-800/30 dark:shadow-[0_0_15px_rgba(255,255,255,0.5)] border-transparent'
                  : 'dark:bg-black/60 bg-slate-100 dark:text-slate-300 text-slate-700 dark:border-white/10 border-slate-200 hover:text-red-800 dark:hover:text-white dark:hover:border-white/50'
              } border`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item) => (
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group flex flex-col rounded-3xl overflow-hidden dark:bg-black/80 bg-white border dark:border-white/10 border-slate-200 cursor-pointer shadow-lg hover:border-red-700/50 dark:hover:border-white/50 dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="p-3 rounded-full bg-red-800 dark:bg-white text-white dark:text-black shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5" />
                    </span>
                  </div>
                </div>

                <div className="p-5 bg-white dark:bg-black/40 border-t border-slate-100 dark:border-white/5 space-y-1">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 dark:bg-black/90 bg-slate-900/80 backdrop-blur-md"
            onClick={() => setActiveItem(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative max-w-4xl w-full rounded-3xl dark:bg-black bg-white border dark:border-white/10 border-slate-200 overflow-hidden shadow-2xl dark:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full dark:bg-black/80 bg-slate-900/80 text-white dark:text-white dark:hover:bg-white/10 hover:bg-slate-800 transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[75vh] w-full bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>

              <div className="p-6 dark:bg-black bg-white border-t dark:border-white/10 border-slate-200 space-y-1">
                <h3 className="text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-red-700 dark:text-white" />
                  <span>{activeItem.title}</span>
                </h3>
                <p className="text-xs sm:text-sm dark:text-slate-400 text-slate-600">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

