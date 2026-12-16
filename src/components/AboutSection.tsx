import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  GraduationCap,
  Award,
  CheckCircle2,
  ExternalLink,
  ArrowUpRight,
  Code,
  Palette,
  PenTool,
  ChevronRight,
  Languages,
} from 'lucide-react';
import { PROFILE, EDUCATION, CERTIFICATIONS, SKILL_CATEGORIES } from '../data';
import { Certification } from '../types';
import CertificateModal from './CertificateModal';
import {
  EDITORIAL_EASE,
  clipReveal,
  fadeUp,
  imageReveal,
  staggerContainer,
  viewportConfig,
} from '../lib/motion';
import SplitTextReveal from './ui/SplitTextReveal';
import AnimatedCounter from './ui/AnimatedCounter';
import SectionDivider from './ui/SectionDivider';
import Magnetic from './ui/Magnetic';

interface AboutSectionProps {
  onNavigateToCertificates?: () => void;
}

const DISCIPLINES = [
  {
    index: '01',
    title: 'Visual & Graphic Design',
    focus: 'Identity · Illustration · Print',
    summary:
      'Crafting brand kits, social media templates, Amazon KDP layouts, and print-on-demand illustrations using Canva and digital design workflows.',
    icon: Palette,
    span: 'md:col-span-5',
  },
  {
    index: '02',
    title: 'Web Development',
    focus: 'Front-End · Logic · UI',
    summary:
      'Building clean, responsive websites with HTML, CSS, JavaScript/TypeScript, React, and Tailwind CSS alongside foundational C++ & OOP coursework.',
    icon: Code,
    span: 'md:col-span-4',
  },
  {
    index: '03',
    title: 'Writing & Mentorship',
    focus: 'Content · Teaching · Events',
    summary:
      'Publishing technology and creative essays on Medium, coordinating GCWUS academic events, and tutoring students with clarity and patience.',
    icon: PenTool,
    span: 'md:col-span-3',
  },
] as const;

