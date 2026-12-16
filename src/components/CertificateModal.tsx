import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  X,
  ExternalLink,
  Building2,
  Award,
  Calendar,
  CheckCircle2,
  Cpu,
  Palette,
  GraduationCap,
  Trophy,
  Sparkles,
  Bot,
  Layout,
} from 'lucide-react';
import { Certification } from '../types';
import { EDITORIAL_EASE, modalBackdropVariants, modalPanelVariants } from '../lib/motion';

interface CertificateModalProps {
  cert: Certification | null;
  onClose: () => void;
  enableSharedLayout?: boolean;
}

export default function CertificateModal({
  cert,
  onClose,
  enableSharedLayout = true,
}: CertificateModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  // Reset image fallback state when opening a different certificate
  useEffect(() => {
    setImageFailed(false);
  }, [cert?.id]);

  // ESC key handler and body overflow management
  useEffect(() => {
    if (!cert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [cert, onClose]);

  const getBadgeIcon = (item: Certification) => {
    switch (item.badgeIcon) {
      case 'cpu':
        return <Cpu className="h-5 w-5" />;
      case 'trophy':
        return <Trophy className="h-5 w-5" />;
      case 'palette':
        return <Palette className="h-5 w-5" />;
      case 'layout':
        return <Layout className="h-5 w-5" />;
      case 'sparkles':
        return <Sparkles className="h-5 w-5" />;
      case 'bot':
        return <Bot className="h-5 w-5" />;
      case 'graduationCap':
        return <GraduationCap className="h-5 w-5" />;
      default:
        return <Award className="h-5 w-5" />;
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

  return (
    <AnimatePresence>
      {cert && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 md:p-8">
          {/* Darkened Overlay Backdrop */}
          <motion.div
            variants={modalBackdropVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-midnight/90 backdrop-blur-xl"
            aria-hidden="true"
          />

          {/* Modal Content Window */}
          <motion.div
            variants={modalPanelVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            exit="exit"
            data-lenis-prevent
            className="relative z-10 w-full max-w-4xl max-h-[90vh] rounded-2xl bg-navy-card/95 backdrop-blur-2xl border border-ivory/15 text-ivory flex flex-col shadow-[0_25px_80px_-15px_rgba(0,0,0,0.92)] overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between p-5 md:p-6 border-b border-ivory/10 bg-midnight-secondary/85 shrink-0">
              <div className="space-y-2 pr-4 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.18em]">
                  <div className="p-1.5 rounded-lg bg-midnight text-gold border border-ivory/15 shrink-0">
                    {getBadgeIcon(cert)}
                  </div>
                  <span className="text-champagne font-semibold">
                    {getCategoryLabel(cert.category)}
                  </span>
                  {cert.year && (
                    <>
                      <span className="text-lavender/50" aria-hidden="true">·</span>
                      <span className="text-muted inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="h-3 w-3 text-gold/75" />
                        <span>{cert.year}</span>
                      </span>
                    </>
                  )}
                </div>
                <h2
                  id="cert-modal-title"
                  className="font-serif font-normal text-xl sm:text-2xl text-ivory leading-snug"
                >
                  {cert.name}
                </h2>
                <div className="flex items-center gap-2 text-xs text-muted uppercase tracking-[0.14em] font-medium">
                  <Building2 className="h-3.5 w-3.5 text-gold/75 shrink-0" />
                  <span>Issued by {cert.issuer}</span>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2.5 min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-champagne hover:text-midnight hover:bg-gold border border-ivory/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body with Vertical Scrollbar */}
            <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6 text-left">
              {/* Sophisticated Exhibition Matting Frame (shared layout transition) */}
              {cert.imageUrl && !imageFailed ? (
                <motion.div
                  layoutId={
                    enableSharedLayout && !shouldReduceMotion
                      ? `cert-preview-${cert.id}`
                      : undefined
                  }
                  transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                  className="bg-midnight border border-gold/25 p-3 sm:p-5 shadow-inner text-center"
                >
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.name} Certificate`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="max-w-full h-auto mx-auto object-contain max-h-[60vh] border border-gold/15 shadow-2xl"
                    loading="eager"
                    decoding="async"
                  />
                </motion.div>
              ) : (
                <div className="bg-midnight-secondary border border-gold/20 p-12 text-center text-muted space-y-3">
                  <Award className="h-12 w-12 text-gold/45 mx-auto" />
                  <p className="font-serif italic text-lg text-champagne">{cert.name}</p>
                  <p className="text-xs">
                    {cert.imageUrl
                      ? 'Preview could not be loaded inline. Use "Open Direct Image" below to inspect the artifact.'
                      : 'No direct image preview available for this credential.'}
                  </p>
                </div>
              )}

              {/* Certificate Details & Description */}
              {cert.description && (
                <div className="bg-midnight-secondary/75 border border-gold/15 p-4 md:p-5 space-y-2">
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-lavender font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                    <span>Credential Summary</span>
                  </h3>
                  <p className="text-xs md:text-sm text-ivory/85 leading-relaxed font-light">
                    {cert.description}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 md:p-5 border-t border-gold/20 bg-midnight-secondary/95 shrink-0 text-xs">
              <span className="text-muted text-[11px] hidden sm:inline-block font-mono">
                Press{' '}
                <kbd className="px-1.5 py-0.5 bg-midnight border border-gold/30 text-champagne text-[10px]">
                  Esc
                </kbd>{' '}
                or click outside to close
              </span>
              <div className="flex items-center justify-end gap-3 w-full sm:w-auto">
                {cert.imageUrl && (
                  <a
                    href={cert.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-outline rounded-full px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] font-bold group"
                  >
                    <span>Open Direct Image</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-champagne rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
