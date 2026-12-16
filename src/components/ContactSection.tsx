import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  Sparkles,
  Linkedin,
  Instagram,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { PROFILE } from '../data';
import { EDITORIAL_EASE, clipReveal, fadeUp, staggerContainer, viewportConfig } from '../lib/motion';
import SplitTextReveal from './ui/SplitTextReveal';
import SectionDivider from './ui/SectionDivider';
import Magnetic from './ui/Magnetic';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [lastSubmittedDraft, setLastSubmittedDraft] = useState<FormState | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    const draftSnapshot = { ...formData };

    // Client-side preview confirmation (no automated backend email API is configured yet)
    window.setTimeout(() => {
      setIsSubmitting(false);
      setLastSubmittedDraft(draftSnapshot);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 900);
  };

  const buildMailtoHref = (draft: FormState) => {
    const subject = encodeURIComponent(`[Portfolio] ${draft.subject} — ${draft.name}`);
    const body = encodeURIComponent(
      `Name: ${draft.name}\nEmail: ${draft.email}\nTopic: ${draft.subject}\n\n${draft.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const phoneHref = `tel:${PROFILE.phone.replace(/\s+/g, '')}`;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="relative space-y-14 pb-16">
      {/* Subtle Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.12)_0%,rgba(125,211,252,0.06)_50%,transparent_75%)] blur-3xl -z-10"
      />

      {/* Closing Editorial Header */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="text-left space-y-4 max-w-4xl border-b border-ivory/10 pb-10"
      >
        <p className="font-sans text-sm tracking-normal text-lavender font-medium">
          Get in touch
        </p>
        <SplitTextReveal
          as="h1"
          className="font-serif font-light text-[clamp(2.35rem,5.5vw,5rem)] tracking-[-0.03em] text-ivory leading-[1.1]"
          segments={[
            { text: 'Have an Idea? ' },
            { text: "Let's Create Something Meaningful.", className: 'italic font-normal aurora-flow-text' },
          ]}
        />
        <div className="hairline-gradient w-24" aria-hidden="true" />
        <p className="text-muted text-sm md:text-base leading-relaxed font-light max-w-[60ch]">
          Have a project in mind, need custom brand visuals or front-end development, or want to discuss tutoring and collaborations? Reach out through any channel below.
        </p>
      </motion.header>

      {/* Main Split Layout */}
      <motion.div
        variants={staggerContainer}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
      >
        {/* Left Column: Inquiries & Social Connection Cards */}
        <motion.aside
          variants={fadeUp}
          aria-label="Direct contact channels"
          className="lg:col-span-5 editorial-surface card-light-sweep rounded-2xl p-7 sm:p-9 flex flex-col justify-between text-left space-y-8"
        >
          <div className="space-y-7">
            <div className="space-y-2.5">
              <span className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-lavender">
                {PROFILE.name}
              </span>
              <h2 className="font-serif italic text-2xl sm:text-3xl text-champagne">
                Direct Channels
              </h2>
              <p className="text-muted text-xs sm:text-[13px] font-light leading-relaxed">
                I generally respond to client inquiries, design requests, and tutoring messages within 24 hours.
              </p>
            </div>

            {/* Social & Contact Cards */}
            <div className="space-y-3">
              {/* Email */}
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between gap-3 p-4 bg-midnight-secondary/90 border border-gold/15 hover:border-champagne/45 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 text-gold bg-navy-card border border-gold/25 group-hover:bg-gold group-hover:text-midnight transition-colors duration-300 shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-gold/85 text-[9px] font-bold uppercase tracking-[0.2em]">
                      Email
                    </span>
                    <span className="link-underline-sweep text-xs font-medium text-ivory group-hover:text-champagne transition-colors duration-300 break-all">
                      {PROFILE.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-gold/45 group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0" />
              </a>

              {/* Phone */}
              <a
                href={phoneHref}
                className="flex items-center justify-between gap-3 p-4 bg-midnight-secondary/90 border border-gold/15 hover:border-champagne/45 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 text-gold bg-navy-card border border-gold/25 group-hover:bg-gold group-hover:text-midnight transition-colors duration-300 shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-gold/85 text-[9px] font-bold uppercase tracking-[0.2em]">
                      Phone
                    </span>
                    <span className="link-underline-sweep text-xs font-medium text-ivory group-hover:text-champagne transition-colors duration-300 tabular-nums">
                      {PROFILE.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-gold/45 group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 bg-midnight-secondary/90 border border-gold/15 hover:border-champagne/45 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 text-gold bg-navy-card border border-gold/25 group-hover:bg-gold group-hover:text-midnight transition-colors duration-300 shrink-0">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-gold/85 text-[9px] font-bold uppercase tracking-[0.2em]">
                      LinkedIn
                    </span>
                    <span className="link-underline-sweep text-xs font-medium text-ivory group-hover:text-champagne transition-colors duration-300">
                      Feeza Afzal Profile
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-gold/45 group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0" />
              </a>

              {/* Instagram */}
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 bg-midnight-secondary/90 border border-gold/15 hover:border-champagne/45 hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 text-gold bg-navy-card border border-gold/25 group-hover:bg-gold group-hover:text-midnight transition-colors duration-300 shrink-0">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-gold/85 text-[9px] font-bold uppercase tracking-[0.2em]">
                      Instagram
                    </span>
                    <span className="link-underline-sweep text-xs font-medium text-ivory group-hover:text-champagne transition-colors duration-300">
                      @feeza.afzal
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-gold/45 group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0" />
              </a>

              {/* Location */}
              <div className="flex items-center gap-3.5 p-4 bg-midnight-secondary/65 border border-gold/12">
                <div className="p-2.5 text-lavender bg-navy-card border border-lavender/25 shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-lavender/85 text-[9px] font-bold uppercase tracking-[0.2em]">
                    Location
                  </span>
                  <span className="text-xs font-medium text-ivory">
                    Sialkot, Punjab, PK
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gold/15 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <div className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-gold" />
              <span>GMT+5 (PKT Zone)</span>
            </div>
            <div className="inline-flex items-center gap-2 text-champagne">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Freelance &amp; Tutoring</span>
            </div>
          </div>
        </motion.aside>

        {/* Right Column: Interactive Inquiry Form */}
        <motion.div
          variants={fadeUp}
          className="lg:col-span-7 editorial-surface card-light-sweep rounded-2xl p-7 sm:p-10 text-left flex flex-col justify-center"
        >
          <AnimatePresence mode="wait">
            {submitted && lastSubmittedDraft ? (
              <motion.div
                key="contact-submitted"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                className="flex flex-col items-center justify-center text-center space-y-6 py-10"
              >
                <div className="w-14 h-14 bg-midnight-secondary text-champagne border border-gold/40 flex items-center justify-center shadow-[0_0_24px_rgba(167,139,250,0.24)]">
                  <CheckCircle2 className="h-6 w-6 text-gold" />
                </div>
                <div className="space-y-3 max-w-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-lavender">
                    Inquiry Prepared
                  </p>
                  <h2 className="font-serif italic text-2xl sm:text-3xl text-champagne">
                    Thank You, {lastSubmittedDraft.name}
                  </h2>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed font-light">
                    Your inquiry details have been validated and prepared locally. Open your email app below, or copy my email address (<span className="text-ivory font-mono">{PROFILE.email}</span>) directly if your device does not have a default mail client.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Magnetic strength={0.14} maxOffset={4}>
                    <a
                      href={buildMailtoHref(lastSubmittedDraft)}
                      className="btn-champagne rounded-full text-[11px] font-bold tracking-[0.18em] uppercase px-6 py-3.5 min-h-[44px] cursor-pointer group"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>
                  <button
                    type="button"
                    id="contact-copy-email-btn"
                    onClick={handleCopyEmail}
                    className="btn-editorial-outline rounded-full text-[11px] font-bold tracking-[0.18em] uppercase px-5 py-3.5 min-h-[44px] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-lavender" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    id="contact-reset-btn"
                    onClick={() => {
                      setSubmitted(false);
                      setLastSubmittedDraft(null);
                      setCopiedEmail(false);
                    }}
                    className="btn-editorial-outline rounded-full text-[11px] font-bold tracking-[0.18em] uppercase px-6 py-3.5 min-h-[44px] cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
                <span className="sr-only" aria-live="polite">
                  {copiedEmail ? `Copied ${PROFILE.email} to clipboard` : ''}
                </span>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="flex items-baseline justify-between border-b border-gold/15 pb-4">
                  <h2 className="font-serif italic text-2xl sm:text-3xl text-champagne">
                    Send a Message
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    * Required
                  </span>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="bg-red-950/40 text-red-200 text-xs font-medium p-4 border border-red-400/30"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2 relative">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] font-semibold text-gold/90 uppercase tracking-[0.18em]"
                    >
                      Your Name <span className="text-champagne">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="Your full name"
                        className="w-full px-4 py-3 border border-gold/20 bg-midnight-secondary text-ivory text-xs sm:text-sm focus:outline-none focus:border-gold placeholder:text-muted/50 transition-colors"
                      />
                      <motion.span
                        aria-hidden="true"
                        animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                        transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                        style={{ transformOrigin: 'left' }}
                        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-gold via-champagne to-lavender"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2 relative">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] font-semibold text-gold/90 uppercase tracking-[0.18em]"
                    >
                      Email Address <span className="text-champagne">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 border border-gold/20 bg-midnight-secondary text-ivory text-xs sm:text-sm focus:outline-none focus:border-gold placeholder:text-muted/50 transition-colors"
                      />
                      <motion.span
                        aria-hidden="true"
                        animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                        transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                        style={{ transformOrigin: 'left' }}
                        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-gold via-champagne to-lavender"
                      />
                    </div>
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2 relative">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[10px] font-semibold text-gold/90 uppercase tracking-[0.18em]"
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3 border border-gold/20 bg-midnight-secondary text-ivory text-xs sm:text-sm focus:outline-none focus:border-gold transition-colors [&>option]:bg-midnight [&>option]:text-ivory"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Freelance Design">Freelance Design</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Content Writing">Content Writing / Blogging</option>
                      <option value="Home Tutoring">Home Tutoring Inquiry</option>
                    </select>
                    <motion.span
                      aria-hidden="true"
                      animate={{ scaleX: focusedField === 'subject' ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      style={{ transformOrigin: 'left' }}
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-gold via-champagne to-lavender"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2 relative">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] font-semibold text-gold/90 uppercase tracking-[0.18em]"
                  >
                    Your Message <span className="text-champagne">*</span>
                  </label>
                  <div className="relative">
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows={5}
                      placeholder="Outline your project scope, collaboration idea, or tutoring preferences..."
                      className="w-full px-4 py-3 border border-gold/20 bg-midnight-secondary text-ivory text-xs sm:text-sm focus:outline-none focus:border-gold placeholder:text-muted/50 resize-y transition-colors"
                    />
                    <motion.span
                      aria-hidden="true"
                      animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      style={{ transformOrigin: 'left' }}
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-gold via-champagne to-lavender"
                    />
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="space-y-3 pt-1">
                  <Magnetic strength={0.14} maxOffset={4} className="w-full">
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      disabled={isSubmitting}
                      className="w-full btn-champagne rounded-full text-[11px] font-bold tracking-[0.2em] uppercase py-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-midnight disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin h-4 w-4 text-midnight"
                            fill="none"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          <span>Preparing Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <Send className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                  <p className="text-[11px] text-muted/85 font-light text-center">
                    Static preview mode: submitting prepares a pre-filled email draft via your mail app (requires Formspree/Resend or a backend API for automated delivery).
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <SectionDivider />

      {/* Closing Statement: Huge Animated Gradient Headline + Big Hover Email Link */}
      <motion.section
        aria-label="Closing invitation"
        variants={clipReveal}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={viewportConfig}
        className="text-center py-8 sm:py-12 space-y-8"
      >
        <h2 className="font-serif font-light text-[clamp(2.75rem,7.8vw,6.5rem)] leading-[1.1] tracking-[-0.035em] aurora-flow-text">
          Let&apos;s work together
        </h2>

        <div className="flex justify-center">
          <a
            href={`mailto:${PROFILE.email}`}
            className="group relative inline-flex items-center gap-3 font-serif italic text-lg sm:text-3xl md:text-4xl text-ivory hover:text-champagne transition-colors duration-300 pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="break-all sm:break-normal">{PROFILE.email}</span>
            <ArrowUpRight className="h-6 w-6 sm:h-8 sm:w-8 text-gold group-hover:text-champagne group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 shrink-0" />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold via-champagne to-lavender scale-x-50 group-hover:scale-x-100 transition-transform duration-500 origin-center shadow-[0_0_16px_rgba(167,139,250,0.45)]"
            />
          </a>
        </div>
      </motion.section>
    </div>
  );
}