export default function AboutSection({ onNavigateToCertificates }: AboutSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [activeEduIndex, setActiveEduIndex] = useState<number>(0);
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Editorial Header */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="text-left space-y-5 max-w-4xl border-b border-ivory/10 pb-10"
      >
        <p className="font-sans text-sm tracking-normal text-lavender font-medium">
          About · Biography
        </p>
        <SplitTextReveal
          as="h1"
          className="font-serif font-light text-[clamp(2.35rem,5.5vw,5rem)] tracking-[-0.03em] text-ivory leading-[1.1]"
          segments={[
            { text: 'Curiosity Builds. ' },
            { text: 'Creativity Connects. ', className: 'italic font-normal text-champagne' },
            { text: 'Technology Creates.', className: 'font-normal aurora-flow-text' },
          ]}
        />
        <div className="hairline-gradient w-24" aria-hidden="true" />
      </motion.header>

      {/* 2. Top Bento Grid: Bio, Profile Dossier, Milestones & Languages */}
      <motion.section
        aria-label="Biography, profile dossier, and languages"
        variants={staggerContainer}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-stretch"
      >
        {/* Bio Manifesto Tile (7 cols) */}
        <motion.div
          variants={clipReveal}
          className="md:col-span-7 editorial-surface card-light-sweep rounded-2xl p-7 sm:p-9 flex flex-col justify-between text-left space-y-6"
        >
          <div className="space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-lavender">
              Narrative
            </span>
            <p className="text-ivory/95 leading-relaxed text-sm sm:text-base font-light max-w-[62ch]">
              {PROFILE.bio}
            </p>
            <p className="text-muted leading-relaxed text-xs sm:text-sm font-light max-w-[62ch]">
              Currently pursuing a Bachelor of Science in Computer Science at Government College Women University Sialkot, I bring together analytical computer science foundations and practical creative craft across design, front-end interfaces, and written storytelling.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-ivory/10">
            <div>
              <span className="block text-3xl sm:text-4xl font-serif font-light text-champagne">
                <AnimatedCounter value={45} suffix="+" />
              </span>
              <span className="mt-1 block font-mono text-[10px] text-muted uppercase tracking-[0.16em]">
                Original artworks published
              </span>
            </div>
            <div>
              <span className="block text-3xl sm:text-4xl font-serif font-light text-lavender">
                Live
              </span>
              <span className="mt-1 block font-mono text-[10px] text-muted uppercase tracking-[0.16em]">
                Client Web Deployment
              </span>
            </div>
          </div>
        </motion.div>

        {/* Portrait & Profile Dossier Tile (5 cols) */}
        <motion.aside
          variants={clipReveal}
          aria-label="Profile quick details"
          className="md:col-span-5 editorial-surface card-light-sweep rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6 text-left"
        >
          <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
            <h2 className="font-serif italic text-xl text-champagne">
              Profile Dossier
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lavender">
              GCWUS · PK
            </span>
          </div>

          {/* Portrait */}
          <div className="flex items-center gap-5">
            <motion.div
              variants={imageReveal}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-t-[44px] rounded-b-[16px] p-[1.5px] bg-gradient-to-br from-gold/80 via-champagne/65 to-lavender/80 shrink-0 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.85)]"
            >
              <div className="w-full h-full rounded-t-[42px] rounded-b-[14px] overflow-hidden bg-midnight-secondary">
                {!avatarFailed ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-serif italic text-2xl text-champagne">
                    FA
                  </div>
                )}
              </div>
            </motion.div>

            <div className="space-y-1 min-w-0">
              <p className="font-serif text-lg text-ivory truncate">{PROFILE.name}</p>
              <p className="text-xs text-gold font-medium leading-snug">
                {PROFILE.title}
              </p>
            </div>
          </div>

          {/* Clean Hairline Bio Details */}
          <dl className="divide-y divide-ivory/10 text-xs">
            <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Current Focus
              </dt>
              <dd className="font-medium text-ivory text-left sm:text-right">
                BS Computer Science (GCWUS)
              </dd>
            </div>
            <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Main Roles
              </dt>
              <dd className="font-medium text-ivory text-left sm:text-right">
                Developer, Illustrator, Writer
              </dd>
            </div>
            <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Email Contact
              </dt>
              <dd className="font-medium text-champagne break-all text-left sm:text-right">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-underline-sweep hover:text-ivory transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  {PROFILE.email}
                </a>
              </dd>
            </div>
          </dl>

          {/* Core Stack + Languages Bento Footer */}
          <div className="pt-3 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-champagne">
              {['React', 'Tailwind', 'Express', 'C++'].map((tech) => (
                <span
                  key={tech}
                  className="skill-tag px-2.5 py-1 rounded-full bg-ivory/5 border border-ivory/10"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-lavender">
              <Languages className="h-3.5 w-3.5 shrink-0" />
              <span>{PROFILE.languages.join(' · ')}</span>
            </div>
          </div>
        </motion.aside>

        {/* Mixed-Size Disciplines Bento Row */}
        {DISCIPLINES.map((disc) => {
          const Icon = disc.icon;
          return (
            <motion.article
              key={disc.index}
              variants={fadeUp}
              className={`${disc.span} editorial-surface card-light-sweep rounded-2xl p-6 sm:p-7 flex flex-col justify-between text-left space-y-5 group`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-gold/75 font-semibold">
                    {disc.index}
                  </span>
                  <div className="p-2.5 rounded-xl bg-midnight-secondary/80 border border-ivory/15 text-gold group-hover:border-champagne/50 group-hover:text-champagne transition-colors duration-300">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lavender/90">
                    {disc.focus}
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl text-ivory group-hover:text-champagne transition-colors duration-300">
                    {disc.title}
                  </h2>
                </div>
                <p className="text-muted text-xs sm:text-[13px] leading-relaxed font-light max-w-[55ch]">
                  {disc.summary}
                </p>
              </div>
              <div className="hairline-gradient w-full opacity-45 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
            </motion.article>
          );
        })}
      </motion.section>

      <SectionDivider />

      {/* 3. Interactive Education Timeline Bento */}
      <motion.section
        aria-label="Academic journey"
        variants={clipReveal}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportConfig}
        className="space-y-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
          <div className="space-y-3 max-w-2xl">
            <p className="font-sans text-sm tracking-normal text-lavender font-medium">
              Education
            </p>
            <SplitTextReveal
              as="h2"
              inView
              className="font-serif font-light text-[clamp(2rem,4.5vw,3.4rem)] tracking-[-0.025em] leading-[1.1] text-ivory"
              segments={[
                { text: 'Academic ' },
                { text: 'Journey', className: 'italic font-normal gold-gradient-text' },
              ]}
            />
            <div className="hairline-gradient w-20" aria-hidden="true" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Select a milestone to inspect
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Timeline Column */}
          <ol className="lg:col-span-7 relative pl-8 sm:pl-10 space-y-5 text-left">
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[1px] bg-gradient-to-b from-gold via-champagne/45 to-lavender/25"
            />

            {EDUCATION.map((item, index) => {
              const isSelected = activeEduIndex === index;
              return (
                <motion.li key={item.degree} variants={fadeUp} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 sm:-left-10 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isSelected
                        ? 'bg-gold border-champagne text-midnight shadow-[0_0_16px_rgba(167,139,250,0.45)]'
                        : 'bg-midnight-secondary border-gold/35 text-gold/75'
                    }`}
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>

                  <button
                    type="button"
                    onClick={() => setActiveEduIndex(index)}
                    aria-expanded={isSelected}
                    className={`w-full text-left p-6 rounded-2xl backdrop-blur-xl transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold border ${
                      isSelected
                        ? 'bg-navy-card/85 border-champagne/40 shadow-[0_18px_42px_-16px_rgba(3,2,10,0.92)]'
                        : 'bg-midnight-secondary/65 border-ivory/10 hover:border-gold/35'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne font-semibold">
                        {item.period}
                        {item.grade ? ` · ${item.grade}` : ''}
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 text-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isSelected ? 'rotate-90 text-champagne' : ''
                        }`}
                      />
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl text-ivory leading-snug">
                      {item.degree}
                    </h3>
                    <p className="text-xs font-medium text-muted mt-1 uppercase tracking-[0.14em]">
                      {item.institution}
                    </p>

                    {item.description && (
                      <p className="text-ivory/80 text-xs sm:text-[13px] leading-relaxed mt-3 pt-3 border-t border-ivory/10 font-light max-w-[60ch]">
                        {item.description}
                      </p>
                    )}
                  </button>
                </motion.li>
              );
            })}
          </ol>

          {/* Active Milestone Spotlight Glass Tile */}
          <motion.div
            key={activeEduIndex}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 editorial-surface card-light-sweep rounded-2xl p-7 sm:p-8 text-left space-y-5 lg:sticky lg:top-28"
          >
            <div className="flex items-center justify-between border-b border-ivory/10 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-lavender">
                Milestone {String(activeEduIndex + 1).padStart(2, '0')} /{' '}
                {String(EDUCATION.length).padStart(2, '0')}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                {EDUCATION[activeEduIndex].period}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl text-champagne leading-snug">
                {EDUCATION[activeEduIndex].degree}
              </h3>
              <p className="text-xs uppercase tracking-[0.16em] text-ivory/80 font-medium">
                {EDUCATION[activeEduIndex].institution}
              </p>
            </div>

            {EDUCATION[activeEduIndex].grade && (
              <div className="py-2 px-3.5 rounded-full bg-midnight-secondary/80 border border-ivory/15 inline-flex items-center gap-2 font-mono text-[11px] text-champagne">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                <span>Status / Standing: {EDUCATION[activeEduIndex].grade}</span>
              </div>
            )}

            {EDUCATION[activeEduIndex].description && (
              <p className="text-muted text-xs sm:text-sm leading-relaxed font-light pt-2 border-t border-ivory/10 max-w-[55ch]">
                {EDUCATION[activeEduIndex].description}
              </p>
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* 4. Skills Bento Tiles */}
      <motion.section
        aria-label="Skills inventory"
        variants={staggerContainer}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportConfig}
        className="space-y-10"
      >
        <motion.div variants={fadeUp} className="text-left space-y-3 max-w-2xl">
          <p className="font-sans text-sm tracking-normal text-lavender font-medium">
            Competencies
          </p>
          <SplitTextReveal
            as="h2"
            inView
            className="font-serif font-light text-[clamp(2rem,4.5vw,3.4rem)] tracking-[-0.025em] leading-[1.1] text-ivory"
            segments={[
              { text: 'Skills ' },
              { text: 'Inventory', className: 'italic font-normal gold-gradient-text' },
            ]}
          />
          <div className="hairline-gradient w-20" aria-hidden="true" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-left">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              variants={clipReveal}
              className={`${
                index === 0 ? 'md:col-span-7' : 'md:col-span-5'
              } editorial-surface card-light-sweep rounded-2xl p-7 sm:p-8 space-y-6`}
            >
              <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
                <h3 className="font-serif italic text-2xl text-champagne">
                  {category.title}
                </h3>
                <span className="font-mono text-[10px] tabular-nums uppercase tracking-[0.18em] text-muted">
                  {String(index + 1).padStart(2, '0')} · {category.skills.length} Areas
                </span>
              </div>
              <motion.ul
                variants={staggerContainer}
                className="space-y-3"
              >
                {category.skills.map((skill, idx) => (
                  <motion.li
                    key={idx}
                    variants={fadeUp}
                    className="skill-tag flex items-start gap-3 text-xs sm:text-[13px] text-ivory/85 hover:text-ivory font-light rounded-lg px-2 py-1 -mx-2 border border-transparent"
                  >
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{skill}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <SectionDivider />

      {/* 5. Certifications & Verified Badges */}
      <motion.section
        aria-label="Certifications and badges"
        variants={staggerContainer}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportConfig}
        className="space-y-10"
      >
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 text-left"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="font-sans text-sm tracking-normal text-lavender font-medium">
              Credentials
            </p>
            <SplitTextReveal
              as="h2"
              inView
              className="font-serif font-light text-[clamp(2rem,4.5vw,3.4rem)] tracking-[-0.025em] leading-[1.1] text-ivory"
              segments={[
                { text: 'Certifications & ' },
                { text: 'Badges', className: 'italic font-normal gold-gradient-text' },
              ]}
            />
            <div className="hairline-gradient w-20" aria-hidden="true" />
          </div>

          {onNavigateToCertificates && (
            <Magnetic strength={0.14} maxOffset={4} className="self-start sm:self-auto">
              <button
                type="button"
                onClick={onNavigateToCertificates}
                className="btn-champagne rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] cursor-pointer whitespace-nowrap min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne group"
              >
                <span>Explore Interactive Certificates Gallery</span>
                <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.button
              key={cert.id}
              type="button"
              data-cursor="open"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.56,
                delay: (index % 3) * 0.07,
                ease: EDITORIAL_EASE,
              }}
              onClick={() => setSelectedCert(cert)}
              title={`Click to inspect ${cert.name} in Lightbox Popup`}
              className="group relative editorial-surface card-light-sweep rounded-2xl p-5 sm:p-6 flex items-start gap-4 text-left cursor-pointer hover:-translate-y-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {/* Thin Violet-to-Rose Gradient Border on Hover */}
              <div
                aria-hidden="true"
                className="card-border-glow pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
              />

              <div className="p-2.5 rounded-xl bg-midnight-secondary/85 text-gold shrink-0 border border-ivory/15 group-hover:border-gold/60 group-hover:bg-gold group-hover:text-midnight transition-colors duration-300">
                <Award className="h-5 w-5" />
              </div>

              <div className="space-y-1.5 flex-1 min-w-0 pr-5">
                <h3 className="font-serif font-medium text-sm sm:text-base text-ivory leading-snug group-hover:text-champagne transition-colors duration-300">
                  {cert.name}
                </h3>
                <p className="font-mono text-[10px] text-muted uppercase tracking-[0.12em]">
                  {cert.issuer}
                  {cert.year ? ` · ${cert.year}` : ''}
                </p>
              </div>

              <ArrowUpRight
                aria-hidden="true"
                className="absolute top-5 right-4 h-3.5 w-3.5 text-champagne opacity-45 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Lightbox / Modal Popup */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
        enableSharedLayout={false}
      />
    </div>
  );
}
