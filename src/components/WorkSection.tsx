import { useState, useEffect, useRef, ReactNode } from 'react';
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {
  ExternalLink,
  ArrowUpRight,
  Code,
  Palette,
  BookOpen,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  FileCog,
} from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import {
  EDITORIAL_EASE,
  modalBackdropVariants,
  modalPanelVariants,
} from '../lib/motion';
import SplitTextReveal from './ui/SplitTextReveal';
import Magnetic from './ui/Magnetic';

const BRAND_IDENTITY_GALLERY = [
  { caption: 'Business Card', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/SNKyiFKsDU4Z6cGMYvzF/image.png' },
  { caption: 'CV Template', url: 'https://plain-eeur-prod-public.komododecks.com/202608/10/TVibBo3MQHcgDr769LIA/image.png' },
  { caption: 'Invitation Card', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/DVhzKAQj3Ww3cJ31v6wU/image.jpg' },
  { caption: 'eBook Cover Design', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/fXzOYPkAZEpJGq2g3zKv/image.png' },
  { caption: 'Poster Design', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/BnimNnsZHp2qdP6Rtxt7/image.jpg' },
  { caption: 'Thumbnail', url: 'https://cdn.phototourl.com/member/2026-07-13-71508852-6e9f-4972-9a5d-12b31073fe36.jpg' },
  { caption: 'Banner', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/Zocni0v1LEZo7AfJNsgq/image.png' },
  { caption: 'Mockup', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/Rz43mqEuGmIo8V4Lan9a/image.png' },
  { caption: 'Logo Design', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/svVtMjU58Krte6qsY9mw/image.png' },
  { caption: 'Flyer', url: 'https://plain-eeur-prod-public.komododecks.com/202607/13/mVZJRiW40Jh2dnVsfUvj/image.png' },
];

type FilterCategory = 'all' | 'web' | 'design' | 'writing';

function ParallaxCardMedia({
  enabled,
  children,
}: {
  enabled: boolean;
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], enabled ? [-18, 18] : [0, 0]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden">
      <motion.div
        style={{ y }}
        className={enabled ? 'w-full h-[112%] -top-[6%] relative' : 'w-full h-full relative'}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function WorkSection() {
  const shouldReduceMotion = useReducedMotion();
  const [canParallax, setCanParallax] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)').matches
      : false
  );
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const pointerMedia = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)');
    const updateMatch = () => setCanParallax(pointerMedia.matches);
    updateMatch();
    pointerMedia.addEventListener('change', updateMatch);
    return () => pointerMedia.removeEventListener('change', updateMatch);
  }, []);

  // Keyboard & scroll-lock management for Lightbox and Project Detail Modal
  useEffect(() => {
    const isModalOpen = selectedProject !== null || activeGalleryIndex !== null;
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeGalleryIndex !== null) {
        if (e.key === 'Escape') {
          setActiveGalleryIndex(null);
        } else if (e.key === 'ArrowRight') {
          setActiveGalleryIndex((prev) =>
            prev !== null ? (prev + 1) % BRAND_IDENTITY_GALLERY.length : null
          );
        } else if (e.key === 'ArrowLeft') {
          setActiveGalleryIndex((prev) =>
            prev !== null
              ? (prev - 1 + BRAND_IDENTITY_GALLERY.length) % BRAND_IDENTITY_GALLERY.length
              : null
          );
        }
      } else if (selectedProject !== null && e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeGalleryIndex, selectedProject]);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const filterTabs: { id: FilterCategory; label: string; icon: ReactNode; count: number }[] = [
    { id: 'all', label: 'All Projects', icon: null, count: PROJECTS.length },
    {
      id: 'web',
      label: 'Web Dev',
      icon: <Code className="h-3.5 w-3.5" />,
      count: PROJECTS.filter((p) => p.category === 'web').length,
    },
    {
      id: 'design',
      label: 'Graphic Design',
      icon: <Palette className="h-3.5 w-3.5" />,
      count: PROJECTS.filter((p) => p.category === 'design').length,
    },
    {
      id: 'writing',
      label: 'Writing & Blogs',
      icon: <BookOpen className="h-3.5 w-3.5" />,
      count: PROJECTS.filter((p) => p.category === 'writing').length,
    },
  ];

  const filteredProjects = PROJECTS.filter(
    (p) => filter === 'all' || p.category === filter
  );

  const getCategoryLabel = (category: Project['category']) => {
    switch (category) {
      case 'web':
        return 'Web Development';
      case 'design':
        return 'Graphic Design';
      case 'writing':
        return 'Writing & Strategy';
      default:
        return 'Project';
    }
  };

  const getGridSpanClass = (project: Project, index: number, total: number) => {
    if (project.id === 'fluxora' || total <= 2) {
      return 'md:col-span-12';
    }
    if (filter === 'web' && total === 4 && index >= 1) {
      return index === total - 1
        ? 'md:col-span-12 lg:col-span-4'
        : 'md:col-span-6 lg:col-span-4';
    }
    return 'md:col-span-6 lg:col-span-6';
  };

  return (
    <LayoutGroup id="work-projects-layout">
      <div className="space-y-12 md:space-y-16 pb-16">
      {/* Editorial Exhibition Header */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-left border-b border-ivory/10 pb-10"
      >
        <div className="space-y-4 max-w-2xl">
          <p className="font-sans text-sm tracking-normal text-lavender font-medium">
            Curated exhibition
          </p>
          <SplitTextReveal
            as="h1"
            className="font-serif font-light text-[clamp(2.5rem,5.8vw,5.25rem)] tracking-[-0.03em] text-ivory leading-[1.1]"
            segments={[
              { text: 'Selected ' },
              { text: 'Works', className: 'italic font-normal aurora-flow-text' },
            ]}
          />
          <div className="hairline-gradient w-24" aria-hidden="true" />
          <p className="text-muted text-sm md:text-base leading-relaxed font-light max-w-[60ch]">
            A careful compilation of production web platforms, illustrative merchandise collections, brand systems, and SEO-optimized technology articles.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs text-muted shrink-0">
          <span className="text-champagne tabular-nums font-semibold">
            {String(filteredProjects.length).padStart(2, '0')}
          </span>
          <span className="text-gold/40" aria-hidden="true">/</span>
          <span className="uppercase tracking-[0.18em] text-[10px]">
            {filter === 'all' ? 'Exhibited Works' : getCategoryLabel(filter)}
          </span>
        </div>
      </motion.header>

      {/* Animated Category Filter Bar */}
      <nav aria-label="Filter projects by category" className="flex flex-wrap items-center gap-2 sm:gap-3">
        {filterTabs.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              id={`filter-tab-${tab.id}`}
              onClick={() => setFilter(tab.id)}
              aria-pressed={isActive}
              className={`relative isolate inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors duration-300 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                isActive
                  ? 'text-midnight font-bold'
                  : 'text-muted hover:text-ivory bg-navy-card/65 backdrop-blur-md border border-ivory/15 hover:border-champagne/40'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="work-active-filter"
                  transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-gold to-champagne z-0 shadow-[0_6px_22px_-6px_rgba(167,139,250,0.5)]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    isActive ? 'text-midnight/75' : 'text-gold/80'
                  }`}
                >
                  ({tab.count})
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* Image-Led Showcase Grid with Layout Animation & Scroll Stagger */}
      <motion.div
        layout={!shouldReduceMotion}
        className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const isFeatured = project.id === 'fluxora';
            const isWideSingle = filteredProjects.length <= 2;
            const useHeroAspect = isFeatured || isWideSingle;
            const spanClass = getGridSpanClass(project, index, filteredProjects.length);
            const imgFailed = failedImages[`project-${project.id}`];
            const enableImageParallax = canParallax && !shouldReduceMotion;

            const cardContent = (
              <div
                data-cursor="view"
                className={`relative editorial-surface rounded-2xl overflow-hidden flex flex-col justify-end group transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_56px_-14px_rgba(3,2,10,0.92),0_0_28px_-6px_rgba(167,139,250,0.24),0_0_18px_-6px_rgba(249,197,216,0.18)] ${
                    useHeroAspect
                      ? 'min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]'
                      : 'min-h-[360px] sm:min-h-[410px]'
                  }`}
                >
                  {/* Thin Violet-to-Rose Gradient Border on Hover (zero interior fill) */}
                  <div
                    aria-hidden="true"
                    className="card-border-glow pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30"
                  />

                  {/* Full-Bleed Background Imagery with Scroll Parallax, Shared Layout & Slow 700ms Zoom */}
                  <motion.div
                    layoutId={shouldReduceMotion ? undefined : `project-preview-${project.id}`}
                    transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 z-[1] overflow-hidden bg-midnight-secondary"
                  >
                    <ParallaxCardMedia enabled={enableImageParallax}>
                      {!imgFailed ? (
                        <img
                          src={project.thumbnailUrl}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          loading={index === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          onError={() => markImageFailed(`project-${project.id}`)}
                          className="w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:brightness-[1.05]"
                        />
                      ) : project.id === 'fluxora' ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#4C1D95] via-[#8B5CF6]/80 to-[#F9C5D8]/85 p-6 pb-28 sm:pb-32 text-center gap-3">
                          <FileCog className="h-7 w-7 text-ivory/90" aria-hidden="true" />
                          <span className="font-serif font-light text-4xl sm:text-6xl tracking-[-0.02em] text-ivory">
                            FLUXORA
                          </span>
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-navy-card via-midnight-secondary to-midnight p-6 text-center">
                          <Palette className="h-8 w-8 text-gold/50 mb-3" />
                          <span className="font-serif italic text-xl text-champagne">
                            {project.title}
                          </span>
                        </div>
                      )}
                    </ParallaxCardMedia>

                    {/* Persistent Dark Bottom Gradient Behind Text (Transparent at Top -> ~85-90% Ink at Bottom) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07060E]/90 via-[#07060E]/55 via-45% to-transparent"
                    />
                  </motion.div>

                {/* Clickable Backdrop Trigger to Open Project Modal */}
                <div
                  onClick={() => setSelectedProject(project)}
                  aria-hidden="true"
                  className="absolute inset-0 z-10 cursor-pointer"
                />

                {/* Top Meta Row: Badge + Rotating Arrow Action */}
                <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between gap-3 pointer-events-none">
                  {isFeatured ? (
                    <span className="inline-flex items-center gap-1.5 bg-midnight/75 backdrop-blur-xl border border-champagne/45 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-champagne font-semibold shadow-lg">
                      <Sparkles className="h-3 w-3 text-gold" />
                      <span>Featured Work</span>
                    </span>
                  ) : (
                    <span className="bg-midnight/70 backdrop-blur-xl border border-ivory/15 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/90">
                      {getCategoryLabel(project.category)}
                    </span>
                  )}

                  <div className="flex items-center gap-2 pointer-events-auto">
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live link`}
                        className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-midnight/75 backdrop-blur-xl border border-ivory/20 text-ivory hover:bg-champagne hover:text-midnight hover:border-champagne transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      id={`btn-view-details-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-navy-card/85 backdrop-blur-xl border border-ivory/25 text-champagne group-hover:bg-gold group-hover:text-midnight group-hover:border-gold transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </button>
                  </div>
                </div>

                {/* Foreground Image-Led Editorial Typography & Small Glass Tag Pills */}
                <div
                  data-cursor="suppress"
                  onClick={() => setSelectedProject(project)}
                  className="relative z-20 p-6 sm:p-8 lg:p-10 space-y-4 pointer-events-auto cursor-pointer text-left"
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex flex-wrap gap-2"
                  >
                    {project.tags.slice(0, isFeatured ? 5 : 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="skill-tag px-3 py-1 rounded-full bg-midnight/70 backdrop-blur-md border border-ivory/20 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2 max-w-2xl">
                    <h2
                      className={`font-serif font-light text-ivory tracking-[-0.02em] leading-[1.06] ${
                        useHeroAspect
                          ? 'text-3xl sm:text-4xl lg:text-5xl'
                          : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      <span className="relative inline-block">
                        <span>{project.title}</span>
                        <span
                          aria-hidden="true"
                          className="absolute left-0 -bottom-1 h-[1.5px] w-full bg-gradient-to-r from-gold via-champagne to-lavender scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left"
                        />
                      </span>
                    </h2>
                    {project.tagline && (
                      <p className="font-serif italic text-sm sm:text-base text-champagne">
                        {project.tagline}
                      </p>
                    )}
                    <p className="text-ivory/90 text-xs sm:text-sm leading-relaxed font-light line-clamp-2 max-w-[60ch]">
                      {project.description}
                    </p>
                  </div>

                  {/* Direct Interactive Action Row */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="pt-3 flex flex-wrap items-center gap-5"
                  >
                    {project.id === 'ebook-design' ? (
                      <a
                        id={`link-details-${project.id}`}
                        href="https://tinyurl.com/yk56kvuw"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline-sweep text-champagne hover:text-ivory font-mono text-[11px] tracking-[0.18em] uppercase gap-2 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold cursor-pointer group/link transition-colors duration-300"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-80 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        id={`link-details-${project.id}`}
                        onClick={() => setSelectedProject(project)}
                        className="link-underline-sweep text-champagne hover:text-ivory font-mono text-[11px] tracking-[0.18em] uppercase gap-2 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold cursor-pointer group/link transition-colors duration-300"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-80 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                      </button>
                    )}

                    {project.id === 'ebook-design' ? (
                      <a
                        href="https://tinyurl.com/yk56kvuw"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline-sweep text-ivory/80 hover:text-champagne font-mono text-[10px] tracking-[0.16em] uppercase gap-1.5 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold transition-colors duration-300"
                      >
                        <span>Design Folio</span>
                        <ExternalLink className="h-3 w-3 text-gold/80" />
                      </a>
                    ) : project.projectUrl ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline-sweep text-ivory/80 hover:text-champagne font-mono text-[10px] tracking-[0.16em] uppercase gap-1.5 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold transition-colors duration-300"
                      >
                        <span>Live App</span>
                        <ExternalLink className="h-3 w-3 text-gold/80" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="link-underline-sweep text-lavender hover:text-champagne font-mono text-[10px] tracking-[0.16em] uppercase cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold transition-colors duration-300"
                      >
                        Design Folio
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );

            return (
              <motion.article
                key={project.id}
                id={`project-card-${project.id}`}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.58,
                  delay: (index % 2) * 0.075,
                  ease: EDITORIAL_EASE,
                }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, transition: { duration: 0.3, ease: EDITORIAL_EASE } }}
                className={spanClass}
              >
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[5px]">
                  {isFeatured ? (
                    <div className="conic-border-shell rounded-[18px]">
                      {cardContent}
                    </div>
                  ) : (
                    cardContent
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[80] overflow-y-auto flex items-center justify-center p-4 sm:p-6">
            <motion.div
              variants={modalBackdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-midnight/85 backdrop-blur-md"
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              data-lenis-prevent
              variants={modalPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`relative z-10 bg-navy-card/95 backdrop-blur-2xl rounded-2xl w-full overflow-hidden shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] border border-ivory/15 text-left my-auto max-h-[90vh] flex flex-col ${
                selectedProject.id === 'brand-identity' ? 'max-w-3xl' : 'max-w-2xl'
              }`}
            >
              {/* Close Button */}
              <button
                type="button"
                id="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 rounded-full bg-midnight/90 hover:bg-gold text-champagne hover:text-midnight p-2.5 border border-ivory/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto flex-1">
                {/* Modal Hero Thumbnail (shared layout expand transition) */}
                <motion.div
                  layoutId={shouldReduceMotion ? undefined : `project-preview-${selectedProject.id}`}
                  transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                  className="relative aspect-video bg-midnight-secondary border-b border-ivory/10 overflow-hidden"
                >
                  {!failedImages[`modal-${selectedProject.id}`] ? (
                    <img
                      src={selectedProject.thumbnailUrl}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(`modal-${selectedProject.id}`)}
                      className="w-full h-full object-cover"
                    />
                  ) : selectedProject.id === 'fluxora' ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#4C1D95] via-[#8B5CF6]/80 to-[#F9C5D8]/85 p-6 text-center gap-2.5">
                      <FileCog className="h-6 w-6 text-ivory/90" aria-hidden="true" />
                      <span className="font-serif font-light text-3xl sm:text-5xl tracking-[-0.02em] text-ivory">
                        FLUXORA
                      </span>
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-champagne font-serif italic text-xl">
                      {selectedProject.title}
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-gold text-midnight font-mono text-[10px] uppercase tracking-[0.2em] font-bold px-3.5 py-1">
                    {getCategoryLabel(selectedProject.category)}
                  </span>
                </motion.div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-2">
                    <h2
                      id="project-modal-title"
                      className="font-serif font-light text-2xl sm:text-3xl text-ivory leading-snug tracking-[-0.02em]"
                    >
                      {selectedProject.title}
                    </h2>
                    {selectedProject.tagline && (
                      <p className="font-serif italic text-sm sm:text-base text-champagne">
                        {selectedProject.tagline}
                      </p>
                    )}
                    {selectedProject.projectUrl && (
                      <a
                        href={selectedProject.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline-sweep text-xs font-mono text-gold hover:text-champagne gap-1.5 transition-colors duration-300"
                      >
                        <span className="truncate max-w-[280px] sm:max-w-none">
                          {selectedProject.projectUrl}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lavender border-b border-ivory/10 pb-2">
                      Scope &amp; Philosophy
                    </h3>
                    <p className="text-ivory/90 text-xs sm:text-sm leading-relaxed font-light max-w-[65ch]">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Competencies */}
                  <div className="space-y-3">
                    <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lavender border-b border-ivory/10 pb-2">
                      Competencies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="skill-tag rounded-full bg-midnight-secondary/90 text-champagne text-[10px] font-mono uppercase tracking-[0.14em] px-3 py-1.5 border border-ivory/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Gallery for Brand Identity & Social Media Kit */}
                  {selectedProject.id === 'brand-identity' && (
                    <div className="space-y-4 pt-2">
                      <div className="flex items-center justify-between border-b border-ivory/10 pb-2">
                        <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lavender">
                          Project Gallery
                        </h3>
                        <span className="font-mono text-[10px] text-muted">
                          {BRAND_IDENTITY_GALLERY.length} Artifacts
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {BRAND_IDENTITY_GALLERY.map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveGalleryIndex(idx)}
                            className="group text-left space-y-1.5 cursor-zoom-in focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                          >
                            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-ivory/15 bg-midnight-secondary transition-all duration-300 group-hover:border-gold/60 group-hover:shadow-[0_0_16px_rgba(167,139,250,0.22)] relative">
                              {!failedImages[`gallery-${idx}`] ? (
                                <img
                                  src={item.url}
                                  alt={item.caption}
                                  referrerPolicy="no-referrer"
                                  loading="lazy"
                                  onError={() => markImageFailed(`gallery-${idx}`)}
                                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-[10px] font-mono text-muted p-2 text-center">
                                  {item.caption}
                                </div>
                              )}
                            </div>
                            <p className="text-[11px] font-medium text-muted group-hover:text-champagne transition-colors truncate">
                              {item.caption}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons Inside Modal */}
                  <div className="pt-4 flex flex-col sm:flex-row gap-3 border-t border-ivory/10">
                    {selectedProject.projectUrl && (
                      <Magnetic className="flex-1" strength={0.14} maxOffset={4}>
                        <a
                          href={selectedProject.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full btn-champagne rounded-full text-[11px] uppercase tracking-[0.18em] font-bold py-3.5 group"
                        >
                          <span>Launch Live App</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </Magnetic>
                    )}
                    <button
                      type="button"
                      id="modal-footer-close-btn"
                      onClick={() => setSelectedProject(null)}
                      className="flex-1 btn-editorial-outline rounded-full py-3.5 text-[11px] uppercase tracking-[0.18em] font-bold cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {activeGalleryIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery item ${BRAND_IDENTITY_GALLERY[activeGalleryIndex].caption}`}
            data-lenis-prevent
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[100] bg-midnight/95 backdrop-blur-xl flex items-center justify-center p-4 select-none cursor-zoom-out"
            onClick={() => setActiveGalleryIndex(null)}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveGalleryIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-5 right-5 rounded-full text-ivory/80 hover:text-champagne p-2.5 border border-ivory/20 bg-navy-card/80 transition-colors cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              title="Close Lightbox (Esc)"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveGalleryIndex((prev) =>
                  prev !== null
                    ? (prev - 1 + BRAND_IDENTITY_GALLERY.length) % BRAND_IDENTITY_GALLERY.length
                    : null
                );
              }}
              aria-label="Previous gallery item"
              className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 rounded-full text-ivory/80 hover:text-champagne p-3 transition-colors cursor-pointer bg-navy-card/80 hover:bg-navy-card border border-ivory/20 hover:border-gold/60 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              title="Previous (Left Arrow)"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Lightbox Content Frame */}
            <motion.div
              key={activeGalleryIndex}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              className="max-w-[85vw] max-h-[82vh] flex flex-col items-center relative cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative rounded-2xl border border-ivory/20 bg-navy-card p-2 shadow-[0_20px_60px_rgba(0,0,0,0.85)] max-h-[72vh] flex items-center justify-center overflow-hidden">
                {!failedImages[`lightbox-${activeGalleryIndex}`] ? (
                  <img
                    src={BRAND_IDENTITY_GALLERY[activeGalleryIndex].url}
                    alt={BRAND_IDENTITY_GALLERY[activeGalleryIndex].caption}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(`lightbox-${activeGalleryIndex}`)}
                    className="max-w-[78vw] max-h-[68vh] rounded-xl object-contain"
                  />
                ) : (
                  <div className="w-72 h-52 flex items-center justify-center text-champagne font-serif italic text-lg">
                    {BRAND_IDENTITY_GALLERY[activeGalleryIndex].caption}
                  </div>
                )}
              </div>

              {/* Caption + Index Counter */}
              <div className="mt-4 flex items-center gap-3 rounded-full bg-navy-card/90 border border-ivory/15 px-5 py-2 shadow-md">
                <span className="font-mono text-[10px] tabular-nums text-lavender">
                  {String(activeGalleryIndex + 1).padStart(2, '0')} /{' '}
                  {String(BRAND_IDENTITY_GALLERY.length).padStart(2, '0')}
                </span>
                <span className="text-gold/40" aria-hidden="true">·</span>
                <p className="text-xs font-semibold text-champagne tracking-[0.16em] uppercase">
                  {BRAND_IDENTITY_GALLERY[activeGalleryIndex].caption}
                </p>
              </div>
            </motion.div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveGalleryIndex((prev) =>
                  prev !== null ? (prev + 1) % BRAND_IDENTITY_GALLERY.length : null
                );
              }}
              aria-label="Next gallery item"
              className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 rounded-full text-ivory/80 hover:text-champagne p-3 transition-colors cursor-pointer bg-navy-card/80 hover:bg-navy-card border border-ivory/20 hover:border-gold/60 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              title="Next (Right Arrow)"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
