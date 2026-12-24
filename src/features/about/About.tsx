import React from 'react';
import { 
  Target, 
  CheckCircle2, 
  HeartHandshake
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { instituteInfo } from '../../data/instituteData';

export const About: React.FC = () => {


  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1, scale: 1, y: 0,
      transition: { type: 'spring', stiffness: 400, damping: 20 }
    }
  };

  return (
    <section id="about" className="py-20 relative transition-colors duration-300 dark:bg-black/20 bg-white border-y dark:border-white/5 border-slate-200 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-red-800/10 dark:bg-[#22c55e]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >

          <h2 className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900">
            Empowering Students with <span className="gradient-text dark:text-[#facc15]">Practical Tech Skills</span>
          </h2>
          <p className="dark:text-slate-400 text-slate-600 text-sm sm:text-base">
            Trusted computer education institute helping students, beginners and working professionals master computer skills effortlessly.
          </p>
        </motion.div>

        {/* Restructured Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Image Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 group aspect-[4/3]"
          >
            <div className="absolute inset-0 bg-red-900/10 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-500 z-10" />
            <img 
              src="/computer-lab-1.jpg" 
              alt="Students in computer lab" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            {/* Floating Badge */}
            <div className="absolute bottom-6 left-6 z-20 bg-white dark:bg-black/80 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-slate-100 dark:border-white/10 flex items-center gap-3">
              <div className="bg-red-100 dark:bg-amber-400/20 p-2 rounded-full text-red-700 dark:text-amber-400">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Established</div>
                <div className="text-sm font-black text-slate-900 dark:text-white">{instituteInfo.establishedYear}</div>
              </div>
            </div>
          </motion.div>

          {/* Welcome Text */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-[#facc15]/10 text-red-700 dark:text-[#facc15] font-bold text-xs uppercase tracking-widest">
              About Our Institute
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold dark:text-white text-slate-900 leading-tight">
              Welcome to <span className="text-red-700 dark:text-[#facc15]">{instituteInfo.name}</span>
            </h3>

            <p className="dark:text-slate-300 text-slate-600 leading-relaxed text-base">
              Join our premium computer training institute where we focus strictly on practical job-oriented skills. We believe in providing affordable education without compromising on the quality of learning or lab facilities.
            </p>

            <div className="mt-8 pt-8 border-t dark:border-white/10 border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-red-50 dark:bg-white/5 border border-red-100 dark:border-white/10 text-red-700 dark:text-[#facc15] shadow-sm">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold dark:text-white text-slate-900 mb-1">Simple Explanations</h4>
                  <p className="text-xs dark:text-slate-400 text-slate-500">Step-by-step easy language teaching suited for all backgrounds.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-cyan-50 dark:bg-white/5 border border-cyan-100 dark:border-white/10 text-cyan-700 dark:text-[#22c55e] shadow-sm">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold dark:text-white text-slate-900 mb-1">Experienced Guidance</h4>
                  <p className="text-xs dark:text-slate-400 text-slate-500">Individual mentor support during practical computer lab classes.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Mission & Vision Row */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <motion.div variants={cardVariants} className="p-8 lg:p-10 rounded-3xl dark:bg-black/40 dark:backdrop-blur-md bg-slate-50 border dark:border-white/10 border-slate-200 shadow-sm flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
            <div className="p-4 rounded-2xl bg-red-100 dark:bg-[#facc15]/10 text-red-700 dark:text-[#facc15] mb-5">
              <Target className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold dark:text-white text-slate-900 mb-3">Our Mission</h4>
            <p className="text-sm dark:text-slate-400 text-slate-600 leading-relaxed max-w-sm">
              To bridge the digital gap by delivering affordable, high-quality computer training that equips students with real career skills for jobs and business.
            </p>
          </motion.div>

          <motion.div variants={cardVariants} className="p-8 lg:p-10 rounded-3xl dark:bg-black/40 dark:backdrop-blur-md bg-slate-50 border dark:border-white/10 border-slate-200 shadow-sm flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
            <div className="p-4 rounded-2xl bg-cyan-100 dark:bg-[#22c55e]/10 text-cyan-700 dark:text-[#22c55e] mb-5">
              <HeartHandshake className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold dark:text-white text-slate-900 mb-3">Our Core Commitment</h4>
            <p className="text-sm dark:text-slate-400 text-slate-600 leading-relaxed max-w-sm">
              Guaranteed hands-on lab time, updated software tools, transparent fee structure, and dedicated exam & certification assistance.
            </p>
          </motion.div>
        </motion.div>


      </div>
    </section>
  );
};

