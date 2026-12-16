import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import WorkSection from './components/WorkSection';
import CertificatesSection from './components/CertificatesSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import CustomCursor from './components/ui/CustomCursor';
import EditorialSurfaceEffects from './components/ui/EditorialSurfaceEffects';
import { pageTransition } from './lib/motion';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [enableDesktopParallax, setEnableDesktopParallax] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Subtle background glow parallax (disabled on touch devices & reduced motion)
  const { scrollYProgress } = useScroll();
  const auroraParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, enableDesktopParallax ? -34 : 0]
  );

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnableDesktopParallax(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)');
    const update = () => setEnableDesktopParallax(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [shouldReduceMotion]);

  // Initialize Lenis smooth inertial scrolling (honors prefers-reduced-motion)
  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldReduceMotion]);

  const scrollToTopSmooth = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSectionChange = (sectionId: string) => {
    if (sectionId === activeSection) {
      scrollToTopSmooth();
      return;
    }

    setActiveSection(sectionId);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-midnight text-ivory font-sans flex flex-col justify-between selection:bg-gold/25 selection:text-champagne overflow-x-clip">
        {/* Desktop-Only Accent Cursor & Card Spotlight/Tilt */}
        <CustomCursor />
        <EditorialSurfaceEffects />

        {/* Full-Bleed Background Architecture: Rich Smooth Aurora Glows with Gentle Scroll Parallax */}
        <motion.div
          aria-hidden="true"
          style={{ y: auroraParallaxY }}
          className="pointer-events-none fixed -inset-y-12 inset-x-0 -z-10"
        >
          {/* Rich Hero Aurora Wash fading smoothly to #07060E ink */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 54% at 24% 26%, rgba(167, 139, 250, 0.2) 0%, rgba(167, 139, 250, 0.06) 44%, transparent 74%), radial-gradient(ellipse 62% 52% at 78% 28%, rgba(249, 197, 216, 0.16) 0%, rgba(167, 139, 250, 0.05) 45%, transparent 76%), radial-gradient(ellipse 58% 48% at 50% 82%, rgba(125, 211, 252, 0.11) 0%, transparent 72%)',
            }}
          />
          <div className="absolute inset-0 bg-editorial-grid opacity-35 [mask-image:radial-gradient(ellipse_110%_95%_at_50%_28%,#000_12%,transparent_82%)]" />
          {/* Violet Aurora Blob */}
          <div className="animate-aurora-1 absolute -top-48 left-[6%] h-[36rem] w-[36rem] sm:h-[46rem] sm:w-[46rem] rounded-full bg-[#A78BFA]/[0.16] blur-[130px]" />
          {/* Soft Rose Aurora Blob */}
          <div className="animate-aurora-2 absolute top-[10%] -right-24 h-[34rem] w-[34rem] sm:h-[44rem] sm:w-[44rem] rounded-full bg-[#F9C5D8]/[0.13] blur-[135px]" />
          {/* Aqua Aurora Blob */}
          <div className="animate-aurora-3 absolute -bottom-36 left-[24%] h-[32rem] w-[32rem] sm:h-[40rem] sm:w-[40rem] rounded-full bg-[#7DD3FC]/[0.11] blur-[130px]" />
        </motion.div>

        {/* Subtle 5% Film-Grain Texture Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[45] bg-film-grain opacity-[0.05] select-none"
        />

        {/* Floating Glass Pill Navigation */}
        <Navbar activeSection={activeSection} setActiveSection={handleSectionChange} />

        {/* Main Content Area with Smooth Cross-Fade & Slight Slide */}
        <main className="flex-grow max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-12 md:pt-6 md:pb-16 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              variants={pageTransition}
              initial={shouldReduceMotion ? false : 'initial'}
              animate="animate"
              exit="exit"
              className="w-full"
            >
              {activeSection === 'home' && (
                <HomeSection
                  onViewWork={() => handleSectionChange('work')}
                  onContact={() => handleSectionChange('contact')}
                />
              )}
              {activeSection === 'work' && <WorkSection />}
              {activeSection === 'certificates' && <CertificatesSection />}
              {activeSection === 'about' && (
                <AboutSection onNavigateToCertificates={() => handleSectionChange('certificates')} />
              )}
              {activeSection === 'contact' && <ContactSection />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Editorial Footer */}
        <Footer setActiveSection={handleSectionChange} onScrollTop={scrollToTopSmooth} />
      </div>
    </MotionConfig>
  );
}
