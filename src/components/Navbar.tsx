import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { mobileDrawerVariants, EDITORIAL_EASE } from '../lib/motion';
import Magnetic from './ui/Magnetic';
import TextScramble from './ui/TextScramble';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`relative mx-auto transition-[max-width,border-radius,background-color,box-shadow,padding,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
          isScrolled
            ? 'max-w-5xl rounded-full bg-navy-card/78 backdrop-blur-3xl border border-ivory/15 shadow-[0_18px_48px_-14px_rgba(3,2,10,0.9),inset_0_1px_0_rgba(247,244,255,0.14)] px-5 sm:px-7'
            : 'max-w-full bg-midnight/65 backdrop-blur-xl border-b border-ivory/10 px-5 sm:px-8 lg:px-12'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 sm:gap-8 transition-[height,max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled ? 'h-14 md:h-15 max-w-5xl' : 'h-16 md:h-20 max-w-7xl'
          }`}
        >
          {/* Brand Wordmark */}
          <button
            type="button"
            id="nav-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center cursor-pointer text-left rounded-full group whitespace-nowrap shrink-0"
          >
            <span className="text-lg sm:text-xl font-bold tracking-tight uppercase text-gold group-hover:text-champagne transition-colors">
              FA
            </span>
            <span
              className="text-lavender/50 mx-2 transition-colors group-hover:text-gold"
              aria-hidden="true"
            >
              /
            </span>
            <span className="font-serif italic text-sm sm:text-base text-ivory group-hover:text-champagne transition-colors">
              Feeza Afzal
            </span>
          </button>

          {/* Desktop Navigation with Text-Scramble & Sliding Active Pill */}
          <LayoutGroup id="primary-nav-pills">
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                    onFocus={() => setHoveredNav(item.id)}
                    onBlur={() => setHoveredNav(null)}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={item.label}
                    className={`relative px-3.5 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-ivory'
                        : 'text-muted hover:text-ivory'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-gold/25 via-champagne/20 to-lavender/20 border border-ivory/20 shadow-[inset_0_1px_0_rgba(247,244,255,0.18),0_0_18px_rgba(167,139,250,0.28)]"
                      />
                    )}
                    <TextScramble
                      text={item.label}
                      active={hoveredNav === item.id}
                      className="relative z-10 inline-block"
                    />
                  </button>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Primary Action (Animated Conic Border + Magnetic + Sliding Arrow) + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <Magnetic>
                <div className="conic-border-shell rounded-full">
                  <button
                    type="button"
                    id="nav-cta"
                    onClick={() => handleNavClick('contact')}
                    className="btn-champagne rounded-full text-[11px] uppercase tracking-[0.16em] font-bold px-5 py-2 cursor-pointer whitespace-nowrap shrink-0 group"
                  >
                    <span>Hire Me</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                  </button>
                </div>
              </Magnetic>
            </div>

            <button
              type="button"
              id="mobile-menu-btn"
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-gold hover:text-champagne transition-colors cursor-pointer rounded-full"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Subtle Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
            transformOrigin: 'left',
          }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-gold via-champagne to-lavender pointer-events-none"
        />
      </div>

      {/* Mobile Drawer & Dismiss Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 bg-midnight/70 backdrop-blur-xs z-40"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-nav-drawer"
              variants={mobileDrawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="md:hidden relative z-50 mt-2 mx-2 rounded-2xl border border-ivory/15 bg-midnight-secondary/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
            >
              <nav aria-label="Mobile navigation" className="px-4 pt-3 pb-5 space-y-1.5">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      type="button"
                      key={item.id}
                      id={`mobile-nav-${item.id}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : idx * 0.035,
                        duration: 0.22,
                        ease: EDITORIAL_EASE,
                      }}
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between w-full text-left px-4 min-h-[44px] rounded-xl text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-gold/15 text-champagne border border-gold/30'
                          : 'text-muted hover:bg-gold/10 hover:text-ivory border border-transparent'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-[2px] w-4 bg-gold" aria-hidden="true" />}
                    </motion.button>
                  );
                })}
                <div className="pt-3">
                  <button
                    type="button"
                    id="mobile-nav-cta"
                    onClick={() => handleNavClick('contact')}
                    className="w-full btn-champagne rounded-xl min-h-[44px] text-xs uppercase tracking-[0.18em] font-bold py-3 cursor-pointer"
                  >
                    <span>Let&apos;s Work Together</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
