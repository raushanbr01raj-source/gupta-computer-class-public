import React from 'react';
import { 
  Monitor, 
  Wifi, 
  MousePointerClick, 
  Layers, 
  BookOpen, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { facilitiesData } from '../../data/instituteData';

export const Facilities: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Monitor': return <Monitor className="w-5 h-5 text-red-700 dark:text-[#facc15]" />;
      case 'Wifi': return <Wifi className="w-5 h-5 text-amber-600 dark:text-[#22c55e]" />;
      case 'MousePointerClick': return <MousePointerClick className="w-5 h-5 text-red-700 dark:text-neon-green" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-500 dark:text-white" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-amber-500 dark:text-[#facc15]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-rose-500 dark:text-[#22c55e]" />;
      default: return <CheckCircle2 className="w-5 h-5 text-red-700 dark:text-[#facc15]" />;
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { 
      opacity: 1, scale: 1, y: 0,
      transition: { type: "spring", stiffness: 300, damping: 25 } 
    }
  };

  return (
    <section id="facilities" className="py-24 relative transition-colors duration-300 dark:bg-black bg-slate-50 overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-red-800/10 dark:bg-[#22c55e]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >

          <h2 className="text-3xl sm:text-5xl font-extrabold dark:text-white text-slate-900 tracking-tight">
            Our World-Class <span className="gradient-text dark:text-[#22c55e]">Institute Facilities</span>
          </h2>
          <p className="dark:text-slate-400 text-slate-600 text-sm sm:text-base">
            Equipped with modern technology and a conducive learning environment to maximize your learning efficiency.
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {facilitiesData.map((fac) => (
            <motion.div
              variants={cardVariants}
              key={fac.id}
              className="rounded-3xl dark:bg-black/60 dark:backdrop-blur-xl bg-white border dark:border-white/10 border-slate-200 hover:border-red-700/40 dark:hover:border-[#facc15]/50 overflow-hidden shadow-xl dark:shadow-[0_0_20px_rgba(250,204,21,0.1)] group transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]"
            >
              {/* Facility Image */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t dark:from-black from-slate-900/60 via-transparent to-transparent" />
                
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full dark:bg-black/80 bg-white/90 backdrop-blur-md dark:text-[#facc15] text-blue-700 text-[11px] font-bold border dark:border-[#facc15]/30 border-slate-200 shadow-sm">
                  {fac.badge}
                </span>
              </div>

              {/* Text Info */}
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl dark:bg-white/5 bg-slate-100 text-red-700 border dark:border-white/10 border-slate-200">
                    {getIcon(fac.iconName)}
                  </div>
                  <h3 className="text-lg font-bold dark:text-white text-slate-900 group-hover:text-red-700 dark:group-hover:text-neon-cyan transition-colors">
                    {fac.title}
                  </h3>
                </div>

                <p className="dark:text-slate-400 text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {fac.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

