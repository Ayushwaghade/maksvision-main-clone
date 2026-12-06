import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  BookOpen,
  Briefcase,
  Handshake,
  MapPin,
  Calendar,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Zap,
  Award,
  Clock,
  ChevronLeft,
  ChevronRight,
  X,
  Terminal,
  Radio,
  Images,
  ShieldCheck,
  Mic2,
  Compass,
} from 'lucide-react';
import {
  campusEvents,
  mouRecords,
  internshipTracks,
  radarNodes,
  marqueeTopRow,
  marqueeBottomRow,
  EventDomain,
  CampusRegion,
  CampusEvent,
  EventPhoto,
} from '../data/activitiesData';

export const Activities: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<CampusRegion>('All');
  const [selectedDomain, setSelectedDomain] = useState<EventDomain>('All');
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  // Retrospective modal state
  const [activeEvent, setActiveEvent] = useState<CampusEvent | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Lightbox for standalone marquee / MoU / certificate photos
  const [lightboxPhoto, setLightboxPhoto] = useState<EventPhoto | null>(null);

  // Application & MoU modal state
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showMoUModal, setShowMoUModal] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [mouSuccess, setMouSuccess] = useState(false);

  const [internForm, setInternForm] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    gradYear: '2026',
    track: 'Generative AI & RAG Systems Intern',
    portfolio: '',
  });

  const [mouForm, setMouForm] = useState({
    collegeName: '',
    contactPerson: '',
    designation: 'Principal / HoD / TPO',
    email: '',
    phone: '',
    message: '',
  });

  const domains: EventDomain[] = [
    'All',
    'AI & RAG',
    'Flutter & Mobile',
    'Python & School Tech',
    'SDLC & Career',
  ];

  const activeRadar = radarNodes.find((n) => n.id === selectedRegion) || radarNodes[0];

  const filteredEvents = campusEvents.filter((ev) => {
    const matchRegion = selectedRegion === 'All' || ev.region === selectedRegion;
    const matchDomain = selectedDomain === 'All' || ev.domain === selectedDomain;
    return matchRegion && matchDomain;
  });

  const openRetrospective = (ev: CampusEvent) => {
    setActiveEvent(ev);
    setActivePhotoIdx(0);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSuccess(true);
    setTimeout(() => {
      setAppliedSuccess(false);
      setShowApplyModal(false);
      setInternForm({
        name: '',
        email: '',
        phone: '',
        college: '',
        gradYear: '2026',
        track: 'Generative AI & RAG Systems Intern',
        portfolio: '',
      });
    }, 2200);
  };

  const handleMoUSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMouSuccess(true);
    setTimeout(() => {
      setMouSuccess(false);
      setShowMoUModal(false);
      setMouForm({
        collegeName: '',
        contactPerson: '',
        designation: 'Principal / HoD / TPO',
        email: '',
        phone: '',
        message: '',
      });
    }, 2200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white pt-20 sm:pt-22 lg:pt-24 pb-14 lg:pb-20 relative overflow-hidden">
      {/* Top Scroll Telemetry Progress Laser */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#38BDF8] origin-left z-50 shadow-[0_0_12px_#A855F7]"
      />

      {/* Ambient Floating Obsidian-Purple Glows matching site design system */}
      <motion.div
        animate={{ y: [0, -24, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[360px] sm:w-[680px] lg:w-[950px] h-[240px] sm:h-[320px] lg:h-[420px] bg-gradient-to-b from-[#A855F7]/20 via-[#7E22CE]/5 to-transparent blur-3xl pointer-events-none rounded-full"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, 18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[950px] -left-24 lg:-left-44 w-64 h-64 lg:w-[520px] lg:h-[520px] bg-[#9333EA]/10 blur-3xl pointer-events-none rounded-full"
      />
      <motion.div
        animate={{ y: [0, -28, 0], x: [0, -20, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[2000px] -right-24 lg:-right-44 w-64 h-64 lg:w-[560px] lg:h-[560px] bg-[#581C87]/15 blur-3xl pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* ===================================================================== */}
        {/* ACT I: HERO & LIVE TELEMETRY STATS                                    */}
        {/* ===================================================================== */}
        <section className="text-center max-w-4xl mx-auto pt-4 pb-8 lg:pb-10 space-y-5 lg:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-md bg-[#0D0E12] border border-[#A855F7]/35 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#A855F7] max-w-full"
          >
            <Radio size={13} className="text-[#A855F7] animate-pulse shrink-0" />
            <span className="truncate">ECOSYSTEM://WORKSHOPS • MOUs • INTERNSHIPS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.08]"
          >
            From Campus Labs to{' '}
            <span className="text-gradient-indigo">Production Code.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-sm sm:text-lg text-[#8E929F] max-w-2xl mx-auto leading-relaxed"
          >
            Explore Maksvision’s real-world technical workshops across Maharashtra campuses, signed university MoUs, and verified industry internship cohorts.
          </motion.p>

          {/* Quick Jump Navigation Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-2"
          >
            <button
              onClick={() => scrollToSection('event-decks')}
              className="px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#A855F7] hover:bg-[#9333EA] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#A855F7]/30 transition-all flex items-center gap-2"
            >
              <BookOpen size={14} />
              <span>Workshops & Sessions</span>
            </button>
            <button
              onClick={() => scrollToSection('mou-vault')}
              className="px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#0D0E12] hover:bg-white/10 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider border border-white/10 transition-all flex items-center gap-2"
            >
              <Handshake size={14} className="text-emerald-400" />
              <span>MoU Vault (3)</span>
            </button>
            <button
              onClick={() => scrollToSection('internship-terminal')}
              className="px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#0D0E12] hover:bg-white/10 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider border border-white/10 transition-all flex items-center gap-2"
            >
              <Briefcase size={14} className="text-[#A855F7]" />
              <span>Internship Terminal</span>
            </button>
          </motion.div>
        </section>

        {/* Telemetry Metric HUD */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12 lg:mb-16">
          {[
            { label: 'Workshops & Sessions', value: '10+', sub: 'GenAI, RAG, Flutter, Python, SDLC', icon: <Zap size={17} className="text-[#A855F7]" /> },
            { label: 'Signed Institutional MoUs', value: '03', sub: 'Sandip Univ • Kurha • Bodwad', icon: <Handshake size={17} className="text-emerald-400" /> },
            { label: 'Regions Reached', value: '05+', sub: 'Nashik, Shegaon, Kurha, Bodwad, Varangaon', icon: <MapPin size={17} className="text-[#38BDF8]" /> },
            { label: 'Joint Intern Certifications', value: 'LIVE', sub: 'MaksVision × AI Story Software', icon: <Award size={17} className="text-amber-400" /> },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-[#0D0E12] border border-white/10 hover:border-[#A855F7]/40 rounded-2xl p-5 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-xl bg-white/[0.03] border border-white/5 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </span>
                <span className="text-[10px] font-mono text-white/35 uppercase tracking-widest">Verified</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums group-hover:text-[#A855F7] transition-colors">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-white/90 mt-1">{stat.label}</div>
              <div className="text-[11px] text-[#8E929F] mt-0.5 truncate">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* ===================================================================== */}
        {/* ACT I.B: CAMPUS TELEMETRY RADAR (INTERACTIVE NODE CONSTELLATION)      */}
        {/* ===================================================================== */}
        <section className="mb-14 lg:mb-20">
          <div className="bg-[#0D0E12] border border-white/10 rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 relative overflow-hidden shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 lg:mb-6 border-b border-white/5 pb-5">
              <div>
                <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-[#A855F7] uppercase font-semibold flex items-center gap-2">
                  <Compass size={13} />
                  <span>CAMPUS TELEMETRY RADAR // INTERACTIVE FOOTPRINT</span>
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mt-1">
                  Select a Campus Node to Filter Activities
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {radarNodes.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => setSelectedRegion(node.id)}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-all border ${
                      selectedRegion === node.id
                        ? 'bg-[#A855F7] text-white border-[#A855F7] shadow-md shadow-[#A855F7]/30'
                        : 'bg-white/[0.03] text-[#8E929F] border-white/10 hover:text-white'
                    }`}
                  >
                    {node.id === 'All' ? 'ALL NODES' : node.id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
              {/* Left: Constellation Map Visual */}
              <div className="lg:col-span-7 relative h-[230px] sm:h-[290px] lg:h-[320px] rounded-2xl bg-[#050507] border border-white/10 overflow-hidden">
                {/* Subtle Radar Grid */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at center, rgba(168,85,247,0.22) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />

                {/* Radar Concentric Rings + Live Rotating Sweep */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-40 h-40 rounded-full border border-[#A855F7]/20" />
                  <div className="w-72 h-72 rounded-full border border-[#A855F7]/15 absolute" />
                  <div className="w-[420px] h-[420px] rounded-full border border-white/5 absolute" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                    className="w-[460px] h-[460px] rounded-full absolute"
                    style={{
                      background:
                        'conic-gradient(from 0deg, rgba(168,85,247,0.22) 0deg, rgba(168,85,247,0.04) 40deg, transparent 70deg)',
                    }}
                  />
                </div>

                {/* Connecting Telemetry Arcs */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#A855F7" stopOpacity="0.2" />
                      <stop offset="50%" stopColor="#C084FC" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  {/* Nashik (20,62) -> Jalgaon Region (54,34) -> Shegaon (82,48) */}
                  <motion.path
                    d="M 20 62 Q 36 30 54 34"
                    fill="none"
                    stroke="url(#beamGrad)"
                    strokeWidth="0.6"
                    strokeDasharray="2 1.5"
                    animate={{ strokeDashoffset: [0, -14] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                  />
                  <motion.path
                    d="M 54 34 Q 70 28 82 48"
                    fill="none"
                    stroke="url(#beamGrad)"
                    strokeWidth="0.6"
                    strokeDasharray="2 1.5"
                    animate={{ strokeDashoffset: [0, -14] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
                  />
                  <motion.path
                    d="M 20 62 Q 52 78 82 48"
                    fill="none"
                    stroke="rgba(168,85,247,0.3)"
                    strokeWidth="0.45"
                    strokeDasharray="1.5 2"
                    animate={{ strokeDashoffset: [0, 12] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                  />
                </svg>

                {/* Interactive Regional Pin Nodes */}
                {radarNodes
                  .filter((n) => n.id !== 'All')
                  .map((node) => {
                    const isSelected = selectedRegion === node.id || selectedRegion === 'All';
                    const isFocused = selectedRegion === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedRegion(isFocused ? 'All' : node.id)}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-10"
                      >
                        <div className="relative flex flex-col items-center">
                          {/* Ping Pulse Ring */}
                          <span
                            className={`absolute w-10 h-10 -top-2.5 rounded-full transition-opacity ${
                              isFocused
                                ? 'bg-[#A855F7]/30 animate-ping opacity-100'
                                : isSelected
                                ? 'bg-[#A855F7]/15 opacity-70'
                                : 'opacity-0'
                            }`}
                          />
                          {/* Node Dot */}
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                              isFocused
                                ? 'bg-[#A855F7] border-white scale-125 shadow-[0_0_20px_#A855F7]'
                                : isSelected
                                ? 'bg-[#1A0B2E] border-[#A855F7] group-hover:scale-125'
                                : 'bg-[#0D0E12] border-white/30'
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          </div>
                          {/* Label Pill */}
                          <div
                            className={`mt-1.5 sm:mt-2 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[9px] sm:text-[10px] font-mono whitespace-nowrap border backdrop-blur-md transition-all ${
                              isFocused
                                ? 'bg-[#A855F7] text-white border-white/40 font-bold shadow-lg'
                                : 'bg-[#0D0E12]/90 text-white/85 border-white/15 group-hover:border-[#A855F7]'
                            }`}
                          >
                            {node.id} ({node.eventCount})
                          </div>
                        </div>
                      </button>
                    );
                  })}

                <div className="absolute bottom-2.5 left-3 right-3 text-[9px] sm:text-[10px] font-mono text-white/40 truncate">
                  MAHARASHTRA ACADEMIC CORRIDOR // CLICK NODE TO LOCK
                </div>
              </div>

              {/* Right: Locked Node Telemetry Readout */}
              <div className="lg:col-span-5 bg-[#050507] border border-white/10 rounded-2xl p-4 sm:p-6 min-h-0 lg:min-h-[270px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRadar.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-[#A855F7] font-semibold flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
                        {activeRadar.code}
                      </span>
                      <span className="text-[11px] font-mono text-white/45">{activeRadar.coords}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white">{activeRadar.label}</h3>
                    <p className="text-xs text-[#8E929F] leading-relaxed">{activeRadar.highlight}</p>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-lg font-extrabold font-mono text-[#A855F7]">{activeRadar.eventCount}</div>
                        <div className="text-[11px] text-[#8E929F]">Workshops / Sessions</div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-lg font-extrabold font-mono text-emerald-400">{activeRadar.mouCount}</div>
                        <div className="text-[11px] text-[#8E929F]">Signed MoUs</div>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-white/5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
                        Active Campuses &amp; Institutions:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeRadar.institutions.map((inst) => (
                          <span
                            key={inst}
                            className="text-[11px] px-2.5 py-1 rounded-md bg-[#A855F7]/10 text-white/90 border border-[#A855F7]/25"
                          >
                            {inst}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* ACT II: 3D FANNED EVENT DECKS (WORKSHOPS, LECTURES & INDUCTIONS)      */}
        {/* ===================================================================== */}
        <section id="event-decks" className="mb-16 lg:mb-24 space-y-6 lg:space-y-8 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5 lg:pb-6">
            <div>
              <span className="text-[11px] font-mono tracking-widest text-[#A855F7] uppercase font-semibold">
                DECKS://WORKSHOPS & GUEST LECTURES
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-1">
                Hands-On Sessions & Campus Events
              </h2>
              <p className="text-xs sm:text-sm text-[#8E929F] mt-1">
                Tap any card to open live session slides &amp; classroom photos.
              </p>
            </div>

            {/* Domain & Region Filter Controls */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {selectedRegion !== 'All' && (
                <button
                  onClick={() => setSelectedRegion('All')}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#A855F7]/20 text-[#A855F7] border border-[#A855F7]/40 flex items-center gap-1"
                >
                  <span>Region: {selectedRegion}</span>
                  <X size={12} />
                </button>
              )}
              {domains.map((dom) => (
                <button
                  key={dom}
                  onClick={() => setSelectedDomain(dom)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedDomain === dom
                      ? 'bg-white/15 text-[#A855F7] font-semibold border border-[#A855F7]/50'
                      : 'bg-white/[0.03] text-[#8E929F] hover:text-white border border-transparent'
                  }`}
                >
                  {dom}
                </button>
              ))}
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="bg-[#0D0E12] border border-white/10 rounded-3xl p-12 text-center space-y-3">
              <p className="text-sm text-[#8E929F]">
                No sessions match <span className="text-white font-semibold">{selectedDomain}</span> in{' '}
                <span className="text-white font-semibold">{selectedRegion}</span>.
              </p>
              <button
                onClick={() => {
                  setSelectedDomain('All');
                  setSelectedRegion('All');
                }}
                className="btn-editorial px-5 py-2 bg-[#A855F7] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-2">
              <AnimatePresence mode="popLayout">
                {filteredEvents.map((ev, idx) => (
                  <motion.div
                    layout
                    key={ev.id}
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => openRetrospective(ev)}
                    className="group cursor-pointer flex flex-col justify-between bg-[#0D0E12] border border-white/10 hover:border-[#A855F7]/50 rounded-2xl lg:rounded-3xl p-4 sm:p-5 transition-colors duration-300 shadow-xl"
                  >
                  <div>
                    {/* 3D Fanned Photo Stack */}
                    <div className="relative h-52 sm:h-60 lg:h-64 mb-4 sm:mb-5 flex items-center justify-center">
                      {/* Back Card Left */}
                      {ev.photos.length > 1 && (
                        <div className="absolute inset-x-4 top-2 bottom-2 rounded-2xl overflow-hidden border border-white/10 bg-[#14151c] -rotate-3 group-hover:-rotate-6 group-hover:-translate-x-3 transition-all duration-300 opacity-50">
                          <img
                            src={ev.photos[1].src}
                            alt=""
                            loading="lazy"
                            className="w-full h-full object-cover opacity-60"
                          />
                        </div>
                      )}
                      {/* Back Card Right */}
                      {ev.photos.length > 2 && (
                        <div className="absolute inset-x-4 top-2 bottom-2 rounded-2xl overflow-hidden border border-white/10 bg-[#14151c] rotate-3 group-hover:rotate-6 group-hover:translate-x-3 transition-all duration-300 opacity-50">
                          <img
                            src={ev.photos[2].src}
                            alt=""
                            loading="lazy"
                            className="w-full h-full object-cover opacity-60"
                          />
                        </div>
                      )}

                      {/* Top Cover Photo / Poster */}
                      <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/15 group-hover:border-[#A855F7]/60 bg-[#050507] shadow-2xl transition-all duration-300">
                        <img
                          src={ev.coverImage}
                          alt={ev.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                        {/* Top Pills */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-[#050507]/85 text-[#A855F7] border border-[#A855F7]/40 backdrop-blur-md">
                            {ev.type}
                          </span>
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#050507]/85 text-white/90 border border-white/15 backdrop-blur-md flex items-center gap-1">
                            <Images size={11} className="text-[#A855F7]" />
                            {ev.photos.length} {ev.photos.length === 1 ? 'Photo' : 'Photos'}
                          </span>
                        </div>

                        {/* Bottom Date Overlay */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white/90">
                          <span className="flex items-center gap-1 bg-black/70 px-2 py-0.5 rounded backdrop-blur-sm">
                            <Calendar size={11} className="text-[#A855F7]" />
                            {ev.date}
                          </span>
                          <span className="bg-black/70 px-2 py-0.5 rounded text-white/75 backdrop-blur-sm">
                            {ev.domain}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Text Content */}
                    <div className="space-y-2.5 px-1">
                      <h3 className="text-lg font-bold text-white group-hover:text-[#A855F7] transition-colors leading-snug">
                        {ev.title}
                      </h3>
                      <div className="flex items-start gap-2 text-xs text-white/85 font-medium">
                        <Building2 size={14} className="text-[#A855F7] shrink-0 mt-0.5" />
                        <span>{ev.college}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#8E929F]">
                        <MapPin size={12} />
                        <span>{ev.city}</span>
                        <span>•</span>
                        <span>{ev.audience}</span>
                      </div>
                      <p className="text-xs text-[#8E929F] leading-relaxed line-clamp-2 pt-1">
                        {ev.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between px-1">
                    <div className="flex flex-wrap gap-1.5">
                      {ev.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#8E929F] border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#A855F7] group-hover:translate-x-1 transition-transform shrink-0 ml-2">
                      <span>Inspect</span>
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        {/* ===================================================================== */}
        {/* ACT III: HOLOGRAPHIC MoU VAULT (3 VERIFIED ACCORDS)                   */}
        {/* ===================================================================== */}
        <section id="mou-vault" className="mb-16 lg:mb-24 space-y-6 lg:space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5 lg:pb-6">
            <div>
              <span className="text-[11px] font-mono tracking-widest text-emerald-400 uppercase font-semibold flex items-center gap-2">
                <ShieldCheck size={14} />
                <span>VAULT://SIGNED ACADEMIC MOUs</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-1">
                Holographic MoU Partnership Vault
              </h2>
              <p className="text-xs sm:text-sm text-[#8E929F] mt-1">
                Formal Memorandums of Understanding signed between MaksVision Edutech & IT Services and partner institutions.
              </p>
            </div>

            <button
              onClick={() => setShowMoUModal(true)}
              className="btn-editorial w-full sm:w-auto justify-center px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 shrink-0"
            >
              <Handshake size={14} />
              <span>Request Institutional MoU</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {mouRecords.map((mou, idx) => (
              <motion.div
                key={mou.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-2xl lg:rounded-3xl p-[1px] bg-gradient-to-br from-white/15 via-emerald-500/20 to-[#A855F7]/25 hover:from-emerald-400 hover:via-[#A855F7] hover:to-emerald-400 transition-all duration-500 shadow-2xl ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="bg-[#0D0E12] rounded-[15px] lg:rounded-[23px] p-4 sm:p-5 h-full flex flex-col justify-between space-y-4 lg:space-y-5">
                  <div className="space-y-4">
                    {/* Holographic Badge Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-2.5 py-1 rounded-md tracking-wider">
                        {mou.tier}
                      </span>
                      <span className="text-[11px] font-mono text-white/50">{mou.date}</span>
                    </div>

                    {/* Handover Photo with Laser Scan Effect on Hover */}
                    <div
                      onClick={() =>
                        setLightboxPhoto({
                          src: mou.image,
                          caption: `MoU Signing — ${mou.college} (${mou.branchOrDetails})`,
                        })
                      }
                      className="relative h-48 sm:h-52 lg:h-56 rounded-xl lg:rounded-2xl overflow-hidden border border-white/10 cursor-pointer group/img bg-[#050507]"
                    >
                      <img
                        src={mou.image}
                        alt={mou.college}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-0 group-hover/img:opacity-90 group-hover/img:translate-y-52 -translate-y-2 transition-all duration-1000 ease-in-out pointer-events-none shadow-[0_0_12px_#34d399]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/70 text-[10px] font-mono text-white/90 border border-white/15 backdrop-blur-sm">
                        Click to Enlarge ↗
                      </span>
                    </div>

                    {/* Institution Info */}
                    <div>
                      <h3 className="text-xl font-extrabold text-white group-hover:text-emerald-300 transition-colors">
                        {mou.college}
                      </h3>
                      <p className="text-xs font-medium text-[#A855F7] mt-0.5">{mou.branchOrDetails}</p>
                      <p className="text-[11px] text-[#8E929F] flex items-center gap-1 mt-1">
                        <MapPin size={11} /> {mou.city}
                      </p>
                    </div>

                    <p className="text-xs text-[#8E929F] leading-relaxed">{mou.summary}</p>
                  </div>

                  {/* Scope Pillars */}
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    {mou.pillars.map((p, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-white/85">
                        <CheckCircle2 size={13} className="text-emerald-400 mt-0.5 shrink-0" />
                        <span className="leading-snug">{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* ACT IV: NEXTGEN INTERNSHIP TERMINAL & VERIFIED ALUMNI SPOTLIGHT       */}
        {/* ===================================================================== */}
        <section id="internship-terminal" className="mb-16 lg:mb-24 space-y-8 lg:space-y-10 scroll-mt-24">
          {/* Terminal Banner + Verified Certificate Photo */}
          <div className="bg-[#0D0E12] border border-white/10 rounded-2xl lg:rounded-3xl p-5 sm:p-8 lg:p-10 relative overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left: Terminal Pipeline */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#A855F7] font-semibold flex items-center gap-2">
                  <Terminal size={14} />
                  <span>PIPELINE://MAKSVISION-INTERNSHIPS</span>
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                  Real Sprints. Real Mentors.{' '}
                  <span className="text-gradient-indigo">Verified Certification.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed">
                  Interns work directly alongside MaksVision leadership and partner firms like <span className="text-white font-semibold">AI Story Software Pvt. Ltd.</span> — shipping production repositories, passing strict code reviews, and earning verified internship completion credentials.
                </p>

                {/* Terminal 4-Stage Live Pipeline */}
                <div className="bg-[#050507] border border-white/10 rounded-2xl p-3.5 sm:p-4 font-mono text-xs space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/5 text-[10px] text-white/40">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70 shrink-0" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 shrink-0" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 shrink-0" />
                      <span className="ml-1.5 sm:ml-2 flex items-center gap-1 truncate">
                        maksvision-cohort-pipeline.sh
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 0.9, repeat: Infinity }}
                          className="inline-block w-1.5 h-3 bg-[#A855F7] ml-0.5 shrink-0"
                        />
                      </span>
                    </div>
                    <span className="text-emerald-400 shrink-0">RUNNING STAGE 0{activeStage + 1}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                    {[
                      { step: '01. APPLY', label: 'Portfolio & Git' },
                      { step: '02. SPRINT', label: '48h Architecture' },
                      { step: '03. SHIP', label: 'Live Client PRs' },
                      { step: '04. GRADUATE', label: 'Cert & PPO Track' },
                    ].map((stage, idx) => {
                      const isActive = activeStage === idx;
                      return (
                        <motion.div
                          key={stage.step}
                          animate={{
                            scale: isActive ? 1.03 : 1,
                            borderColor: isActive ? 'rgba(168, 85, 247, 0.9)' : 'rgba(168, 85, 247, 0.22)',
                          }}
                          transition={{ duration: 0.25 }}
                          className={`p-2.5 rounded-xl border transition-colors ${
                            isActive
                              ? 'bg-[#A855F7]/15 shadow-[0_0_16px_rgba(168,85,247,0.28)]'
                              : 'bg-white/[0.03]'
                          }`}
                        >
                          <div className="text-[#A855F7] font-bold text-[11px] flex items-center justify-between">
                            <span>{stage.step}</span>
                            {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                          </div>
                          <div className="text-white/80 text-[10px] mt-0.5">{stage.label}</div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap gap-3">
                  <button
                    onClick={() => setShowApplyModal(true)}
                    className="btn-editorial w-full sm:w-auto justify-center px-6 py-3 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#A855F7]/30 transition-all flex items-center gap-2"
                  >
                    <span>Apply for Next Cohort</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>

              {/* Right: Verified Cohort Certificate Proof Card */}
              <div className="lg:col-span-5">
                <div className="bg-[#050507] border border-[#A855F7]/35 rounded-2xl p-4 space-y-3 shadow-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="text-[#A855F7] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Award size={12} /> Verified Intern Cohort
                    </span>
                    <span className="text-white/50">MaksVision × AI Story Software</span>
                  </div>

                  <div
                    onClick={() =>
                      setLightboxPhoto({
                        src: '/activities/internships/certificates.jpg',
                        caption:
                          'Internship Completion Certificate Distribution — MaksVision Edutech & AI Story Software Pvt. Ltd. (Khushi Amle, Prajakta Sadgar, Nitin Panzade)',
                      })
                    }
                    className="relative h-48 sm:h-56 lg:h-60 rounded-xl overflow-hidden border border-white/10 cursor-pointer group"
                  >
                    <img
                      src="/activities/internships/certificates.jpg"
                      alt="Internship Completion Certificate Distribution"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-[11px] font-mono text-white/95 flex items-center justify-between">
                      <span>Certificate Distribution Ceremony</span>
                      <span className="text-[#A855F7]">View ↗</span>
                    </span>
                  </div>

                  <p className="text-xs text-[#8E929F] leading-relaxed">
                    Awarding joint <strong className="text-white">Internship Completion Certificates</strong> to cohort engineers{' '}
                    <span className="text-white/90">Khushi Amle</span>, <span className="text-white/90">Prajakta Sadgar</span> &{' '}
                    <span className="text-white/90">Nitin Panzade</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Engineering Internship Tracks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internshipTracks.map((track, idx) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-[#0D0E12] border border-white/10 hover:border-[#A855F7]/45 rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/[0.04] text-[#A855F7] border border-[#A855F7]/25 font-semibold">
                      {track.department}
                    </span>
                    <span className="text-[11px] font-mono text-white/60 flex items-center gap-1">
                      <Clock size={11} /> {track.duration}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{track.role}</h3>
                    <p className="text-[11px] text-emerald-400 font-mono mt-1">{track.partnerNote} • {track.mode}</p>
                  </div>

                  <div className="space-y-1.5">
                    {track.deliverables.map((d, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-white/80">
                        <CheckCircle2 size={13} className="text-[#A855F7] mt-0.5 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {track.skills.map((sk) => (
                      <span
                        key={sk}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-[#8E929F] border border-white/5"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-white/50">B.E / B.Tech / BCA / MCA</span>
                  <button
                    onClick={() => {
                      setInternForm((prev) => ({ ...prev, track: track.role }));
                      setShowApplyModal(true);
                    }}
                    className="btn-editorial px-4 py-2 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1"
                  >
                    <span>Apply Track</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* ACT V: DUAL-TRACK KINETIC PHOTO MARQUEE (LIVE ENERGY STRIP)           */}
        {/* ===================================================================== */}
        <section className="mb-14 lg:mb-20 space-y-5 lg:space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#A855F7] font-semibold">
              ARCHIVE://LIVE MOMENTS FEED
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Across Auditoriums, Labs & Stages</h2>
            <p className="text-xs text-[#8E929F]">
              Tap any photo to inspect full-size.
            </p>
          </div>

          <div className="marquee-group space-y-3 sm:space-y-4 overflow-hidden py-3 -mx-4 sm:-mx-6 lg:-mx-10 marquee-mask">
            {/* Row 1: Scrolls Left */}
            <div className="animate-marquee-left gap-3 sm:gap-4">
              {[...marqueeTopRow, ...marqueeTopRow].map((item, idx) => (
                <div
                  key={`top-${idx}`}
                  onClick={() => setLightboxPhoto(item)}
                  className="relative w-52 h-32 sm:w-64 sm:h-40 lg:w-72 lg:h-44 rounded-xl lg:rounded-2xl overflow-hidden border border-white/10 hover:border-[#A855F7] bg-[#0D0E12] shrink-0 cursor-pointer group transition-all"
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 text-[10px] lg:text-[11px] font-mono text-white truncate">
                    {item.caption}
                  </span>
                </div>
              ))}
            </div>

            {/* Row 2: Scrolls Right */}
            <div className="animate-marquee-right gap-3 sm:gap-4">
              {[...marqueeBottomRow, ...marqueeBottomRow].map((item, idx) => (
                <div
                  key={`bot-${idx}`}
                  onClick={() => setLightboxPhoto(item)}
                  className="relative w-52 h-32 sm:w-64 sm:h-40 lg:w-72 lg:h-44 rounded-xl lg:rounded-2xl overflow-hidden border border-white/10 hover:border-[#A855F7] bg-[#0D0E12] shrink-0 cursor-pointer group transition-all"
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 text-[10px] lg:text-[11px] font-mono text-white truncate">
                    {item.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================== */}
        {/* FINAL CTA BANNER (CAMPUS OBSIDIAN × EMERALD GRID SURFACE)             */}
        {/* ===================================================================== */}
        <div className="rounded-2xl lg:rounded-3xl p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#071311] via-[#0A0E14] to-[#080B10] border border-emerald-500/25 text-center relative overflow-hidden shadow-2xl">
          {/* Subtle architectural grid & emerald/cyan radial accents */}
          <div
            className="absolute inset-0 opacity-[0.14] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] sm:w-[460px] lg:w-[520px] h-52 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 right-10 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4 lg:space-y-5">
            <span className="text-[11px] font-mono tracking-widest text-emerald-400 uppercase font-bold block">
              INVITE MAKSVISION TO YOUR CAMPUS
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Host a Workshop or Sign an{' '}
              <span className="bg-gradient-to-r from-white via-emerald-300 to-teal-400 bg-clip-text text-transparent">
                Academic MoU.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8E929F] max-w-xl mx-auto leading-relaxed">
              Bring industry-led Generative AI bootcamps, RAG guest lectures, Flutter labs, or structured internship tracks directly to your engineering institution.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={() => setShowMoUModal(true)}
                className="btn-editorial w-full sm:w-auto justify-center px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold uppercase tracking-wider shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 flex items-center gap-2"
              >
                <Handshake size={14} />
                <span>Request MoU / Workshop</span>
              </button>
              <button
                onClick={() => setShowApplyModal(true)}
                className="btn-editorial w-full sm:w-auto justify-center px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/15 transition-all flex items-center gap-2"
              >
                <Briefcase size={14} />
                <span>Apply for Internship</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================================= */}
      {/* MODAL 1: MISSION RETROSPECTIVE GALLERY (FOR ANY CLICKED EVENT DECK)     */}
      {/* ======================================================================= */}
      <AnimatePresence>
        {activeEvent && (
          <div
            onClick={() => setActiveEvent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="bg-[#0D0E12] border border-white/20 rounded-3xl p-5 sm:p-8 max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative space-y-6"
            >
              <button
                onClick={() => setActiveEvent(null)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white/75 hover:text-white transition-colors z-10"
              >
                <X size={18} />
              </button>

              {/* Header */}
              <div className="space-y-1.5 pr-10">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#A855F7]">
                  <span className="px-2.5 py-0.5 rounded bg-[#A855F7]/15 border border-[#A855F7]/30 font-bold uppercase">
                    {activeEvent.type}
                  </span>
                  <span>•</span>
                  <span>{activeEvent.date}</span>
                  <span>•</span>
                  <span>{activeEvent.domain}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{activeEvent.title}</h3>
                <p className="text-xs text-[#8E929F] flex flex-wrap items-center gap-2">
                  <span className="text-white/90 font-semibold flex items-center gap-1">
                    <Building2 size={13} className="text-[#A855F7]" /> {activeEvent.college}
                  </span>
                  <span>— {activeEvent.city}</span>
                </p>
              </div>

              {/* Main Swipeable Photo Viewer */}
              <div className="space-y-3">
                <div className="relative h-56 sm:h-72 lg:h-[420px] rounded-2xl overflow-hidden bg-[#050507] border border-white/10 flex items-center justify-center">
                  <img
                    src={activeEvent.photos[activePhotoIdx].src}
                    alt={activeEvent.photos[activePhotoIdx].caption}
                    className="max-h-full max-w-full object-contain"
                  />

                  {activeEvent.photos.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setActivePhotoIdx(
                            (activePhotoIdx - 1 + activeEvent.photos.length) % activeEvent.photos.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-black/70 hover:bg-[#A855F7] text-white border border-white/15 transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        onClick={() => setActivePhotoIdx((activePhotoIdx + 1) % activeEvent.photos.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-black/70 hover:bg-[#A855F7] text-white border border-white/15 transition-colors"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption + Counter */}
                <div className="flex items-center justify-between gap-4 px-1">
                  <p className="text-xs text-white/90 font-medium">
                    {activeEvent.photos[activePhotoIdx].caption}
                  </p>
                  <span className="text-xs font-mono text-[#A855F7] shrink-0">
                    {activePhotoIdx + 1} / {activeEvent.photos.length}
                  </span>
                </div>

                {/* Thumbnail Strip */}
                {activeEvent.photos.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {activeEvent.photos.map((ph, idx) => (
                      <button
                        key={ph.src}
                        onClick={() => setActivePhotoIdx(idx)}
                        className={`w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                          idx === activePhotoIdx
                            ? 'border-[#A855F7] scale-105'
                            : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={ph.src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Event Metadata Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/10">
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-1">
                      Resource Speakers
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeEvent.speakers.map((sp) => (
                        <span
                          key={sp}
                          className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] text-white border border-white/10 flex items-center gap-1.5"
                        >
                          <Mic2 size={12} className="text-[#A855F7]" /> {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                  {activeEvent.coordinators && (
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-1">
                        Faculty & Organizers
                      </span>
                      <p className="text-xs text-[#8E929F]">{activeEvent.coordinators}</p>
                    </div>
                  )}
                  <p className="text-xs text-[#8E929F] leading-relaxed">{activeEvent.description}</p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
                    Key Learning Outcomes
                  </span>
                  <div className="space-y-2">
                    {activeEvent.outcomes.map((o, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-white/90">
                        <CheckCircle2 size={13} className="text-[#A855F7] mt-0.5 shrink-0" />
                        <span>{o}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeEvent.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#A855F7]/10 text-[#A855F7] border border-[#A855F7]/25"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================================= */}
      {/* MODAL 2: STANDALONE PHOTO LIGHTBOX (MARQUEE / MOU / CERTIFICATE)        */}
      {/* ======================================================================= */}
      <AnimatePresence>
        {lightboxPhoto && (
          <div
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0D0E12] border border-white/20 rounded-3xl p-4 sm:p-6 max-w-4xl w-full space-y-4 relative shadow-2xl"
            >
              <button
                onClick={() => setLightboxPhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-black/70 hover:bg-[#A855F7] text-white transition-colors z-10"
              >
                <X size={18} />
              </button>
              <div className="h-[50vh] sm:h-[65vh] rounded-2xl overflow-hidden bg-[#050507] flex items-center justify-center">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.caption}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <p className="text-xs sm:text-sm font-mono text-center text-white/90">{lightboxPhoto.caption}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================================= */}
      {/* MODAL 3: INTERNSHIP APPLICATION FORM                                    */}
      {/* ======================================================================= */}
      <AnimatePresence>
        {showApplyModal && (
          <div
            onClick={() => setShowApplyModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0D0E12] border border-white/20 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl relative"
            >
              <button
                onClick={() => setShowApplyModal(false)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#A855F7] font-semibold">
                  Maksvision NextGen Cohort
                </span>
                <h3 className="text-2xl font-bold text-white">Apply for Student Internship</h3>
                <p className="text-xs text-[#8E929F]">
                  Submit your GitHub/portfolio details. Shortlisted students receive architecture sprint instructions within 48 hours.
                </p>
              </div>

              {appliedSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-white">Application Submitted!</h4>
                  <p className="text-xs text-[#8E929F] max-w-sm mx-auto">
                    Thank you, {internForm.name}. Our engineering team will review your portfolio and reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={internForm.name}
                      onChange={(e) => setInternForm({ ...internForm, name: e.target.value })}
                      placeholder="Full Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                    />
                    <input
                      type="email"
                      required
                      value={internForm.email}
                      onChange={(e) => setInternForm({ ...internForm, email: e.target.value })}
                      placeholder="Email Address *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      required
                      value={internForm.phone}
                      onChange={(e) => setInternForm({ ...internForm, phone: e.target.value })}
                      placeholder="Phone / WhatsApp *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                    />
                    <input
                      type="text"
                      required
                      value={internForm.college}
                      onChange={(e) => setInternForm({ ...internForm, college: e.target.value })}
                      placeholder="College / University *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={internForm.track}
                      onChange={(e) => setInternForm({ ...internForm, track: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#161720] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                    >
                      {internshipTracks.map((t) => (
                        <option key={t.id} value={t.role}>
                          {t.role}
                        </option>
                      ))}
                    </select>
                    <select
                      value={internForm.gradYear}
                      onChange={(e) => setInternForm({ ...internForm, gradYear: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#161720] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                    >
                      <option value="2026">2026 Batch</option>
                      <option value="2027">2027 Batch</option>
                      <option value="2028">2028 Batch</option>
                      <option value="Graduate">Recent Graduate</option>
                    </select>
                  </div>
                  <input
                    type="url"
                    required
                    value={internForm.portfolio}
                    onChange={(e) => setInternForm({ ...internForm, portfolio: e.target.value })}
                    placeholder="GitHub / LinkedIn / Portfolio URL *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                  />
                  <button
                    type="submit"
                    className="btn-editorial w-full py-3 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#A855F7]/30 transition-all"
                  >
                    Submit Application ↗
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================================= */}
      {/* MODAL 4: INSTITUTIONAL MoU / WORKSHOP REQUEST                           */}
      {/* ======================================================================= */}
      <AnimatePresence>
        {showMoUModal && (
          <div
            onClick={() => setShowMoUModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0D0E12] border border-white/20 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl relative"
            >
              <button
                onClick={() => setShowMoUModal(false)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5">
                  <Handshake size={14} /> Academic Partnership Desk
                </span>
                <h3 className="text-2xl font-bold text-white">University MoU & Workshop Inquiry</h3>
                <p className="text-xs text-[#8E929F]">
                  For Principals, HoDs, TPOs, and Student Technical Chapters (CSESA / IEEE / CSI) inviting Maksvision to campus.
                </p>
              </div>

              {mouSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-white">Inquiry Logged!</h4>
                  <p className="text-xs text-[#8E929F] max-w-sm mx-auto">
                    Thank you, {mouForm.contactPerson}. Our Academic Partnerships team will reach out within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleMoUSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    value={mouForm.collegeName}
                    onChange={(e) => setMouForm({ ...mouForm, collegeName: e.target.value })}
                    placeholder="Institution / College Name *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-400"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={mouForm.contactPerson}
                      onChange={(e) => setMouForm({ ...mouForm, contactPerson: e.target.value })}
                      placeholder="Contact Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-400"
                    />
                    <input
                      type="text"
                      required
                      value={mouForm.designation}
                      onChange={(e) => setMouForm({ ...mouForm, designation: e.target.value })}
                      placeholder="Designation (HoD / TPO / Coordinator) *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={mouForm.email}
                      onChange={(e) => setMouForm({ ...mouForm, email: e.target.value })}
                      placeholder="Official Email *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-400"
                    />
                    <input
                      type="tel"
                      required
                      value={mouForm.phone}
                      onChange={(e) => setMouForm({ ...mouForm, phone: e.target.value })}
                      placeholder="Phone Number *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={mouForm.message}
                    onChange={(e) => setMouForm({ ...mouForm, message: e.target.value })}
                    placeholder="Preferred workshop domain (GenAI / RAG / Flutter / Python / IoT) or MoU scope..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-400 resize-none"
                  />
                  <button
                    type="submit"
                    className="btn-editorial w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
                  >
                    Send Collaboration Request ↗
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Activities;
