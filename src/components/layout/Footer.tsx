import React from 'react';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { instituteInfo } from '../../data/instituteData';

interface FooterProps {
  onOpenEnrollModal?: (courseId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEnrollModal }) => {

  return (
    <footer className="bg-red-950 dark:bg-black relative overflow-hidden pt-12 md:pt-20 pb-4 md:pb-8 text-red-50 dark:text-white">
      
      {/* Background Container to prevent 3D clipping */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* 3D Perspective Grid Background */}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Top Grid of Footer */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center md:text-left mb-10 md:mb-20">
          
          {/* Column 1 */}
          <div className="flex flex-col items-center md:items-start space-y-5 md:space-y-6">
            <Link to="/batch" className="px-6 py-2.5 bg-red-950 dark:bg-black rounded-full font-black text-xl text-white border-2 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.6)] inline-block relative z-20 hover:scale-105 transition-transform w-full sm:w-auto text-center">
              About our courses
            </Link>
            {/* Desktop Links */}
            <div className="hidden md:flex flex-col space-y-3 font-bold text-lg w-full">
              <Link to="/academic-batches" className="hover:underline underline-offset-4 text-amber-400 font-extrabold flex items-center gap-2">
                <span>Academic Batches (Nursery - BA)</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-400 text-black font-black uppercase">New</span>
              </Link>
              <Link to="/batch" className="hover:underline underline-offset-4">Computer Courses</Link>
              <Link to="/" className="hover:underline underline-offset-4">Why Choose Us</Link>
              <Link to="/about" className="hover:underline underline-offset-4">About Us</Link>
              <Link to="/gallery" className="hover:underline underline-offset-4">Gallery</Link>
            </div>
            
            {/* Mobile Links */}
            <div className="flex md:hidden flex-row flex-wrap justify-center gap-x-6 gap-y-3 font-bold text-base px-2 w-full mt-4">
              <Link to="/academic-batches" className="hover:underline underline-offset-4 text-amber-400 font-extrabold">Academic Batches</Link>
              <Link to="/batch" className="hover:underline underline-offset-4">Computer Courses</Link>
              <Link to="/" className="hover:underline underline-offset-4">Why Choose Us</Link>
              <Link to="/gallery" className="hover:underline underline-offset-4">Gallery</Link>
              <Link to="/contact" className="hover:underline underline-offset-4">Contact</Link>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-center space-y-5 md:space-y-6">
            <Link to="/gallery" className="px-6 py-2.5 bg-red-950 dark:bg-black rounded-full font-black text-xl text-white border-2 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)] inline-block relative z-20 hover:scale-105 transition-transform w-full sm:w-auto text-center">
              Gallery
            </Link>
            <button onClick={() => onOpenEnrollModal && onOpenEnrollModal()} className="group flex items-center justify-between sm:justify-start gap-3 pl-6 pr-2 py-2 rounded-full bg-white dark:bg-[#facc15] hover:bg-emerald-950 dark:hover:bg-[#fef08a] hover:text-white dark:hover:text-black border-2 border-emerald-400 dark:border-[#facc15] shadow-[0_0_20px_rgba(52,211,153,0.4)] dark:shadow-[0_0_20px_rgba(250,204,21,0.4)] text-red-950 dark:text-black font-black text-base transition-all w-[240px] sm:w-auto">
              <span>Apply Now</span>
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-white/20 flex items-center justify-center text-emerald-700 dark:text-black border-2 border-emerald-400 dark:border-black/20 group-hover:bg-emerald-800 dark:group-hover:bg-white/40 group-hover:text-emerald-300 shrink-0">
                <ChevronRight className="w-5 h-5" />
              </div>
            </button>
          </div>

          {/* Column 3: Contact & Social Handles with Text Labels */}
          <div className="flex flex-col items-center md:items-start space-y-4 md:space-y-4">
            <Link to="/contact" className="px-6 py-2.5 bg-red-950 dark:bg-black rounded-full font-black text-xl text-white border-2 border-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.6)] inline-block relative z-20 hover:scale-105 transition-transform w-full sm:w-auto text-center">
              Contact & Social
            </Link>

            <div className="flex flex-col space-y-3 relative z-20 w-full font-bold text-xs sm:text-sm">
              {/* Call Handle */}
              <a 
                href={`tel:${instituteInfo.rawPhone}`}
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-blue-400/40 hover:border-blue-400 text-slate-100 transition-all group shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-400 shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-blue-400" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-blue-400 uppercase tracking-wider font-extrabold">Phone Call</span>
                  <span className="text-xs sm:text-sm font-black text-white">{instituteInfo.phonePrimary}</span>
                </div>
              </a>

              {/* Email Handle */}
              <a 
                href={`mailto:${instituteInfo.email}`}
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-amber-400/40 hover:border-amber-400 text-slate-100 transition-all group shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-400 shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-amber-400 uppercase tracking-wider font-extrabold">Official Email</span>
                  <span className="text-xs font-bold text-white truncate max-w-[190px] sm:max-w-none">{instituteInfo.email}</span>
                </div>
              </a>

              {/* WhatsApp Handle */}
              <a 
                href={`https://wa.me/${instituteInfo.whatsappNumber.replace('+', '')}`} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-emerald-400/40 hover:border-emerald-400 text-slate-100 transition-all group shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-400 shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-emerald-400 uppercase tracking-wider font-extrabold">WhatsApp</span>
                  <span className="text-xs sm:text-sm font-black text-white">{instituteInfo.whatsappNumber}</span>
                </div>
              </a>

              {/* Instagram Handle */}
              <a 
                href="https://www.instagram.com/guptacomputerclass?igsi=dG4xZ3NnbWpieGgy" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-pink-400/40 hover:border-pink-400 text-slate-100 transition-all group shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center border border-pink-400 shrink-0 group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="url(#footer-ig-gradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <defs>
                      <linearGradient id="footer-ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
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
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-pink-400 uppercase tracking-wider font-extrabold">Instagram</span>
                  <span className="text-xs sm:text-sm font-black text-white">@guptacomputerclass</span>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Developer Section */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between font-bold text-xs sm:text-sm mb-6 md:mb-12 border-b border-red-800/20 pb-6 md:pb-8">
          <div>
            &copy; Gupta Computer Class 2026. All Rights Reserved.
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-4 md:mt-0 bg-gradient-to-r from-red-900 dark:from-black to-black px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-red-500/30 dark:border-white/10 shadow-[0_0_15px_rgba(220,38,38,0.2)] backdrop-blur-md">
            <span className="text-red-100 dark:text-white">Developed by <span className="font-black text-amber-400 tracking-wide">Raushan Raj</span></span>
            <span className="hidden sm:inline text-red-500/50">|</span>
            <div className="flex flex-row items-center gap-3 sm:gap-4 mt-1 sm:mt-0 flex-wrap justify-center">
              <a href="tel:8227824658" className="hover:text-amber-400 text-red-200 transition-colors flex items-center gap-1.5 whitespace-nowrap">
                <Phone className="w-4 h-4 text-amber-500" /> <span className="tracking-wide whitespace-nowrap">+91 82278 24658</span>
              </a>
              <span className="text-red-500/50">&bull;</span>
              <a href="mailto:raushanxpatna@gmail.com" className="hover:text-amber-400 text-red-200 transition-colors flex items-center gap-1.5 whitespace-nowrap">
                <Mail className="w-4 h-4 text-amber-500" /> <span className="tracking-wide whitespace-nowrap">raushanxpatna@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* GIANT FOOTER TEXT */}
        <div className="w-full flex justify-center items-center pb-4 px-2 overflow-hidden">
          <h1 
            className="font-black text-white dark:text-[#facc15] text-center tracking-tight leading-none whitespace-nowrap"
            style={{ fontSize: 'clamp(1rem, 5.5vw, 10rem)' }}
          >
            Gupta Computer Class @2023
          </h1>
        </div>

      </div>
    </footer>
  );
};

