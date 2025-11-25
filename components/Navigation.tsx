import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface NavigationProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const EASE = [0.22, 1, 0.36, 1] as const;

  const menuVariants: Variants = {
    closed: { 
      opacity: 0, 
      scale: 0.98,
      transition: { 
        staggerChildren: 0.05, 
        staggerDirection: -1,
        duration: 0.2
      } 
    },
    open: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        staggerChildren: 0.08, 
        delayChildren: 0.1,
        duration: 0.4,
        ease: EASE
      } 
    }
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 md:px-6 pt-4`}
      >
        <div 
          className={`max-w-7xl mx-auto rounded-full transition-all duration-500 flex items-center justify-between px-6 py-4 ${
            scrolled 
              ? 'bg-white/70 dark:bg-navy-950/70 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-sm' 
              : 'bg-transparent border border-transparent'
          }`}
        >
          <Link to="/" className="z-50 relative group">
            <Logo className="h-7 w-auto transition-transform duration-300 group-hover:scale-105" dark={isDark} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <Link 
              to="/"
              className={`text-sm font-medium tracking-tight hover:text-teal-600 dark:hover:text-teal-400 transition-colors relative group ${
                location.pathname === '/' ? 'text-teal-600 dark:text-teal-400' : 'text-navy-900 dark:text-navy-50'
              }`}
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-teal-600 dark:bg-teal-400 transition-all duration-300 group-hover:w-full" />
            </Link>
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-medium tracking-tight hover:text-teal-600 dark:hover:text-teal-400 transition-colors relative group ${
                  location.pathname === link.path ? 'text-teal-600 dark:text-teal-400' : 'text-navy-900 dark:text-navy-50'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-teal-600 dark:bg-teal-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-navy-900 dark:text-navy-50 hover:bg-navy-100 dark:hover:bg-navy-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <button className={`relative px-5 py-2 overflow-hidden rounded-full text-xs font-bold uppercase tracking-widest transition-all ${scrolled ? 'bg-navy-900 dark:bg-white text-white dark:text-navy-900 hover:bg-navy-800 dark:hover:bg-sand-200' : 'bg-white dark:bg-navy-900 text-navy-900 dark:text-white border border-navy-100 dark:border-navy-800 hover:border-navy-900 dark:hover:border-white'}`}>
              <span className="relative z-10">
                Waitlist
              </span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden">
             <button 
              onClick={toggleTheme}
              className="p-1 text-navy-900 dark:text-navy-50"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              className="z-50 p-1 text-navy-900 dark:text-navy-50"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 bg-sand-50/98 dark:bg-navy-950/98 backdrop-blur-2xl flex flex-col items-center justify-center space-y-8 md:hidden p-6"
          >
            <Logo className="h-10 mb-8 absolute top-8 left-6" dark={isDark} />
            
            <motion.div variants={itemVariants}>
              <Link 
                to="/"
                onClick={() => setMobileOpen(false)}
                className="text-4xl font-light tracking-tighter text-navy-900 dark:text-white"
              >
                Home
              </Link>
            </motion.div>
            
            {navLinks.map((link) => (
              <motion.div key={link.name} variants={itemVariants}>
                <Link 
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="text-4xl font-light tracking-tighter text-navy-900 dark:text-white"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            
            <motion.div variants={itemVariants} className="w-full flex flex-col items-center">
              <div className="h-px w-20 bg-navy-900/10 dark:bg-white/10 my-8" />
              <Link 
                to="/pricing" 
                onClick={() => setMobileOpen(false)}
                className="px-10 py-5 bg-navy-900 dark:bg-white text-white dark:text-navy-900 rounded-full text-xl font-medium"
              >
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;