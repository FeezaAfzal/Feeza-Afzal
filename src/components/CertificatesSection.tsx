import { useState, useMemo, ReactNode } from 'react';
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'motion/react';
import {
  Award,
  Cpu,
  Palette,
  GraduationCap,
  Trophy,
  Search,
  Sparkles,
  Bot,
  Layout,
  Building2,
  CheckCircle2,
  Eye,
  ArrowUpRight,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data';
import { CertificationCategory, Certification } from '../types';
import CertificateModal from './CertificateModal';
import { EDITORIAL_EASE } from '../lib/motion';
import SplitTextReveal from './ui/SplitTextReveal';

export default function CertificatesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<CertificationCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories: { id: CertificationCategory; label: string; icon: ReactNode }[] = [
    { id: 'all', label: 'All Credentials', icon: <Award className="h-3.5 w-3.5" /> },
    { id: 'ai_tech', label: 'AI & Tech', icon: <Cpu className="h-3.5 w-3.5" /> },
    { id: 'design', label: 'Design', icon: <Palette className="h-3.5 w-3.5" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="h-3.5 w-3.5" /> },
    { id: 'competitions', label: 'Competitions', icon: <Trophy className="h-3.5 w-3.5" /> },
  ];

  // Get count for each category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: CERTIFICATIONS.length,
      ai_tech: 0,
      design: 0,
      education: 0,
      competitions: 0,
    };

    CERTIFICATIONS.forEach((cert) => {
      if (counts[cert.category] !== undefined) {
        counts[cert.category]++;
      }
    });

    return counts;
  }, []);

  // Filter certifications
  const filteredCertifications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATIONS.filter((cert) => {
      const matchesCategory = selectedCategory === 'all' || cert.category === selectedCategory;
      const matchesSearch =
        q === '' ||
        cert.name.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.description && cert.description.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getBadgeIcon = (cert: Certification) => {
    switch (cert.badgeIcon) {
      case 'cpu':
        return <Cpu className="h-4 w-4" />;
      case 'trophy':
        return <Trophy className="h-4 w-4" />;
      case 'palette':
        return <Palette className="h-4 w-4" />;
      case 'layout':
        return <Layout className="h-4 w-4" />;
      case 'sparkles':
        return <Sparkles className="h-4 w-4" />;
      case 'bot':
        return <Bot className="h-4 w-4" />;
      case 'graduationCap':
        return <GraduationCap className="h-4 w-4" />;
      default:
        return <Award className="h-4 w-4" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'ai_tech':
        return 'AI & Tech';
      case 'design':
        return 'Design';
      case 'education':
        return 'Education';
      case 'competitions':
        return 'Competition';
      default:
        return 'Certification';
    }
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <LayoutGroup id="certificates-gallery-layout">
      <div className="space-y-12 md:space-y-14 pb-16 text-left">
      {/* Editorial Exhibition Header */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-ivory/10 pb-10"
      >
        <div className="space-y-4 max-w-3xl">
          <p className="font-sans text-sm tracking-normal text-lavender font-medium">
            Verified qualifications &amp; recognition
          </p>
          <SplitTextReveal
            as="h1"
            className="font-serif font-light text-[clamp(2.35rem,5.5vw,5rem)] tracking-[-0.03em] text-ivory leading-[1.1]"
            segments={[
              { text: 'Certifications & ' },
              { text: 'Badges', className: 'italic font-normal aurora-flow-text' },
            ]}
          />
          <div className="hairline-gradient w-24" aria-hidden="true" />
          <p className="text-muted text-sm md:text-base font-light leading-relaxed max-w-[60ch]">
            Official credentials and honors earned in Artificial Intelligence, Graphic Design, Pedagogy, and Academic Competitions. Select any framed artifact to inspect it in full detail.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs text-muted shrink-0">
          <span className="text-champagne tabular-nums font-semibold">
            {String(filteredCertifications.length).padStart(2, '0')}
          </span>
          <span className="text-gold/40" aria-hidden="true">/</span>
          <span className="uppercase tracking-[0.18em] text-[10px]">
            {String(CERTIFICATIONS.length).padStart(2, '0')} Total Artifacts
          </span>
        </div>
      </motion.header>

      {/* Filter and Search Bar */}
      <div className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-ivory/10 pb-6">
          {/* Category Filter Bar with Animated Active Indicator */}
          <nav aria-label="Filter credentials by category" className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;

              return (
                <button
                  key={cat.id}
                  type="button"
                  id={`cert-filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`relative isolate inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 min-h-[40px] rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                    isActive
                      ? 'text-midnight font-bold'
                      : 'bg-navy-card/65 backdrop-blur-md text-muted border border-ivory/15 hover:border-champagne/40 hover:text-ivory'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-active-filter"
                      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-gold to-champagne z-0 shadow-[0_6px_20px_-6px_rgba(167,139,250,0.45)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {cat.icon}
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-midnight/75' : 'text-gold/80'
                      }`}
                    >
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold/65 pointer-events-none"
            />
            <input
              type="text"
              id="cert-search-input"
              aria-label="Search certificates or issuer"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certificates or issuer..."
              className="w-full rounded-full bg-navy-card/65 backdrop-blur-md border border-ivory/15 text-ivory text-xs pl-10 pr-14 py-2.5 min-h-[40px] focus:outline-none focus:border-gold placeholder:text-muted/65 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-wider text-gold hover:text-champagne cursor-pointer py-1"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted font-mono">
          <span>
            Showing <strong className="text-champagne tabular-nums">{filteredCertifications.length}</strong> credential
            {filteredCertifications.length === 1 ? '' : 's'}
          </span>
          {(selectedCategory !== 'all' || searchQuery !== '') && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="link-underline-sweep text-gold hover:text-champagne text-[11px] font-sans uppercase tracking-[0.16em] cursor-pointer transition-colors duration-300"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Achievement Gallery Grid */}
      {filteredCertifications.length === 0 ? (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="editorial-surface rounded-2xl p-12 text-center space-y-4"
        >
          <Award className="h-10 w-10 text-gold/45 mx-auto" />
          <h2 className="font-serif text-xl text-champagne">No certificates found</h2>
          <p className="text-xs sm:text-sm text-muted max-w-md mx-auto font-light">
            No matching credentials for your current search filter. Try clearing the search term or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="btn-champagne rounded-full font-bold text-[11px] uppercase tracking-[0.18em] px-6 py-3 mt-2 cursor-pointer"
          >
            Show All Certificates
          </button>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, transition: { duration: 0.3, ease: EDITORIAL_EASE } }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {filteredCertifications.map((cert, index) => {
              const imgFailed = failedImages[cert.id];
              return (
                <motion.div
                  key={cert.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.56,
                    delay: (index % 3) * 0.07,
                    ease: EDITORIAL_EASE,
                  }}
                  className="h-full"
                >
                  <button
                    type="button"
                    data-cursor="open"
                    onClick={() => setSelectedCert(cert)}
                    title={`Inspect ${cert.name}`}
                    className="group relative w-full h-full editorial-surface card-light-sweep rounded-2xl flex flex-col justify-between text-left cursor-pointer overflow-hidden hover:-translate-y-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {/* Thin Violet-to-Rose Gradient Border on Hover */}
                    <div
                      aria-hidden="true"
                      className="card-border-glow pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30"
                    />

                    {/* Top Exhibition Image Frame (shared layout expand) */}
                    <div className="w-full">
                      <motion.div
                        layoutId={shouldReduceMotion ? undefined : `cert-preview-${cert.id}`}
                        transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                        className="relative aspect-[16/10] w-full bg-midnight border-b border-ivory/10 overflow-hidden p-3 flex items-center justify-center"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2 rounded-xl border border-ivory/10 z-10 group-hover:border-champagne/40 transition-colors duration-300"
                        />

                        {cert.imageUrl && !imgFailed ? (
                          <img
                            src={cert.imageUrl}
                            alt={`${cert.name} preview`}
                            referrerPolicy="no-referrer"
                            loading={index < 3 ? 'eager' : 'lazy'}
                            decoding="async"
                            onError={() => markImageFailed(cert.id)}
                            className="w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-navy-card to-midnight-secondary text-gold/60 gap-2">
                            {getBadgeIcon(cert)}
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                              {cert.issuer}
                            </span>
                          </div>
                        )}

                        {/* Subtle hover dark veil + inspect prompt */}
                        <div className="absolute inset-0 z-20 bg-midnight/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 rounded-full bg-midnight/90 border border-champagne/45 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-champagne shadow-lg">
                            <Eye className="h-3.5 w-3.5 text-gold" />
                            <span>Inspect Artifact</span>
                          </span>
                        </div>
                      </motion.div>

                      {/* Card Body */}
                      <div className="p-6 space-y-3.5">
                        {/* Unboxed Metadata Line: Icon + Category · Year */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                            <span className="text-gold">{getBadgeIcon(cert)}</span>
                            <span className="text-gold font-semibold">
                              {getCategoryLabel(cert.category)}
                            </span>
                            {cert.year && (
                              <>
                                <span className="text-lavender/50" aria-hidden="true">·</span>
                                <span className="text-champagne tabular-nums">{cert.year}</span>
                              </>
                            )}
                          </div>
                          <span className="font-mono text-[10px] tabular-nums text-muted/75">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Title & Issuer */}
                        <div className="space-y-1.5">
                          <h2 className="font-serif font-normal text-lg text-ivory leading-snug group-hover:text-champagne transition-colors duration-300">
                            {cert.name}
                          </h2>
                          <div className="flex items-center gap-1.5 text-muted text-[11px] font-medium uppercase tracking-[0.12em]">
                            <Building2 className="h-3.5 w-3.5 text-gold/65 shrink-0" />
                            <span className="truncate">{cert.issuer}</span>
                          </div>
                        </div>

                        {/* Description */}
                        {cert.description && (
                          <p className="text-muted text-xs leading-relaxed font-light line-clamp-2 pt-2 border-t border-gold/12">
                            {cert.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="w-full px-6 pb-5 pt-3 border-t border-gold/12 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-champagne group-hover:text-gold transition-colors duration-300">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                        <span>Inspect Certificate</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-champagne opacity-45 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Interactive Lightbox / Modal Popup */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
        enableSharedLayout
      />
      </div>
    </LayoutGroup>
  );
}
