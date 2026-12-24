import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Monitor, 
  Pencil, 
  GraduationCap, 
  Code, 
  MousePointer2,
  Keyboard,
  Calculator,
  FileSpreadsheet,
  Award
} from 'lucide-react';

const floatingElements = [
  { icon: BookOpen, color: 'text-slate-800' },
  { icon: Monitor, color: 'text-blue-900' },
  { icon: Pencil, color: 'text-slate-700' },
  { icon: GraduationCap, color: 'text-slate-900' },
  { icon: Code, color: 'text-slate-600' },
  { icon: MousePointer2, color: 'text-blue-800' },
  { icon: Keyboard, color: 'text-slate-800' },
  { icon: Calculator, color: 'text-gray-700' },
  { icon: FileSpreadsheet, color: 'text-slate-700' },
  { icon: Award, color: 'text-blue-900' },
];

export const FloatingBackground: React.FC = () => {
  return (
    <div className="hidden md:block fixed inset-0 pointer-events-none overflow-hidden z-[-1] opacity-[0.12] dark:opacity-[0.05]">
      {Array.from({ length: 20 }).map((_, i) => {
        const element = floatingElements[i % floatingElements.length];
        const Icon = element.icon;
        
        // Random starting positions
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        
        // Random drift amounts
        const driftX = (Math.random() - 0.5) * 20; 
        const driftY = (Math.random() - 0.5) * 20;
        
        // Size and timing
        const size = Math.random() * 45 + 25; // 25px to 70px
        const duration = Math.random() * 25 + 35; // 35s to 60s slow drift
        const delay = Math.random() * -50; // Negative delay so they are already moving

        return (
          <motion.div
            key={i}
            className={`absolute ${element.color} dark:text-white drop-shadow-sm`}
            initial={{
              left: `${randomX}%`,
              top: `${randomY}%`,
              rotate: Math.random() * 360,
            }}
            animate={{
              left: [`${randomX}%`, `${randomX + driftX}%`, `${randomX}%`],
              top: [`${randomY}%`, `${randomY + driftY}%`, `${randomY}%`],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "linear",
              delay: delay,
            }}
          >
            <Icon size={size} strokeWidth={1.5} />
          </motion.div>
        );
      })}
    </div>
  );
};


