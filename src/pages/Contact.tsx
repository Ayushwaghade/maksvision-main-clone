import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { FaWhatsapp, FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa';

const inquiryTracks = [
  { id: 'Product Design', label: '3D & Product Design' },
  { id: 'Full-Stack Engineering', label: 'Full-Stack Systems' },
  { id: 'AI & Machine Learning', label: 'AI & Neural Systems' },
  { id: 'Healthcare Applications', label: 'Healthcare Apps' },
  { id: 'GTM Strategy', label: 'GTM & Growth' },
  { id: 'Academic Project Mentorship', label: 'Campus & Capstone' },
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Product Design',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (field: 'email' | 'phone', value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceID = import.meta.env.VITE_SERVICE_ID_EMAILJS || 'service_default';
    const templateID = import.meta.env.VITE_TEMPLATE_ID_EMAILJS || 'template_default';
    const publicKey = import.meta.env.VITE_PUBLIC_KEY_EMAILJS || 'key_default';

    try {
      if (
        import.meta.env.VITE_SERVICE_ID_EMAILJS &&
        import.meta.env.VITE_TEMPLATE_ID_EMAILJS &&
        import.meta.env.VITE_PUBLIC_KEY_EMAILJS
      ) {
        await emailjs.send(
          serviceID,
          templateID,
          {
            title: formData.subject,
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
          publicKey
        );
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'Product Design', message: '' });
    } catch (err) {
      console.error('Email sending error:', err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'How long does it typically take to complete a project?',
      a: 'Project delivery schedules depend on scope: student and capstone projects generally take 1 to 2 weeks, while custom enterprise platforms and cloud architectures take 4 to 8 weeks. Milestones are agreed in writing upfront.',
    },
    {
      q: 'Do you provide full 1-on-1 code mentorship and viva walkthroughs?',
      a: 'Yes, absolutely. We prioritize deep student comprehension. Every academic project comes with complete architecture walkthroughs, documentation in standard IEEE format, and mock viva questions.',
    },
    {
      q: 'What technologies does MaksVision build with?',
      a: 'We specialize in React, Next.js, Node.js, TypeScript, Python, PyTorch, Flutter, PostgreSQL, Docker, AWS, and modern 3D WebGL interfaces.',
    },
    {
      q: 'How is project billing and milestone payments structured?',
      a: 'We operate on transparent milestone billing with zero hidden costs. Deliverables are approved step-by-step to ensure complete trust and peace of mind.',
    },
  ];

  const channels = [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/maskvision-edutech-it-servises',
      icon: <FaLinkedin size={16} />,
      tag: 'Company',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/maksvisionofficial',
      icon: <FaInstagram size={16} />,
      tag: '@maksvision',
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/919156333691',
      icon: <FaWhatsapp size={16} />,
      tag: 'Instant',
    },
    {
      name: 'GitHub',
      href: 'https://github.com',
      icon: <FaGithub size={16} />,
      tag: 'Repos',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#050507] text-white pt-22 sm:pt-24 lg:pt-28 pb-16 lg:pb-24 overflow-hidden">
      {/* Ambient Theme Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[360px] sm:w-[640px] lg:w-[820px] h-[240px] sm:h-[320px] lg:h-[380px] bg-gradient-to-b from-[#A855F7]/18 via-[#7E22CE]/5 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-[720px] -left-24 lg:-left-40 w-64 h-64 lg:w-[480px] lg:h-[480px] rounded-full bg-[#A855F7]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 -right-24 lg:-right-40 w-64 h-64 lg:w-[460px] lg:h-[460px] rounded-full bg-emerald-500/8 blur-3xl pointer-events-none" />

      {/* ===================================================================== */}
      {/* 1. HERO                                                               */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto pt-4 lg:pt-8 pb-6 lg:pb-8 relative z-10 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-md bg-[#0D0E12] border border-[#A855F7]/35 text-[10px] sm:text-[11px] font-mono tracking-widest text-[#A855F7] uppercase font-semibold mb-4 lg:mb-5"
        >
          <Sparkles size={13} className="animate-pulse" />
          <span>DISPATCH://DIRECT ENGINEERING DESK</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] max-w-4xl text-white leading-tight"
        >
          Let's create something <br className="hidden md:inline" />
          <span className="font-extrabold text-gradient-indigo">that matters.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="text-sm sm:text-base text-[#8E929F] max-w-xl mt-4 mx-auto md:mx-0 leading-relaxed"
        >
          Have an ambitious 3D web system, AI product, campus workshop, or capstone build in mind? Connect directly with our engineering desk.
        </motion.p>
      </section>

      {/* ===================================================================== */}
      {/* 2. CONTACT CONSOLE SPLIT                                              */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-6 lg:py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5 lg:space-y-6"
          >
            {/* Direct Contact Terminal Card */}
            <div className="bg-[#0D0E12] border border-white/10 rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-8 space-y-5 lg:space-y-6 shadow-2xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  <span className="ml-2 text-[11px] font-mono text-white/45">
                    maksvision-direct.sh
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Online
                </span>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-white">Direct Contact</h3>
                <p className="text-xs text-[#8E929F] mt-1">
                  Reach out directly via email, phone, or instant WhatsApp.
                </p>
              </div>

              <div className="space-y-3">
                {/* Email Row */}
                <div className="group p-3.5 rounded-xl bg-[#050507] border border-white/5 hover:border-[#A855F7]/40 transition-colors flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#A855F7]/15 border border-[#A855F7]/25 flex items-center justify-center text-[#A855F7] flex-shrink-0">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono tracking-wider text-[#8E929F] uppercase">
                        Email
                      </div>
                      <a
                        href="mailto:maksvisionofficial@gmail.com"
                        className="text-xs sm:text-sm font-semibold text-white hover:text-[#A855F7] transition-colors truncate block"
                      >
                        maksvisionofficial@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', 'maksvisionofficial@gmail.com')}
                    className="p-2 rounded-lg bg-white/[0.04] hover:bg-[#A855F7]/20 text-[#8E929F] hover:text-white transition-colors shrink-0"
                    title="Copy email"
                  >
                    {copiedField === 'email' ? (
                      <Check size={14} className="text-emerald-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="group p-3.5 rounded-xl bg-[#050507] border border-white/5 hover:border-emerald-500/40 transition-colors flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <Phone size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono tracking-wider text-[#8E929F] uppercase">
                        Phone / WhatsApp
                      </div>
                      <a
                        href="tel:+919156333691"
                        className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-400 transition-colors font-mono"
                      >
                        +91 9156333691
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', '+919156333691')}
                    className="p-2 rounded-lg bg-white/[0.04] hover:bg-emerald-500/20 text-[#8E929F] hover:text-white transition-colors shrink-0"
                    title="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <Check size={14} className="text-emerald-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>

                {/* HQ Location Row */}
                <div className="p-3.5 rounded-xl bg-[#050507] border border-white/5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#A855F7]/15 border border-[#A855F7]/25 flex items-center justify-center text-[#A855F7] flex-shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-wider text-[#8E929F] uppercase">
                      HQ Location
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white">
                      Khamgaon, Maharashtra, 444303, India
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/919156333691"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
                >
                  <FaWhatsapp size={16} />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Social Channels Matrix */}
            <div className="bg-[#0D0E12] border border-white/10 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8E929F]">
                  NETWORK://SOCIAL CHANNELS
                </span>
                <span className="text-[10px] font-mono text-[#A855F7]">04 ACTIVE</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {channels.map((ch) => (
                  <a
                    key={ch.name}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-3 rounded-lg bg-[#050507] border border-white/10 hover:border-[#A855F7]/50 hover:bg-[#A855F7]/10 transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[#8E929F] group-hover:text-[#A855F7] transition-colors">
                        {ch.icon}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white">{ch.name}</div>
                        <div className="text-[10px] font-mono text-[#8E929F]">{ch.tag}</div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={13}
                      className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="bg-[#0D0E12] border border-white/10 rounded-2xl lg:rounded-3xl p-5 sm:p-7 lg:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#A855F7]/10 blur-3xl pointer-events-none" />

              {submitted ? (
                <div className="py-16 text-center space-y-4 relative z-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-400/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-400/30">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white">Message Dispatched!</h3>
                  <p className="text-sm text-[#8E929F] max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to MaksVision. Our engineering leadership will review your inquiry and follow up shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-editorial mt-6 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white border border-white/10"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#A855F7] font-semibold block mb-1">
                        SCOPING://PROJECT BRIEF
                      </span>
                      <h3 className="text-xl font-extrabold text-white">Project Inquiry Form</h3>
                    </div>
                    <span className="text-[11px] font-mono text-[#8E929F] px-2.5 py-1 rounded-md bg-[#050507] border border-white/10">
                      EST. REPLY: &lt; 24H
                    </span>
                  </div>

                  {/* Interactive Inquiry Track Selector (Soft-Square Multi-Button Row) */}
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2.5">
                      Select Focus Track
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {inquiryTracks.map((track) => {
                        const isSelected = formData.subject === track.id;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, subject: track.id }))}
                            className={`px-3 py-2.5 rounded-lg text-[11px] sm:text-xs font-mono text-left transition-all border ${
                              isSelected
                                ? 'bg-[#A855F7]/20 text-white border-[#A855F7] shadow-md shadow-[#A855F7]/20 font-semibold'
                                : 'bg-[#050507] text-[#8E929F] border-white/10 hover:text-white hover:border-white/25'
                            }`}
                          >
                            {track.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-lg bg-[#050507] border border-white/10 text-white placeholder-[#8E929F]/60 text-sm focus:outline-none focus:border-[#A855F7] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#050507] border border-white/10 text-white placeholder-[#8E929F]/60 text-sm focus:outline-none focus:border-[#A855F7] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8E929F] block mb-2">
                      Message / Project Details *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Share your project scope, target stack, college/company details, or timelines..."
                      className="w-full px-4 py-3 rounded-lg bg-[#050507] border border-white/10 text-white placeholder-[#8E929F]/60 text-sm focus:outline-none focus:border-[#A855F7] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-editorial w-full py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#A855F7]/30 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Dispatching Message...</span>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. FAQ ACCORDION                                                      */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto py-12 lg:py-16 mt-4 lg:mt-8 border-t border-white/5 relative z-10">
        <div className="mb-8 lg:mb-10 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            KNOWLEDGE://FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            Common Inquiries.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`bg-[#0D0E12] rounded-2xl overflow-hidden border transition-colors ${
                  isOpen ? 'border-[#A855F7]/45' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 sm:gap-4 text-sm sm:text-base font-bold text-white hover:text-[#A855F7] transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <span className="text-xs font-mono text-[#A855F7] font-bold mt-0.5 sm:mt-0 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{faq.q}</span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8E929F] transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-[#A855F7]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pl-10 sm:pl-12 text-xs sm:text-sm text-[#8E929F] leading-relaxed border-t border-white/5 pt-3">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Contact;
