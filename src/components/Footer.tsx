import { motion, useReducedMotion } from 'motion/react';
import { Mail, Phone, MapPin, ArrowUp, ExternalLink, Linkedin, Instagram } from 'lucide-react';
import { PROFILE } from '../data';
import { EDITORIAL_EASE } from '../lib/motion';
import SectionDivider from './ui/SectionDivider';

interface FooterProps {
  setActiveSection: (section: string) => void;
  onScrollTop?: () => void;
}

export default function Footer({ setActiveSection, onScrollTop }: FooterProps) {
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    if (onScrollTop) {
      onScrollTop();
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  const handleFooterNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Selected Work' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'about', label: 'About & Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const socialDestinations = [
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'Instagram', href: PROFILE.instagram },
    { label: 'Medium', href: 'https://medium.com/@pixelperfecter1234' },
    { label: 'TeePublic', href: 'https://tee.pub/lic/b2iJ486NGDA' },
  ];

  const phoneHref = `tel:${PROFILE.phone.replace(/\s+/g, '')}`;

  return (
    <footer className="relative bg-midnight-secondary/85 backdrop-blur-xl text-ivory border-t border-ivory/10 mt-20">
      {/* Top glowing aurora divider */}
      <SectionDivider />

      {/* Main 3-column minimal luxury grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 border-b border-ivory/10 text-left">
        {/* Column 1: Identity & Bio */}
        <div className="md:col-span-5 space-y-5">
          <div className="space-y-1.5">
            <span className="font-serif font-medium text-2xl text-champagne tracking-tight">
              {PROFILE.name}
            </span>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-lavender/90">
              Design · Development · Writing
            </p>
          </div>
          <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed font-light">
            Computer Science undergraduate at GCWUS combining software logic with graphic design, print-on-demand artwork, and persuasive writing.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-gold/90 font-mono">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>Sialkot, Punjab, PK</span>
            </span>
            <a
              href={phoneHref}
              className="link-underline-sweep gap-2 text-muted hover:text-champagne transition-colors duration-300 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-gold/80 shrink-0" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lavender/90">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  id={`footer-link-${link.id}`}
                  onClick={() => handleFooterNavigate(link.id)}
                  className="group inline-flex items-center gap-2 hover:text-champagne transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:text-champagne"
                >
                  <span className="w-0 h-[1px] bg-gold group-hover:w-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" aria-hidden="true" />
                  <span className="link-underline-sweep">{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Connect */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lavender/90">
            Connect
          </h4>
          <div className="flex flex-col items-start gap-3 text-xs font-light">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline-sweep gap-2.5 hover:text-champagne transition-colors duration-300 text-ivory/90 group max-w-full"
            >
              <Mail className="h-4 w-4 text-gold group-hover:text-champagne transition-colors duration-300 shrink-0" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline-sweep gap-2.5 hover:text-champagne transition-colors duration-300 text-ivory/90 group max-w-full"
            >
              <Linkedin className="h-4 w-4 text-gold group-hover:text-champagne transition-colors duration-300 shrink-0" />
              <span className="truncate">LinkedIn Profile</span>
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline-sweep gap-2.5 hover:text-champagne transition-colors duration-300 text-ivory/90 group max-w-full"
            >
              <Instagram className="h-4 w-4 text-gold group-hover:text-champagne transition-colors duration-300 shrink-0" />
              <span className="truncate">Instagram (@feeza.afzal)</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-ivory/10 font-mono font-semibold text-[10px] uppercase tracking-[0.16em] text-gold/90">
              {socialDestinations.map((dest) => (
                <a
                  key={dest.label}
                  href={dest.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline-sweep group hover:text-champagne transition-colors duration-300 gap-1 whitespace-nowrap"
                >
                  <span>{dest.label}</span>
                  <ExternalLink className="h-3 w-3 text-lavender/75 group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar & Animated Back-to-Top */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-muted uppercase tracking-[0.18em]">
        <div className="font-mono">
          &copy; {new Date().getFullYear()} {PROFILE.name} · Crafted with Code
        </div>

        <motion.button
          type="button"
          id="btn-scroll-top"
          onClick={scrollToTop}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { y: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-ivory/20 bg-navy-card/65 backdrop-blur-md hover:border-champagne/60 hover:bg-gold/15 text-gold hover:text-champagne transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer group font-mono font-semibold"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5" />
        </motion.button>
      </div>
    </footer>
  );
}
