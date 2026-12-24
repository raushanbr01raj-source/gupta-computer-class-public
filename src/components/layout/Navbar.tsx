import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { instituteInfo } from '../../data/instituteData';
import { ThemeToggle } from '../ui/ThemeToggle';

interface NavbarProps {
  onOpenEnrollModal: (courseId?: string) => void;
  onOpenBatchModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnrollModal, onOpenBatchModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleBatchClick = (e: React.MouseEvent) => {
    if (onOpenBatchModal) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onOpenBatchModal();
    } else {
      handleLinkClick();
    }
  };

  return (
    <div className="fixed top-2 sm:top-4 left-0 right-0 z-50 flex justify-center px-2 sm:px-4 pointer-events-none">
      <header
        className={`pointer-events-auto transition-all duration-300 w-full max-w-[1320px] rounded-full border flex flex-col justify-center ${isScrolled
          ? 'dark:bg-black/95 bg-white/95 backdrop-blur-xl shadow-2xl py-2 sm:py-2.5 border-slate-300 dark:border-slate-700 md:border-slate-200/50 md:dark:border-white/10'
          : 'dark:bg-black bg-white py-2 sm:py-3 shadow-md md:shadow-xl dark:shadow-none border-slate-300 dark:border-slate-700 md:border-slate-100 md:dark:border-transparent'
          }`}
      >
        <div className="px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2 sm:gap-3 w-full">

          {/* Logo Section */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link to="/" onClick={handleLinkClick} className="flex items-center gap-2 sm:gap-3 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-13 lg:h-13 bg-white rounded-full flex items-center justify-center p-0.5 border-2 dark:border-white/20 border-slate-100 group-hover:border-red-800 dark:group-hover:border-[#facc15] dark:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all overflow-hidden shrink-0">
                <img
                  src={instituteInfo.logoUrl}
                  alt="Gupta Computer Class Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="hidden xl:block">
                <span className="font-extrabold dark:text-white text-slate-900 text-lg lg:text-xl tracking-tight leading-tight flex flex-col group-hover:text-red-800 dark:group-hover:text-[#facc15] transition-colors whitespace-nowrap">
                  <span>Gupta</span>
                  <span>Computer Class</span>
                </span>
              </div>
              {/* Tablet / Laptop text */}
              <div className="hidden lg:block xl:hidden">
                <span className="font-black dark:text-white text-slate-900 text-base tracking-tight leading-tight flex flex-col whitespace-nowrap">
                  <span>Gupta</span>
                  <span>Computer Class</span>
                </span>
              </div>
              {/* Mobile text */}
              <div className="block lg:hidden">
                <span className="font-extrabold dark:text-white text-slate-900 text-[14px] sm:text-sm tracking-tight leading-tight flex flex-col whitespace-nowrap">
                  <span>Gupta</span>
                  <span>Computer Class</span>
                </span>
              </div>
            </Link>
          </div>

          {/* Center Links — desktop only (lg and above) */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-5 text-xs xl:text-base font-extrabold dark:text-white text-slate-700 shrink">
            <Link to="/batch" onClick={handleLinkClick} className={`transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer ${location.pathname === '/batch' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>
              <span>Computer Batches</span>
            </Link>
            <Link to="/academic-batches" onClick={handleLinkClick} className={`transition-colors flex items-center gap-1 whitespace-nowrap ${location.pathname === '/academic-batches' ? 'text-red-800 dark:text-[#facc15]' : 'text-amber-600 dark:text-amber-400 hover:text-red-800 dark:hover:text-[#facc15]'}`}>
              <span>Academic Batches</span>
            </Link>
            <Link to="/about" onClick={handleLinkClick} className={`transition-colors whitespace-nowrap ${location.pathname === '/about' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>About Us</Link>
            <Link to="/gallery" onClick={handleLinkClick} className={`transition-colors whitespace-nowrap ${location.pathname === '/gallery' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>Gallery</Link>
            <Link to="/contact" onClick={handleLinkClick} className={`transition-colors whitespace-nowrap ${location.pathname === '/contact' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>Contact</Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">

            {/* Desktop Action Button */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
              <ThemeToggle />
              <button
                onClick={() => onOpenEnrollModal()}
                className="group flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 lg:pl-4 lg:pr-2 lg:py-2 rounded-full bg-red-800 dark:bg-[#facc15] hover:bg-red-700 dark:hover:bg-[#fef08a] text-white dark:text-black font-bold text-xs xl:text-sm transition-all shadow-md shrink-0"
              >
                <span>Enroll Now</span>
                <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-white flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors text-red-800 dark:text-black shrink-0">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>

            {/* Mobile right — ThemeToggle + Batch pill + Hamburger */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <ThemeToggle />
              <button
                onClick={handleBatchClick}
                className="px-3 py-1.5 rounded-full bg-red-800 dark:bg-[#facc15] text-white dark:text-black text-[11px] font-extrabold shadow-md hover:bg-red-700 dark:hover:bg-[#fef08a] transition-colors tracking-wide whitespace-nowrap cursor-pointer"
              >
                Batch
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="dark:text-white text-slate-900 hover:text-red-800 dark:hover:text-[#facc15] p-1.5 rounded-full dark:bg-white/5 bg-slate-100 border border-slate-300 dark:border-white/10 transition-colors"
                aria-label="Open menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-24 rounded-3xl dark:bg-black/95 bg-white/95 backdrop-blur-2xl border dark:border-white/10 border-slate-200 p-6 shadow-2xl z-40 pointer-events-auto">
          <div className="flex flex-col gap-4 text-base font-bold dark:text-white text-slate-800">
            <Link to="/" onClick={handleLinkClick} className={`transition-colors ${location.pathname === '/' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>Home</Link>
            <Link to="/batch" onClick={handleLinkClick} className={`w-full text-left transition-colors flex items-center justify-between cursor-pointer ${location.pathname === '/batch' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>
              <span>Computer Batches</span>
            </Link>
            <Link to="/academic-batches" onClick={handleLinkClick} className={`transition-colors font-extrabold flex items-center justify-between ${location.pathname === '/academic-batches' ? 'text-red-800 dark:text-[#facc15]' : 'text-amber-600 dark:text-amber-400 hover:text-red-800 dark:hover:text-[#facc15]'}`}>
              <span>Academic Batches</span>
            </Link>
            <Link to="/about" onClick={handleLinkClick} className={`transition-colors ${location.pathname === '/about' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>About Us</Link>
            <Link to="/gallery" onClick={handleLinkClick} className={`transition-colors ${location.pathname === '/gallery' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>Gallery</Link>
            <Link to="/contact" onClick={handleLinkClick} className={`transition-colors ${location.pathname === '/contact' ? 'text-red-800 dark:text-[#facc15]' : 'hover:text-red-800 dark:hover:text-[#facc15]'}`}>Contact Us</Link>
            <div className="pt-4 mt-2 border-t dark:border-white/10 border-slate-200">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnrollModal();
                }}
                className="w-full py-4 rounded-xl bg-red-800 dark:bg-[#facc15] text-white dark:text-black font-extrabold text-lg shadow-[0_4px_14px_0_rgba(153,27,27,0.39)] dark:shadow-[0_4px_14px_0_rgba(250,204,21,0.39)] transition-all"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
