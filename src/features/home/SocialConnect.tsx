
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

import { instituteInfo } from '../../data/instituteData';

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const SocialConnect = () => {
  const socials = [
    {
      name: 'Instagram',
      username: '@guptacomputerclass',
      link: 'https://www.instagram.com/guptacomputerclass?utm_source=qr&igsi=dG4xZ3NnbWpieGgy',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="url(#ig-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-8 h-8 sm:w-16 sm:h-16 mb-2 sm:mb-4 group-hover:scale-110 transition-transform"
        >
          <defs>
            <linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f09433" />
              <stop offset="25%" stopColor="#e6683c" />
              <stop offset="50%" stopColor="#dc2743" />
              <stop offset="75%" stopColor="#cc2366" />
              <stop offset="100%" stopColor="#bc1888" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ),
      color: 'hover:bg-pink-50 dark:hover:bg-pink-900/20 border-pink-100 dark:border-pink-900/30'
    },
    {
      name: 'LinkedIn',
      username: 'Gupta Computer Class',
      link: 'https://www.linkedin.com/company/gupta-computer-class/',
      icon: <LinkedInIcon className="w-8 h-8 sm:w-16 sm:h-16 mb-2 sm:mb-4 text-[#0077b5] group-hover:scale-110 transition-transform" />,
      color: 'hover:bg-blue-50 dark:hover:bg-blue-900/20 border-blue-100 dark:border-blue-900/30'
    },
    {
      name: 'WhatsApp',
      username: instituteInfo.phonePrimary,
      link: `https://wa.me/91${instituteInfo.rawPhone}`,
      icon: <WhatsAppIcon className="w-8 h-8 sm:w-16 sm:h-16 mb-2 sm:mb-4 text-[#25D366] group-hover:scale-110 transition-transform" />,
      color: 'hover:bg-green-50 dark:hover:bg-green-900/20 border-green-100 dark:border-green-900/30'
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: { 
      y: 0, opacity: 1, scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 } 
    }
  };

  return (
    <section className="py-8 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 relative overflow-hidden border-t border-slate-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-6 sm:mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tight"
          >
            Connect With <span className="text-red-800 dark:text-[#facc15]">Us</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="hidden sm:block text-slate-600 dark:text-slate-400 max-w-4xl mx-auto font-medium"
          >
            Stay updated with our latest batches, student achievements, and tech tips on social media.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-3 md:grid-cols-3 gap-1.5 sm:gap-6 lg:gap-10 max-w-5xl mx-auto"
        >
          {socials.map((social, index) => (
            <motion.a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              className={`group flex flex-col items-center justify-center p-2 sm:p-8 lg:p-12 rounded-xl sm:rounded-3xl border bg-white dark:bg-black/40 backdrop-blur-sm shadow-lg dark:shadow-[0_0_20px_rgba(255,255,255,0.02)] transition-all duration-300 hover:-translate-y-2 ${social.color}`}
            >
              {social.icon}
              <h3 className="text-[10px] sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-1 sm:mb-2">{social.name}</h3>
              <p className="text-[8px] sm:text-sm lg:text-base font-semibold text-slate-600 dark:text-slate-400 tracking-wide truncate w-full text-center">
                {social.username}
              </p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

