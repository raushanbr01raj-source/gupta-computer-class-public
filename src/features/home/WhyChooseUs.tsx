import React from 'react';
import { 
  UserCheck, 
  Cpu, 
  BadgeIndianRupee, 
  Server, 
  Users2, 
  Briefcase, 
  ClipboardCheck, 
  Award, 
  ShieldCheck 
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { whyChooseData } from '../../data/instituteData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'UserCheck': return <UserCheck className="w-10 h-10 text-red-700 dark:text-[#facc15]" />;
      case 'Cpu': return <Cpu className="w-10 h-10 text-amber-600 dark:text-[#22c55e]" />;
      case 'BadgeIndianRupee': return <BadgeIndianRupee className="w-10 h-10 text-red-700 dark:text-neon-green" />;
      case 'Server': return <Server className="w-10 h-10 text-purple-500 dark:text-white" />;
      case 'Users2': return <Users2 className="w-10 h-10 text-amber-500 dark:text-[#ff003c]" />;
      case 'Briefcase': return <Briefcase className="w-10 h-10 text-rose-500 dark:text-[#facc15]" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-10 h-10 text-sky-500 dark:text-[#22c55e]" />;
      case 'Award': return <Award className="w-10 h-10 text-indigo-500 dark:text-neon-green" />;
      default: return <ShieldCheck className="w-10 h-10 text-red-700 dark:text-[#facc15]" />;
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
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, y: 0, scale: 1,
      transition: { type: "spring", stiffness: 400, damping: 20 } 
    }
  };

  return (
    <section id="why-us" className="pt-4 pb-12 relative transition-colors duration-300 dark:bg-black/40 bg-white border-t dark:border-white/5 border-slate-200 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-red-800/10 dark:bg-[#facc15]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-16 space-y-4"
        >
          <h2 className="text-xl sm:text-3xl lg:text-5xl font-extrabold dark:text-white text-slate-900 tracking-tight whitespace-nowrap sm:whitespace-normal">
            Why Choose <span className="gradient-text dark:text-[#22c55e]">Gupta Computer Class</span>?
          </h2>
          <p className="hidden sm:block dark:text-slate-400 text-slate-600 text-sm sm:text-base">
            We prioritize quality teaching, 1-on-1 practical lab attention, and job readiness above all else.
          </p>
        </motion.div>

        {/* 8 Feature Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6"
        >
          {whyChooseData.map((item, idx) => (
            <motion.div
              variants={cardVariants}
              key={idx}
              className={`p-1.5 sm:p-6 rounded-xl sm:rounded-3xl dark:bg-black/60 dark:backdrop-blur-xl bg-slate-50 border dark:border-white/10 border-slate-200 hover:border-red-700/40 dark:hover:border-[#facc15]/50 dark:hover:shadow-[0_0_20px_rgba(250,204,21,0.15)] hover:bg-white transition-all duration-300 group shadow-md flex flex-col justify-start items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 hover:scale-105 ${idx === 8 ? 'sm:hidden' : ''}`}
            >
              <div className="w-10 h-10 sm:w-24 sm:h-24 rounded-lg sm:rounded-2xl dark:bg-white/5 bg-slate-100 border dark:border-white/10 border-slate-200 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-transform [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-10 sm:[&>svg]:h-10">
                {getIcon(item.iconName)}
              </div>

              <h3 className="text-[9px] sm:text-lg font-black dark:text-white text-slate-900 group-hover:text-red-700 dark:group-hover:text-[#facc15] transition-colors leading-tight px-1">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

