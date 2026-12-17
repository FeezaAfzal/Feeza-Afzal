import { useState, useEffect, MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import {
  Palette,
  Code,
  PenTool,
  Languages,
  ArrowRight,
  MapPin,
  Linkedin,
  Instagram,
  Github,
  Mail,
} from 'lucide-react';
import { PROFILE, PROJECTS, CERTIFICATIONS } from '../data';
import { EDITORIAL_EASE, clipReveal, staggerContainer, fadeUp, viewportConfig } from '../lib/motion';
import Magnetic from './ui/Magnetic';
import SplitTextReveal from './ui/SplitTextReveal';
import AnimatedCounter from './ui/AnimatedCounter';
import SectionDivider from './ui/SectionDivider';

interface HomeSectionProps {
  onViewWork: () => void;
  onContact: () => void;
}

// Track initial preloader curtain per page session so tab-switching back to Home stays instant
let hasPlayedIntroSequence = false;

const SKILLS_MARQUEE = [
  'Graphic Design',
  'Web Development',
  'React',
  'Brand Identity',
  'Content Writing',
  'Illustration',
  'TypeScript',
  'Print-on-Demand',
  'Amazon KDP',
  'SEO',
  'Tailwind CSS',
  'Event Branding',
];

export default function HomeSection({ onViewWork, onContact }: HomeSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [canPointerEffects, setCanPointerEffects] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)').matches
      : true
  );
  const [showIntroOverlay, setShowIntroOverlay] = useState<boolean>(
    () => !hasPlayedIntroSequence && !shouldReduceMotion
  );
  const [heroRevealed, setHeroRevealed] = useState<boolean>(
    () => hasPlayedIntroSequence || Boolean(shouldReduceMotion)
  );
  const [loaderPercent, setLoaderPercent] = useState<number>(0);
  const [avatarFailed, setAvatarFailed] = useState(false);

  // Subtle scroll-linked parallax on hero portrait (desktop fine-pointer only)
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, shouldReduceMotion || !canPointerEffects ? 0 : 28]);

  // Gentle mouse parallax (6-10px) for portrait and floating glass chips around hero portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const portraitParallaxX = useSpring(useTransform(mouseX, [-1, 1], [-6, 6]), { stiffness: 120, damping: 24 });
  const portraitParallaxY = useSpring(useTransform(mouseY, [-1, 1], [-6, 6]), { stiffness: 120, damping: 24 });
  const chipParallaxX1 = useSpring(useTransform(mouseX, [-1, 1], [-9, 9]), { stiffness: 130, damping: 24 });
  const chipParallaxY1 = useSpring(useTransform(mouseY, [-1, 1], [-7, 7]), { stiffness: 130, damping: 24 });
  const chipParallaxX2 = useSpring(useTransform(mouseX, [-1, 1], [9, -9]), { stiffness: 130, damping: 24 });
  const chipParallaxY2 = useSpring(useTransform(mouseY, [-1, 1], [8, -8]), { stiffness: 130, damping: 24 });
  const chipParallaxX3 = useSpring(useTransform(mouseX, [-1, 1], [-8, 8]), { stiffness: 130, damping: 24 });
  const chipParallaxY3 = useSpring(useTransform(mouseY, [-1, 1], [9, -9]), { stiffness: 130, damping: 24 });
  const chipParallaxX4 = useSpring(useTransform(mouseX, [-1, 1], [7, -7]), { stiffness: 130, damping: 24 });
  const chipParallaxY4 = useSpring(useTransform(mouseY, [-1, 1], [-7, 7]), { stiffness: 130, damping: 24 });

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const pointerMedia = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)');
    const updateMatch = () => {
      setIsDesktop(media.matches);
      setCanPointerEffects(pointerMedia.matches);
    };
    updateMatch();
    media.addEventListener('change', updateMatch);
    pointerMedia.addEventListener('change', updateMatch);
    return () => {
      media.removeEventListener('change', updateMatch);
      pointerMedia.removeEventListener('change', updateMatch);
    };
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !showIntroOverlay) {
      hasPlayedIntroSequence = true;
      setShowIntroOverlay(false);
      setHeroRevealed(true);
      return;
    }

    const durationMs = isDesktop ? 1350 : 850;
    const countControls = animate(0, 100, {
      duration: durationMs / 1000 - 0.15,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setLoaderPercent(Math.round(latest)),
    });

    const timer = window.setTimeout(() => {
      hasPlayedIntroSequence = true;
      setShowIntroOverlay(false);
      setHeroRevealed(true);
    }, durationMs);

    return () => {
      countControls.stop();
      window.clearTimeout(timer);
    };
  }, [shouldReduceMotion, showIntroOverlay, isDesktop]);

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !canPointerEffects) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, nx)));
    mouseY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToServices = () => {
    const target = document.getElementById('client-guide-section');
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const baseDelay = heroRevealed && !hasPlayedIntroSequence ? 0.18 : 0.06;
  const skipHeavyMotion = Boolean(shouldReduceMotion) || !isDesktop;
  const skipPointerMotion = Boolean(shouldReduceMotion) || !canPointerEffects;

  const highlights = [
    {
      num: '01',
      category: 'Graphic Design',
      title: 'Brand Identity & Layouts',
      desc: 'Creating high-impact logos, brand kits, social templates, and original print-ready vector merchandise illustrations.',
      tag: 'Canva, Pod, Illustrator',
    },
    {
      num: '02',
      category: 'Web Development',
      title: 'Interactive Web Apps',
      desc: 'Building lightweight, fully responsive professional B2B websites, combining functional backend proxying with elegant UI.',
      tag: 'React, Tailwind, Express',
    },
    {
      num: '03',
      category: 'Content Strategy',
      title: 'Creative Storytelling',
      desc: 'Authoring technology research papers and SEO-optimized essays on Medium, ensuring perfect clarity and high engagement.',
      tag: 'Medium, SEO, Copywriting',
    },
  ];

  const profileGithub = (PROFILE as { github?: string }).github;
  const heroSocialLinks = [
    ...(profileGithub
      ? [
          {
            id: 'github',
            label: 'GitHub',
            href: profileGithub,
            icon: Github,
            external: true,
          },
        ]
      : []),
    ...(PROFILE.linkedin
      ? [
          {
            id: 'linkedin',
            label: 'LinkedIn',
            href: PROFILE.linkedin,
            icon: Linkedin,
            external: true,
          },
        ]
      : []),
    ...(PROFILE.instagram
      ? [
          {
            id: 'instagram',
            label: 'Instagram',
            href: PROFILE.instagram,
            icon: Instagram,
            external: true,
          },
        ]
      : []),
    ...(PROFILE.email
      ? [
          {
            id: 'email',
            label: 'Email',
            href: `mailto:${PROFILE.email}`,
            icon: Mail,
            external: false,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-24 pb-16">
      {/* Refined SVG Stroke Preloader ("FA" draw-in + percentage counter + lifting curtain) */}
      <AnimatePresence>
        {showIntroOverlay && (
          <motion.div
            key="hero-preloader-curtain"
            initial={{ y: '0%' }}
            exit={{
              y: '-100%',
              transition: { duration: 0.65, ease: EDITORIAL_EASE },
            }}
            className="fixed inset-0 z-[90] bg-midnight flex flex-col items-center justify-center px-6 select-none pointer-events-none"
            aria-hidden="true"
          >
            <div className="flex flex-col items-center gap-6">
              {/* SVG Monogram "FA" Stroke Draw-In */}
              <svg
                viewBox="0 0 140 84"
                fill="none"
                className="w-32 h-20"
              >
                <defs>
                  <linearGradient id="preloader-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A78BFA" />
                    <stop offset="52%" stopColor="#F9C5D8" />
                    <stop offset="100%" stopColor="#7DD3FC" />
                  </linearGradient>
                </defs>
                {/* Letter F */}
                <motion.path
                  d="M22 68 V16 H62 M22 42 H52"
                  stroke="url(#preloader-stroke)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                />
                {/* Letter A */}
                <motion.path
                  d="M72 68 L95 16 L118 68 M81 50 H109"
                  stroke="url(#preloader-stroke)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 0.14, duration: 0.7, ease: EDITORIAL_EASE }}
                />
              </svg>

              {/* Percentage Counter & Subtle Label */}
              <div className="flex items-center gap-4 font-mono text-xs tracking-[0.26em] uppercase">
                <span className="text-muted">Feeza Afzal</span>
                <span className="text-gold/40">/</span>
                <span className="text-champagne tabular-nums font-semibold w-11 text-right">
                  {String(loaderPercent).padStart(2, '0')}%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Editorial Hero */}
      <motion.section
        aria-label="Introduction"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={heroRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="relative min-h-[calc(100svh-6.25rem)] flex flex-col justify-center py-4 sm:py-6 text-left"
      >
        {/* Subtle Hero Background Depth: Masked Dot-Grid (desktop/tablet) + Slow Drifting Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 sm:-inset-x-8 -inset-y-6 z-0 select-none"
        >
          {/* Faint dot-grid pattern across the hero (~5% opacity) fading out cleanly at edges */}
          <div className="hidden md:block absolute inset-0 bg-hero-dot-grid [mask-image:radial-gradient(ellipse_76%_68%_at_50%_46%,#000_20%,transparent_78%)]" />

          {/* Soft radial glow behind the headline (violet with subtle rose, ~20% peak fading seamlessly) */}
          <div
            className={`absolute -top-12 -left-16 w-[24rem] h-[24rem] sm:w-[36rem] sm:h-[34rem] lg:w-[44rem] lg:h-[40rem] rounded-full bg-hero-glow-headline ${
              skipHeavyMotion ? '' : 'animate-hero-glow-1'
            }`}
          />

          {/* Soft radial glow behind the portrait (violet with touch of rose, ~22% peak fading seamlessly) */}
          <div
            className={`absolute top-[4%] -right-12 lg:right-[-2rem] w-[22rem] h-[22rem] sm:w-[32rem] sm:h-[34rem] lg:w-[38rem] lg:h-[38rem] rounded-full bg-hero-glow-portrait ${
              skipHeavyMotion ? '' : 'animate-hero-glow-2'
            }`}
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Oversized Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 relative z-10">
            {/* Availability & Role Row */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ delay: baseDelay, duration: 0.5, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-navy-card/70 backdrop-blur-xl border border-ivory/15 shadow-[inset_0_1px_0_rgba(247,244,255,0.12)]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <motion.span
                      animate={{ scale: [1, 1.85, 1], opacity: [0.65, 0, 0.65] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full bg-champagne"
                    />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                </span>
                <span className="font-sans text-[13px] sm:text-sm tracking-normal text-champagne font-medium">
                  Available for client work &amp; tutoring
                </span>
              </div>

              <span className="font-sans text-sm tracking-normal text-lavender font-medium">
                Creative technologist
              </span>
            </motion.div>

            {/* Oversized Clamp Headline (up to 6.5rem, 1.12 line-height, unclipped descenders) */}
            <div className="space-y-4">
              <SplitTextReveal
                as="h1"
                trigger={heroRevealed}
                delay={baseDelay + 0.06}
                stagger={0.055}
                className="font-serif font-light text-[clamp(2.85rem,6.4vw,6.5rem)] leading-[1.12] tracking-[-0.03em] text-ivory"
                segments={[
                  { text: 'Turning Ideas Into ' },
                  { text: 'Digital Experiences.', className: 'italic font-normal aurora-flow-text' },
                ]}
              />

              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={heroRevealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ delay: baseDelay + 0.34, duration: 0.55, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left' }}
                className="hairline-gradient w-32 sm:w-48"
                aria-hidden="true"
              />
            </div>

            {/* Supporting Copy (strictly under 70ch) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: baseDelay + 0.36, duration: 0.55, ease: EDITORIAL_EASE }}
              className="space-y-2 max-w-[54ch]"
            >
              <p className="text-ivory/90 text-base sm:text-lg leading-relaxed font-light">
                I&apos;m <span className="font-serif italic text-champagne font-normal">Feeza Afzal</span> — a Computer Science undergraduate exploring the intersection of design, technology, and creativity.
              </p>
              <p className="text-muted text-sm leading-relaxed font-light">
                {PROFILE.title} · {PROFILE.subTitle}.
              </p>
            </motion.div>

            {/* Primary CTA & Secondary CTA */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: baseDelay + 0.48, duration: 0.5, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Magnetic>
                <div className="conic-border-shell rounded-full inline-block">
                  <button
                    type="button"
                    id="hero-cta-work"
                    onClick={onViewWork}
                    className="btn-champagne rounded-full px-7 sm:px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-bold cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-midnight group"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" />
                  </button>
                </div>
              </Magnetic>

              <Magnetic strength={0.16} maxOffset={4}>
                <button
                  type="button"
                  id="hero-cta-contact"
                  onClick={onContact}
                  className="btn-editorial-outline rounded-full px-6 sm:px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold group"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" />
                </button>
              </Magnetic>

              {/* Subtle Round Glass Social Icon Buttons */}
              <div className="flex items-center gap-2.5" aria-label="Direct social and contact links">
                {heroSocialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-navy-card/70 backdrop-blur-xl border border-ivory/15 text-ivory/85 shadow-[inset_0_1px_0_rgba(247,244,255,0.12)] transition-[transform,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-champagne/55 hover:text-champagne hover:shadow-[0_10px_24px_-6px_rgba(167,139,250,0.45),0_0_14px_-2px_rgba(249,197,216,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </motion.div>

            {/* Real Figures Count-Up Bar */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ delay: baseDelay + 0.56, duration: 0.5, ease: EDITORIAL_EASE }}
              className="pt-4 border-t border-ivory/10 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg"
            >
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-light text-champagne">
                  <AnimatedCounter value={45} suffix="+" />
                </div>
                <p className="font-sans text-[13px] tracking-normal text-muted mt-0.5">
                  Designs
                </p>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-light text-ivory">
                  <AnimatedCounter value={CERTIFICATIONS.length} />
                </div>
                <p className="font-sans text-[13px] tracking-normal text-muted mt-0.5">
                  Certifications
                </p>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-light text-lavender">
                  <AnimatedCounter value={PROJECTS.length} />
                </div>
                <p className="font-sans text-[13px] tracking-normal text-muted mt-0.5">
                  Projects
                </p>
              </div>
            </motion.div>

            {/* Location & Languages Strip */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={heroRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: baseDelay + 0.6, duration: 0.5, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-sans tracking-normal text-muted"
            >
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold/85 shrink-0" />
                <span>Sialkot, Pakistan</span>
              </div>
              <span className="text-gold/35 hidden sm:inline" aria-hidden="true">/</span>
              <div className="inline-flex items-center gap-2">
                <Languages className="h-3.5 w-3.5 text-lavender/85 shrink-0" />
                <span>{PROFILE.languages.join(' · ')}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Blended Arch Portrait + Safe-Bounded Glass Chips */}
          <motion.div
            style={{ y: parallaxY }}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={heroRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ delay: baseDelay + 0.24, duration: 0.72, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col items-center relative"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[430px] px-4 sm:px-6 flex items-center justify-center py-4">
              {/* Soft Colored Shadow & Glow Under/Behind Arch Frame (Unclipped) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.34)_0%,rgba(249,197,216,0.22)_46%,transparent_72%)] blur-2xl"
              />

              {/* Thin Glowing Gradient Arch Border + Soft Colored Shadow (subtle mouse + idle float) */}
              <motion.div
                style={skipPointerMotion ? undefined : { x: portraitParallaxX, y: portraitParallaxY }}
              >
                <motion.div
                  animate={skipHeavyMotion ? undefined : { y: [-5, 5, -5] }}
                  transition={
                    skipHeavyMotion
                      ? undefined
                      : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="relative w-[260px] h-[340px] sm:w-[305px] sm:h-[398px] rounded-t-[168px] rounded-b-[32px] p-[1.5px] bg-gradient-to-b from-[#F9C5D8]/85 via-[#A78BFA]/75 to-[#7DD3FC]/45 shadow-[0_32px_72px_-12px_rgba(167,139,250,0.45),0_18px_40px_-10px_rgba(249,197,216,0.24)]"
                >
                  {/* Inner Arch Canvas: Keep clean dark surface, natural lighting, and center-top framing */}
                  <div className="relative w-full h-full rounded-t-[166px] rounded-b-[30px] overflow-hidden bg-navy-card">
                    {!avatarFailed ? (
                      <img
                        src={PROFILE.avatarUrl}
                        alt={`${PROFILE.name} portrait`}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        className="relative z-10 w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                        onError={() => setAvatarFailed(true)}
                      />
                    ) : (
                      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-navy-card via-midnight-secondary to-midnight text-champagne">
                        <span className="font-serif italic text-5xl tracking-tight">FA</span>
                        <span className="font-sans text-[13px] tracking-normal text-muted mt-2">
                          Feeza Afzal
                        </span>
                      </div>
                    )}

                    {/* Gentle Bottom Vignette into #07060E Ink Background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#07060E]/85 via-[#07060E]/25 via-22% to-transparent"
                    />

                    {/* Subtle Specular Inner Highlight Along Arch Rim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-30 rounded-t-[166px] rounded-b-[30px] shadow-[inset_0_1px_1px_rgba(247,244,255,0.28)]"
                    />
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Glass Chip 1: Graphic Design (mouse parallax + gentle idle float) */}
              <motion.div
                aria-hidden="true"
                style={skipPointerMotion ? undefined : { x: chipParallaxX1, y: chipParallaxY1 }}
                className="hidden sm:block absolute top-8 left-2 sm:left-3 z-30"
              >
                <motion.div
                  animate={skipHeavyMotion ? undefined : { y: [-3, 3, -3] }}
                  transition={skipHeavyMotion ? undefined : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-card/80 backdrop-blur-xl border border-ivory/20 shadow-[0_12px_30px_-8px_rgba(3,2,10,0.85),inset_0_1px_0_rgba(247,244,255,0.18)]"
                >
                  <Palette className="h-3.5 w-3.5 text-champagne shrink-0" />
                  <span className="font-sans text-[13px] tracking-normal text-ivory font-medium whitespace-nowrap">
                    Graphic design
                  </span>
                </motion.div>
              </motion.div>

              {/* Floating Glass Chip 2: Web Developer (mouse parallax + gentle idle float) */}
              <motion.div
                aria-hidden="true"
                style={skipPointerMotion ? undefined : { x: chipParallaxX2, y: chipParallaxY2 }}
                className="hidden sm:block absolute top-[44%] right-2 sm:right-3 -translate-y-1/2 z-30"
              >
                <motion.div
                  animate={skipHeavyMotion ? undefined : { y: [3, -3, 3] }}
                  transition={skipHeavyMotion ? undefined : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-card/80 backdrop-blur-xl border border-ivory/20 shadow-[0_12px_30px_-8px_rgba(3,2,10,0.85),inset_0_1px_0_rgba(247,244,255,0.18)]"
                >
                  <Code className="h-3.5 w-3.5 text-lavender shrink-0" />
                  <span className="font-sans text-[13px] tracking-normal text-ivory font-medium whitespace-nowrap">
                    Web developer
                  </span>
                </motion.div>
              </motion.div>

              {/* Floating Glass Chip 3: Content Writer (mouse parallax + gentle idle float) */}
              <motion.div
                aria-hidden="true"
                style={skipPointerMotion ? undefined : { x: chipParallaxX3, y: chipParallaxY3 }}
                className="hidden sm:block absolute bottom-10 left-3 sm:left-5 z-30"
              >
                <motion.div
                  animate={skipHeavyMotion ? undefined : { y: [-2.5, 3.5, -2.5] }}
                  transition={skipHeavyMotion ? undefined : { duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-card/80 backdrop-blur-xl border border-ivory/20 shadow-[0_12px_30px_-8px_rgba(3,2,10,0.85),inset_0_1px_0_rgba(247,244,255,0.18)]"
                >
                  <PenTool className="h-3.5 w-3.5 text-gold shrink-0" />
                  <span className="font-sans text-[13px] tracking-normal text-ivory font-medium whitespace-nowrap">
                    Content writer
                  </span>
                </motion.div>
              </motion.div>

              {/* Floating "Currently" Glass Card overlapping portrait edge (hidden on small mobile screens) */}
              <motion.div
                style={skipPointerMotion ? undefined : { x: chipParallaxX4, y: chipParallaxY4 }}
                className="hidden md:block absolute bottom-4 right-2 sm:right-3 z-30 max-w-[calc(100%-1rem)]"
              >
                <motion.div
                  animate={skipHeavyMotion ? undefined : { y: [3.5, -3.5, 3.5] }}
                  transition={skipHeavyMotion ? undefined : { duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-2xl bg-navy-card/82 backdrop-blur-xl border border-ivory/20 px-4 py-2.5 shadow-[0_16px_36px_-10px_rgba(3,2,10,0.88),inset_0_1px_0_rgba(247,244,255,0.18)] space-y-0.5"
                >
                  <p className="font-sans text-[11px] font-medium tracking-normal text-lavender">
                    Currently
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      {!shouldReduceMotion && (
                        <motion.span
                          animate={{ scale: [1, 1.85, 1], opacity: [0.65, 0, 0.65] }}
                          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute inset-0 rounded-full bg-champagne"
                        />
                      )}
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                    </span>
                    <span className="font-sans text-[13px] tracking-normal text-ivory font-medium whitespace-nowrap">
                      Available for client work
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Compact Mobile Role Chips (never overflow small screens) */}
            <div className="flex sm:hidden flex-wrap justify-center gap-2 mt-1 max-w-full">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-card/75 backdrop-blur-xl border border-ivory/15 font-sans text-[13px] tracking-normal text-ivory">
                <Palette className="h-3.5 w-3.5 text-champagne" />
                Graphic design
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-card/75 backdrop-blur-xl border border-ivory/15 font-sans text-[13px] tracking-normal text-ivory">
                <Code className="h-3.5 w-3.5 text-lavender" />
                Web developer
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-card/75 backdrop-blur-xl border border-ivory/15 font-sans text-[13px] tracking-normal text-ivory">
                <PenTool className="h-3.5 w-3.5 text-gold" />
                Content writer
              </span>
            </div>
          </motion.div>
        </div>

        {/* Minimal "Scroll" Indicator with Moving Line */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={heroRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: baseDelay + 0.65, duration: 0.5, ease: EDITORIAL_EASE }}
          className="mt-6 lg:mt-8 flex justify-center lg:justify-start"
        >
          <button
            type="button"
            onClick={scrollToServices}
            className="group inline-flex items-center gap-3 text-[13px] font-sans tracking-normal text-muted hover:text-champagne transition-colors cursor-pointer py-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <span className="relative h-8 w-[1.5px] bg-ivory/15 overflow-hidden" aria-hidden="true">
              <span className="animate-scroll-line absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-champagne to-gold" />
            </span>
            <span>Scroll</span>
          </button>
        </motion.div>
      </motion.section>

      <SectionDivider />

      {/* Compact Client-Focused Summary Box: What I Can Help You With */}
      <motion.section
        id="client-guide-section"
        variants={clipReveal}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportConfig}
        className="editorial-surface card-light-sweep rounded-2xl p-6 md:p-8 space-y-6 text-left"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-ivory/10 pb-4">
          <div className="space-y-1">
            <p className="font-sans text-sm tracking-normal text-lavender font-medium">
              Quick client guide
            </p>
            <SplitTextReveal
              as="h2"
              inView
              className="font-serif font-light text-2xl md:text-3xl text-ivory tracking-[-0.02em]"
              segments={[{ text: 'What I Can Help You With' }]}
            />
          </div>
          <span className="skill-tag font-sans text-[13px] tracking-normal text-champagne bg-midnight/70 px-3.5 py-1 rounded-full border border-ivory/15 self-start sm:self-auto">
            At a glance
          </span>
        </div>

        <motion.div
          variants={staggerContainer}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1"
        >
          {/* Web Development */}
          <motion.div
            variants={fadeUp}
            className="p-5 rounded-xl bg-midnight/55 backdrop-blur-md border border-ivory/10 hover:border-champagne/40 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-2 group"
          >
            <div className="flex items-center space-x-2 text-gold">
              <Code className="h-4 w-4 text-gold" />
              <h3 className="text-sm font-sans font-semibold tracking-normal text-gold group-hover:text-champagne transition-colors duration-300">
                Web Development
              </h3>
            </div>
            <p className="text-xs sm:text-[13px] text-ivory/80 font-light leading-relaxed">
              Websites <span className="text-gold/50 mx-1">•</span> Landing Pages <span className="text-gold/50 mx-1">•</span> Interactive Web Apps
            </p>
          </motion.div>

          {/* Graphic Design */}
          <motion.div
            variants={fadeUp}
            className="p-5 rounded-xl bg-midnight/55 backdrop-blur-md border border-ivory/10 hover:border-champagne/40 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-2 group"
          >
            <div className="flex items-center space-x-2 text-gold">
              <Palette className="h-4 w-4 text-gold" />
              <h3 className="text-sm font-sans font-semibold tracking-normal text-gold group-hover:text-champagne transition-colors duration-300">
                Graphic Design
              </h3>
            </div>
            <p className="text-xs sm:text-[13px] text-ivory/80 font-light leading-relaxed">
              Brand Identity <span className="text-gold/50 mx-1">•</span> Social Media <span className="text-gold/50 mx-1">•</span> Marketing Materials
            </p>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={fadeUp}
            className="p-5 rounded-xl bg-midnight/55 backdrop-blur-md border border-ivory/10 hover:border-champagne/40 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-2 group"
          >
            <div className="flex items-center space-x-2 text-gold">
              <PenTool className="h-4 w-4 text-gold" />
              <h3 className="text-sm font-sans font-semibold tracking-normal text-gold group-hover:text-champagne transition-colors duration-300">
                Content
              </h3>
            </div>
            <p className="text-xs sm:text-[13px] text-ivory/80 font-light leading-relaxed">
              Blog Articles <span className="text-gold/50 mx-1">•</span> SEO Content <span className="text-gold/50 mx-1">•</span> Digital Storytelling
            </p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Editorial Columns: Functional Domains */}
      <motion.section
        variants={clipReveal}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportConfig}
        className="space-y-12"
      >
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="font-sans text-sm tracking-normal font-medium text-lavender">
            Services &amp; passion
          </p>
          <SplitTextReveal
            as="h2"
            inView
            className="font-serif font-light text-[clamp(2.1rem,4.5vw,3.5rem)] tracking-[-0.025em] leading-[1.1] text-ivory"
            segments={[
              { text: 'Functional ' },
              { text: 'Domains', className: 'italic font-normal gold-gradient-text' },
            ]}
          />
          <div className="hairline-gradient-center w-20 mx-auto" aria-hidden="true" />
        </div>

        <div className="editorial-surface rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-ivory/10 grid grid-cols-1 md:grid-cols-3">
          {highlights.map((item, index) => (
            <button
              type="button"
              key={index}
              className="p-6 sm:p-8 lg:p-10 w-full flex flex-col justify-between hover:bg-midnight/40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] text-left min-h-[280px] sm:min-h-[300px] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
              onClick={onViewWork}
            >
              <div className="space-y-6 w-full">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="text-[13px] font-sans text-gold/75 font-semibold">
                    {item.num}
                  </span>
                  <span className="skill-tag text-[13px] font-sans tracking-normal text-champagne font-medium bg-midnight/60 rounded-full border border-ivory/15 px-3 py-0.5">
                    {item.tag}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-[13px] font-sans tracking-normal text-muted font-medium">
                    {item.category}
                  </p>
                  <h3 className="font-serif italic text-2xl text-ivory group-hover:text-champagne transition-colors duration-300">
                    {item.title}
                  </h3>
                </div>
                <p className="text-ivory/80 text-xs sm:text-sm leading-relaxed font-light max-w-[60ch]">
                  {item.desc}
                </p>
              </div>
              <div className="pt-8">
                <span className="link-underline-sweep text-[13px] font-sans font-semibold tracking-normal text-gold group-hover:text-champagne transition-colors duration-300 gap-1.5">
                  <span>Explore work</span>
                  <span className="transform group-hover:translate-x-1.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" aria-hidden="true">
                    &rarr;
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      <SectionDivider />

      {/* Full Width Elegant Quote Section */}
      <motion.section
        variants={clipReveal}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportConfig}
        className="editorial-surface card-light-sweep rounded-2xl py-14 sm:py-16 text-center relative overflow-hidden"
      >
        <div className="max-w-[62ch] mx-auto space-y-6 px-6">
          <span className="font-sans text-sm font-medium tracking-normal text-lavender">
            My creed
          </span>
          <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl leading-[1.32] tracking-[-0.015em] text-ivory font-light">
            &ldquo;Code establishes the underlying architecture, design creates the human connection, and content tells the story. Pristine digital experiences require all three.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center space-x-3">
            <div className="w-8 h-[1px] bg-gold/40" />
            <cite className="font-serif italic text-sm text-champagne not-italic">Feeza Afzal</cite>
          </div>
        </div>
      </motion.section>

      {/* Infinite Serif Skills Marquee */}
      <div
        aria-label="Core disciplines and skills"
        className="border-y border-ivory/10 bg-midnight-secondary/50 backdrop-blur-md py-5 overflow-hidden marquee-track [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        {shouldReduceMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4">
            {SKILLS_MARQUEE.map((skill) => (
              <span
                key={skill}
                className="font-serif italic text-lg sm:text-xl text-ivory/85 whitespace-nowrap"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <div className="flex w-max animate-marquee">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1 || undefined}
                className="flex shrink-0 items-center gap-8 sm:gap-10 pr-8 sm:pr-10"
              >
                {SKILLS_MARQUEE.map((skill) => (
                  <span key={`${dupIndex}-${skill}`} className="inline-flex items-center gap-8 sm:gap-10">
                    <span className="font-serif italic text-xl sm:text-2xl text-ivory/85 hover:text-champagne transition-colors whitespace-nowrap">
                      {skill}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-gradient-to-br from-gold via-champagne to-lavender opacity-75 shrink-0"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
