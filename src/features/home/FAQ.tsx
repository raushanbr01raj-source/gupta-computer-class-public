import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Who can join Gupta Computer Class?",
    answer: "Anyone from school students (Class 9th-12th) to college students and professionals looking to learn computer skills, tally, and programming."
  },
  {
    question: "What are the class timings and schedule?",
    answer: "We offer flexible timings with multiple batches from morning to evening, including special weekend batches for professionals."
  },
  {
    question: "Are the classes live or recorded?",
    answer: "We focus on 100% offline, practical face-to-face learning where each student gets an individual PC and personalized attention."
  },
  {
    question: "How are practical tests conducted?",
    answer: "Regular practical assessments and mock tests are conducted to ensure you are fully prepared for your certification and real-world jobs."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-12 bg-gradient-to-b from-red-950 dark:from-black to-black overflow-hidden border-t border-red-900/30 dark:border-white/10">
      {/* 3D Perspective Grid Background (matches footer) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Light Mode Grid */}
        <div 
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.2) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(0,0,0,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(45deg) scale(2)',
            transformOrigin: 'top center'
          }}
        />
        {/* Dark Mode Grid */}
        <div 
          className="absolute inset-0 hidden dark:block"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(45deg) scale(2)',
            transformOrigin: 'top center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-red-950 dark:from-black via-red-950/80 dark:via-black/80 to-transparent" />
      </div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="mb-8 sm:mb-16">
          <h2 className="text-[32px] md:text-7xl font-black text-white tracking-tight leading-tight">
            got <span className="text-red-400 dark:text-[#facc15]">questions</span>?<br />
            we've got answers<span className="text-white text-4xl md:text-6xl align-top">*</span>
          </h2>
          <p className="hidden sm:block mt-6 text-slate-200 text-lg md:text-xl font-medium max-w-2xl">
            All the tools, guidance, and resources to master computer skills.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-5">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className="bg-red-900/10 backdrop-blur-sm rounded-2xl sm:rounded-[32px] overflow-hidden border border-red-800/20 transition-all shadow-xl hover:bg-red-900/20 hover:border-red-750"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 sm:p-6 md:p-8 text-left"
              >
                <span className="text-base sm:text-lg md:text-xl font-bold text-white pr-4 sm:pr-8">
                  {faq.question}
                </span>
                <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${openIndex === idx ? 'bg-white text-red-950 dark:text-black' : 'bg-red-800 dark:bg-[#facc15] text-white dark:text-black hover:bg-red-700 dark:hover:bg-[#fef08a]'}`}>
                  {openIndex === idx ? <Minus className="w-4 h-4 sm:w-6 sm:h-6" /> : <Plus className="w-4 h-4 sm:w-6 sm:h-6" />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-8 text-slate-300 font-semibold text-sm sm:text-base md:text-lg leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


