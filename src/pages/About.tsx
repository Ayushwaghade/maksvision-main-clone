import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Layers,
  Terminal,
  Sparkles,
  CheckCircle2,
  GitBranch,
  Rocket,
  Code2,
  Compass,
  Zap,
  Globe2,
  RefreshCw,
} from 'lucide-react';

type EngineKey = 'studio' | 'edutech';
type StackDomain = 'AI & Vision' | 'Frontend & 3D' | 'Mobile & Cloud' | 'IoT & Systems';

export const About: React.FC = () => {
  const [activeEngine, setActiveEngine] = useState<EngineKey>('studio');
  const [activePlaybookStep, setActivePlaybookStep] = useState(0);
  const [selectedStackDomain, setSelectedStackDomain] = useState<StackDomain>('AI & Vision');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Gentle auto-cycle for Requirement-to-Release playbook unless user clicks manually
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePlaybookStep((prev) => (prev + 1) % 4);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const valuePillars = [
    {
      title: 'Design-First Innovation',
      desc: 'Form follows purpose. We construct intuitive, high-craft digital products where aesthetics and system ergonomics coexist harmoniously.',
      badge: 'PILLAR://01',
    },
    {
      title: 'Engineering Excellence',
      desc: 'Zero tolerance for brittle code. We engineer modular, type-safe full-stack systems built for sub-second speeds and fault-tolerant scalability.',
      badge: 'PILLAR://02',
    },
    {
      title: 'Real-World Impact',
      desc: 'Innovation is measured by results: accelerated student engineering readiness, operational automation, and verifiable software reliability.',
      badge: 'PILLAR://03',
    },
  ];

  const milestones = [
    {
      phase: 'PHASE 01 • JUL 2025',
      title: 'Foundations, Python Outreach & Capstone Mentorship',
      desc: 'Launched grassroots Python programming workshops at Mahatma Gandhi Vidyalaya & Jr. College, Varangaon alongside mentor-guided academic software builds across Jalgaon & Nashik.',
      tags: ['Varangaon Python Workshop', 'Smart Bus & Fleet Capstone', 'School Tech Lab'],
    },
    {
      phase: 'PHASE 02 • EARLY 2026',
      title: 'Institutional MoUs & Campus Engineering Series',
      desc: 'Signed formal Memorandums of Understanding with ACS College Kurha Kakoda and ACS Bodwad, delivering hands-on Flutter bootcamps, SDLC sessions, and Beyond Coding talks.',
      tags: ['ACS Kurha & Bodwad MoUs', 'Wings of Flutter', 'Requirement to Release'],
    },
    {
      phase: 'PHASE 03 • MID–LATE 2026',
      title: 'Generative AI Bootcamps, RAG Systems & Joint Internships',
      desc: 'Scaled to parallel two-day GenAI & RAG workshops at SITRC Nashik, signed an MoU with Sandip University (AI&DS), led a CSESA RAG guest lecture at STC Shegaon, and awarded joint internship certifications with AI Story Software Pvt. Ltd.',
      tags: ['SITRC Nashik GenAI & RAG', 'Sandip AI&DS MoU', 'STC Shegaon', 'Internship Cohorts'],
    },
    {
      phase: 'PHASE 04 • ONWARD',
      title: '3D Web Systems, Applied AI & Multi-Campus Centers',
      desc: 'Expanding commercial AI/WebGL/IoT engineering delivery while scaling long-term industry-academia partnerships and R&D incubators across Maharashtra.',
      tags: ['Enterprise RAG', 'WebGL Shaders', 'Campus Innovation Hubs'],
    },
  ];

  const playbookSteps = [
    {
      num: '01',
      label: 'Requirement & Scope',
      cmd: 'maksvision init --discover-constraints',
      summary:
        'Deconstruct business bottlenecks, user journeys, and technical constraints before writing a single line of application code.',
      outputs: [
        'System requirement blueprint & data-flow mapping',
        'Risk & feasibility audit (API latency, hardware limits, scale)',
        'Clear sprint milestones with measurable acceptance criteria',
      ],
    },
    {
      num: '02',
      label: 'Architecture & Prototype',
      cmd: 'maksvision architect --schema --webgl',
      summary:
        'Design type-safe database schemas, modular API boundaries, and interactive UI/3D prototypes validated early with stakeholders.',
      outputs: [
        'Modular TypeScript / Python service architecture',
        'Interactive UI design tokens & Three.js motion choreography',
        'Vector index & LLM retrieval design (for AI pipelines)',
      ],
    },
    {
      num: '03',
      label: 'Sprint Build & Code Audit',
      cmd: 'maksvision build --strict-tsc --review',
      summary:
        'Rapid iterative implementation backed by strict type safety, performance profiling, and real peer code reviews.',
      outputs: [
        'Clean, well-documented PRs with zero linter or type warnings',
        'End-to-end integration across frontend, mobile, backend & IoT',
        'Automated build checks and stress validation',
      ],
    },
    {
      num: '04',
      label: 'Release & Telemetry',
      cmd: 'maksvision deploy --prod --verify',
      summary:
        'Zero-drama production launches paired with documentation, live health verification, and long-term capability handoff.',
      outputs: [
        'Optimized production bundle & responsive 60fps UX',
        'Complete developer handoff & architectural runbooks',
        'Post-launch iteration and feature telemetry',
      ],
    },
  ];

  const stackCategories: Record<
    StackDomain,
    { desc: string; tools: { name: string; role: string }[] }
  > = {
    'AI & Vision': {
      desc: 'Applied machine learning, retrieval-augmented generation, and computer vision inspection pipelines.',
      tools: [
        { name: 'Python', role: 'Core AI, Scripting & ML Pipelines' },
        { name: 'Gemini API & LLMs', role: 'Generative AI & Tool Calling' },
        { name: 'RAG & Vector Stores', role: 'Chunking, Embeddings & Retrieval' },
        { name: 'OpenCV & Vision ML', role: 'Grain Quality & Signature Analysis' },
      ],
    },
    'Frontend & 3D': {
      desc: 'High-craft interactive web interfaces combining crisp React engineering with GPU-accelerated Three.js visuals.',
      tools: [
        { name: 'React & TypeScript', role: 'Type-Safe Component Systems' },
        { name: 'Three.js & GLSL', role: '6,200-Particle Morphing & Shaders' },
        { name: 'Tailwind CSS v4', role: 'Precision Dark-Luxury UI Tokens' },
        { name: 'Framer Motion', role: 'Physics-Driven Micro-Interactions' },
      ],
    },
    'Mobile & Cloud': {
      desc: 'Cross-platform mobile apps, synchronization services, and full-stack cloud portals.',
      tools: [
        { name: 'Flutter & Dart', role: 'Cross-Platform Android/iOS UI' },
        { name: 'Node.js & Express', role: 'REST APIs & Real-Time Sync' },
        { name: 'FastAPI', role: 'High-Throughput Python Services' },
        { name: 'MongoDB & PostgreSQL', role: 'Structured & Document Persistence' },
      ],
    },
    'IoT & Systems': {
      desc: 'Embedded hardware synchronization, telemetry brokers, and connected sensor dashboards.',
      tools: [
        { name: 'ESP32 & Embedded C++', role: 'Edge Hardware Firmware' },
        { name: 'MQTT & WebSockets', role: 'Low-Latency Device Telemetry' },
        { name: 'Docker & Linux', role: 'Containerized Cloud Workloads' },
        { name: 'Leaflet & Live Maps', role: 'GPS Transit & Fleet Tracking' },
      ],
    },
  };

  const coreBeliefs = [
    {
      id: '01',
      title: 'Design first, always.',
      detail: 'Every product begins with empathy, intentional storytelling, and rigorous user-journey mapping.',
    },
    {
      id: '02',
      title: 'Technology should amplify humans, not replace them.',
      detail: 'Our software and EdTech programs are designed to empower students and operators with greater agency.',
    },
    {
      id: '03',
      title: 'Innovation is only meaningful when it drives impact.',
      detail: 'We build for tangible, measurable outcomes — not vanity metrics or fleeting design fads.',
    },
    {
      id: '04',
      title: 'We move fast — but never at the cost of quality or integrity.',
      detail: 'Rapid iteration is built upon clean architecture, strict code audits, and uncompromising honesty.',
    },
  ];

  const engines = {
    studio: {
      code: 'WING_01 // ENGINEERING STUDIO',
      title: 'Custom AI, 3D WebGL & Full-Stack Systems',
      summary:
        'We architect production software — from computer vision & RAG pipelines to real-time fleet tracking, mobile telemetry sync, and GPU-accelerated 3D web platforms.',
      bullets: [
        'Custom 3D interactive brand & product experiences',
        'Applied AI prototypes, RAG knowledge retrieval & Python APIs',
        'Cross-platform web, Flutter mobile & connected IoT dashboards',
      ],
      ctaLabel: 'Explore Selected Builds',
      ctaPath: '/ourwork',
      accent: 'text-[#A855F7]',
      border: 'border-[#A855F7]/50',
      glow: 'from-[#A855F7]/20 via-[#7E22CE]/10 to-transparent',
    },
    edutech: {
      code: 'WING_02 // EDUTECH & CAMPUS LAB',
      title: 'Workshops, University MoUs & Real Internships',
      summary:
        'We partner directly with universities, engineering departments, and junior colleges to deliver hands-on bootcamps and real repository internship cohorts.',
      bullets: [
        '2-day GenAI, RAG, Flutter & Python live-coding workshops',
        'Signed MoUs with Sandip Univ (AI&DS), ACS Kurha Kakoda & ACS Bodwad',
        'Joint certified internships alongside AI Story Software Pvt. Ltd.',
      ],
      ctaLabel: 'Explore Campus Activities',
      ctaPath: '/activities',
      accent: 'text-emerald-400',
      border: 'border-emerald-400/50',
      glow: 'from-emerald-500/20 via-teal-600/10 to-transparent',
    },
  };

  const currentStep = playbookSteps[activePlaybookStep];

  return (
    <div className="relative min-h-screen bg-[#050507] text-white pt-22 sm:pt-24 lg:pt-28 pb-16 lg:pb-24 overflow-hidden">
      {/* Top Scroll Telemetry Laser */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#38BDF8] origin-left z-50 shadow-[0_0_12px_#A855F7]"
      />

      {/* Ambient Floating Orbs */}
      <motion.div
        animate={{ y: [0, -24, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 right-0 lg:right-10 w-64 h-64 sm:w-96 sm:h-96 lg:w-[520px] lg:h-[520px] rounded-full bg-[#A855F7]/12 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 26, 0], x: [0, 16, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[1150px] -left-24 lg:-left-32 w-64 h-64 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] rounded-full bg-[#7E22CE]/10 blur-3xl pointer-events-none"
      />

      {/* ===================================================================== */}
      {/* 1. HERO SECTION                                                       */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-8 lg:py-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-md bg-[#0D0E12] border border-[#A855F7]/30 text-[10px] sm:text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold mb-4 lg:mb-5 max-w-full"
        >
          <Sparkles size={13} className="animate-pulse shrink-0" />
          <span className="truncate">COMPANY://MAKSVISION EDUTECH &amp; IT SERVICES</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] max-w-4xl text-white leading-tight"
        >
          We're a design-led AI &amp; digital studio turning <br className="hidden md:inline" />
          <span className="font-extrabold text-white">complex challenges into </span>
          <span className="font-extrabold text-gradient-indigo">measurable results.</span>
        </motion.h1>

        {/* Compact Company Snapshot Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 lg:mt-10"
        >
          {[
            { label: 'Integrated Wings', value: '02', sub: 'IT Services × TechEd' },
            { label: 'Signed MoUs', value: '03', sub: 'Academic Collaborations' },
            { label: 'Selected Builds', value: '08+', sub: 'R&D & Capstone Systems' },
            { label: 'Core Philosophy', value: '100%', sub: 'Zero-Compromise Craft' },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-[#0D0E12] border border-white/10 hover:border-[#A855F7]/40 rounded-2xl p-4 transition-colors"
            >
              <div className="text-2xl font-extrabold font-mono text-[#A855F7] tabular-nums">{item.value}</div>
              <div className="text-xs font-bold text-white mt-0.5">{item.label}</div>
              <div className="text-[11px] text-[#8E929F]">{item.sub}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ===================================================================== */}
      {/* 2. THE DUAL-ENGINE FLYWHEEL (IT SERVICES × EDUTECH)                   */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-10 lg:py-14 relative z-10">
        <div className="bg-[#0D0E12] border border-white/10 rounded-2xl lg:rounded-3xl p-5 sm:p-8 lg:p-10 relative overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-8 border-b border-white/10 pb-5 lg:pb-6">
            <div>
              <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold flex items-center gap-2">
                <RefreshCw size={13} className="animate-spin shrink-0" style={{ animationDuration: '8s' }} />
                <span>ARCHITECTURE://THE DUAL-ENGINE MODEL</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-1">
                One Vision. Two Connected Wings.
              </h2>
            </div>

            {/* Interactive Wing Switcher */}
            <div className="inline-flex w-full md:w-auto justify-center bg-[#050507] border border-white/10 p-1 rounded-lg">
              <button
                onClick={() => setActiveEngine('studio')}
                className={`flex-1 md:flex-initial justify-center px-3 sm:px-4 py-2 rounded-md text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                  activeEngine === 'studio'
                    ? 'bg-[#A855F7] text-white shadow-md shadow-[#A855F7]/30'
                    : 'text-[#8E929F] hover:text-white'
                }`}
              >
                <Cpu size={13} />
                <span>IT Studio</span>
              </button>
              <button
                onClick={() => setActiveEngine('edutech')}
                className={`flex-1 md:flex-initial justify-center px-3 sm:px-4 py-2 rounded-md text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                  activeEngine === 'edutech'
                    ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/30'
                    : 'text-[#8E929F] hover:text-white'
                }`}
              >
                <GraduationCap size={13} />
                <span>Edutech &amp; Campus</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive Flywheel Diagram */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {(['studio', 'edutech'] as const).map((key) => {
                const isSelected = activeEngine === key;
                const item = engines[key];
                return (
                  <motion.button
                    key={key}
                    onClick={() => setActiveEngine(key)}
                    whileHover={{ x: 4 }}
                    className={`text-left p-5 rounded-2xl border transition-all ${
                      isSelected
                        ? `bg-gradient-to-r ${item.glow} ${item.border}`
                        : 'bg-[#050507] border-white/10 hover:border-white/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className={`text-[10px] font-mono font-bold tracking-widest ${item.accent}`}>
                      {item.code}
                    </div>
                    <div className="text-base font-bold text-white mt-1">{item.title}</div>
                  </motion.button>
                );
              })}

              <div className="p-3.5 rounded-xl bg-[#050507] border border-white/5 text-[11px] font-mono text-[#8E929F] flex items-center justify-center gap-2 text-center">
                <Zap size={13} className="text-[#A855F7] shrink-0" />
                <span>Real engineering builds directly power our campus curriculum &amp; vice versa.</span>
              </div>
            </div>

            {/* Right: Animated Wing Details */}
            <div className="lg:col-span-7 bg-[#050507] border border-white/10 rounded-2xl p-5 sm:p-6 lg:p-8 min-h-0 lg:min-h-[260px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEngine}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div>
                    <span className={`text-[11px] font-mono font-bold uppercase tracking-widest ${engines[activeEngine].accent}`}>
                      {engines[activeEngine].code}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white mt-1">{engines[activeEngine].title}</h3>
                    <p className="text-sm text-[#8E929F] leading-relaxed mt-2">{engines[activeEngine].summary}</p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    {engines[activeEngine].bullets.map((b) => (
                      <div key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                        <CheckCircle2 size={15} className={`${engines[activeEngine].accent} mt-0.5 shrink-0`} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-white/45">VERIFIED CAPABILITY</span>
                    <Link
                      to={engines[activeEngine].ctaPath}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${engines[activeEngine].accent} hover:underline`}
                    >
                      <span>{engines[activeEngine].ctaLabel}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. FOOTPRINT & REGIONAL CORRIDOR                                      */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-8 lg:py-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="bg-[#0D0E12] border border-white/10 rounded-2xl lg:rounded-3xl p-5 sm:p-8 lg:p-12 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3 sm:space-y-4">
              <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold flex items-center gap-2">
                <Globe2 size={13} />
                <span>Operational Footprint</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Rooted in Maharashtra. <br />
                Shipping Everywhere.
              </h3>
              <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed">
                Founded by engineers and educators, we set out to make modern software engineering practical, accessible, and deeply human — partnering with academic campuses across Khamgaon, Nashik, Jalgaon &amp; Shegaon while serving remote software teams.
              </p>
            </div>

            {/* Dotted Matrix Map Graphic with animated connection arcs */}
            <div className="lg:col-span-7 h-auto sm:h-64 lg:h-72 relative flex items-center justify-center bg-black/50 rounded-2xl border border-white/5 py-7 px-4 sm:p-6 overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(circle, #8E929F 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />

              {/* Animated horizontal pulse track connecting the 3 hubs (sm & up) */}
              <svg className="hidden sm:block absolute inset-x-10 top-1/2 -translate-y-4 w-[calc(100%-5rem)] h-12 pointer-events-none" viewBox="0 0 100 20" preserveAspectRatio="none">
                <motion.path
                  d="M 10 10 Q 30 2 50 10 T 90 10"
                  fill="none"
                  stroke="rgba(168,85,247,0.55)"
                  strokeWidth="0.8"
                  strokeDasharray="3 2"
                  animate={{ strokeDashoffset: [0, -20] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
              </svg>

              <div className="relative z-10 w-full h-full flex flex-col sm:flex-row gap-6 sm:gap-2 items-center justify-around">
                <div className="flex flex-col items-center">
                  <div className="relative flex items-center justify-center">
                    <span className="w-5 h-5 rounded-full bg-[#A855F7]/75 animate-ping" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white absolute" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white mt-2">Khamgaon / Shegaon</span>
                  <span className="text-[10px] text-[#8E929F]">Founding Engineering Hub</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="relative flex items-center justify-center">
                    <span className="w-4 h-4 rounded-full bg-emerald-400/75 animate-ping" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white mt-2">Nashik &amp; Jalgaon</span>
                  <span className="text-[10px] text-[#8E929F]">MoUs &amp; Campus Alliances</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="relative flex items-center justify-center">
                    <span className="w-4 h-4 rounded-full bg-[#38BDF8]/75 animate-pulse" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white absolute" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white mt-2">Remote Global</span>
                  <span className="text-[10px] text-[#8E929F]">Web, AI &amp; Mobile Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================== */}
      {/* 4. MILESTONE TIMELINE (2025 -> 2026+)                                 */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto py-10 lg:py-16 relative z-10">
        <div className="mb-8 lg:mb-12 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            TRAJECTORY://2025 – 2026+
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            How MaksVision Evolved.
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-[#A855F7]/30 space-y-6 lg:space-y-8">
          {milestones.map((m, idx) => (
            <motion.div
              key={m.phase}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative bg-[#0D0E12] border border-white/10 hover:border-[#A855F7]/45 rounded-2xl p-5 sm:p-6 lg:p-7 transition-colors group"
            >
              {/* Glowing Node Dot on Spine */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-7 w-3.5 h-3.5 rounded-full bg-[#050507] border-2 border-[#A855F7] group-hover:bg-[#A855F7] group-hover:shadow-[0_0_14px_#A855F7] transition-all" />

              <span className="text-[11px] font-mono text-[#A855F7] font-bold tracking-wider block">
                {m.phase}
              </span>
              <h3 className="text-xl font-bold text-white mt-1">{m.title}</h3>
              <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed mt-2">{m.desc}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {m.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-white/80 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. INTERACTIVE "REQUIREMENT TO RELEASE" EXECUTION PLAYBOOK            */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-10 lg:py-14 relative z-10">
        <div className="bg-[#0D0E12] border border-white/10 rounded-2xl lg:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl space-y-6 lg:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-white/10 pb-5 lg:pb-6">
            <div>
              <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold flex items-center gap-2">
                <GitBranch size={13} />
                <span>PLAYBOOK://REQUIREMENT TO RELEASE</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-1">
                Our Engineering Execution Workflow
              </h2>
            </div>
            <span className="text-[11px] sm:text-xs font-mono text-white/50">Tap any stage to inspect deliverables</span>
          </div>

          {/* 4 Step Selector Pills */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {playbookSteps.map((step, idx) => {
              const isActive = activePlaybookStep === idx;
              return (
                <button
                  key={step.num}
                  onClick={() => setActivePlaybookStep(idx)}
                  className={`text-left p-3 sm:p-4 rounded-xl lg:rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-[#A855F7]/15 border-[#A855F7] shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                      : 'bg-[#050507] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono font-bold text-[#A855F7]">
                    <span>STAGE {step.num}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white mt-1">{step.label}</div>
                </button>
              );
            })}
          </div>

          {/* Terminal Execution View */}
          <div className="bg-[#050507] border border-white/10 rounded-2xl p-4 sm:p-6 font-mono">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4 sm:mb-5 text-[10px] sm:text-[11px] text-white/50">
              <div className="flex items-center gap-2 min-w-0">
                <Terminal size={13} className="text-[#A855F7] shrink-0" />
                <span className="truncate">$ {currentStep.cmd}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="inline-block w-1.5 h-3.5 bg-[#A855F7] shrink-0"
                />
              </div>
              <span className="text-emerald-400 shrink-0">STEP {currentStep.num} / 04</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.num}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans"
              >
                <div className="lg:col-span-5 space-y-2">
                  <h3 className="text-xl font-bold text-white">{currentStep.label}</h3>
                  <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed">{currentStep.summary}</p>
                </div>
                <div className="lg:col-span-7 space-y-2.5">
                  {currentStep.outputs.map((out) => (
                    <div
                      key={out}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs sm:text-sm text-white/90"
                    >
                      <CheckCircle2 size={15} className="text-[#A855F7] mt-0.5 shrink-0" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. TECHNOLOGY STACK MATRIX                                            */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-10 lg:py-14 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-8">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
              STACK://WHAT WE SHIP &amp; TEACH
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Engineering Stack Matrix</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(stackCategories) as StackDomain[]).map((dom) => (
              <button
                key={dom}
                onClick={() => setSelectedStackDomain(dom)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-mono transition-all border ${
                  selectedStackDomain === dom
                    ? 'bg-[#A855F7] text-white border-[#A855F7] shadow-md shadow-[#A855F7]/25'
                    : 'bg-[#0D0E12] text-[#8E929F] border-white/10 hover:text-white'
                }`}
              >
                {dom}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedStackDomain}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <p className="text-sm text-[#8E929F]">{stackCategories[selectedStackDomain].desc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stackCategories[selectedStackDomain].tools.map((t) => (
                <div
                  key={t.name}
                  className="bg-[#0D0E12] border border-white/10 hover:border-[#A855F7]/45 rounded-2xl p-5 transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Code2 size={18} className="text-[#A855F7]" />
                    <span className="text-[10px] font-mono text-white/35">PRODUCTION</span>
                  </div>
                  <h4 className="text-base font-bold text-white">{t.name}</h4>
                  <p className="text-xs text-[#8E929F] mt-1">{t.role}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ===================================================================== */}
      {/* 7. 3-COLUMN VALUE PILLARS                                             */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-10 lg:py-14 relative z-10">
        <div className="mb-8 lg:mb-10">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            Key Highlights
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Our Core Pillars.</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border border-white/10 rounded-2xl bg-[#0D0E12] overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {valuePillars.map((p) => (
            <div key={p.badge} className="p-6 sm:p-8 lg:p-10 space-y-3 sm:space-y-4 hover:bg-white/[0.02] transition-colors">
              <span className="text-xs font-mono text-[#A855F7] font-bold block">{p.badge}</span>
              <h3 className="text-xl font-bold text-white">{p.title}</h3>
              <p className="text-sm text-[#8E929F] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. CORE BELIEFS ("HOW WE THINK")                                      */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto py-10 lg:py-14 relative z-10">
        <div className="mb-8 lg:mb-10 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            Core Beliefs
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How We Think.</h2>
        </div>

        <div className="border-t border-white/10 divide-y divide-white/10">
          {coreBeliefs.map((b, idx) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="py-5 lg:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-baseline group hover:pl-2 transition-all"
            >
              <div className="md:col-span-5 flex items-center space-x-3">
                <span className="text-xs font-mono text-[#A855F7] font-bold">{b.id}</span>
                <h4 className="text-base font-bold text-white group-hover:text-[#A855F7] transition-colors">
                  {b.title}
                </h4>
              </div>
              <div className="md:col-span-7">
                <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed">{b.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 9. BOTTOM EXPLORE STRIP                                               */}
      {/* ===================================================================== */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto pt-4 lg:pt-6 relative z-10">
        <div className="rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 bg-gradient-to-r from-[#16162C] via-[#211E4E] to-[#121324] border border-[#A855F7]/30 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-bold flex items-center justify-center lg:justify-start gap-2">
              <Rocket size={13} />
              <span>Ready to Collaborate?</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              See Our Systems &amp; Campus Footprint Live.
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center w-full lg:w-auto">
            <Link
              to="/ourwork"
              className="btn-editorial w-full sm:w-auto justify-center px-6 py-3 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#A855F7]/30 transition-all flex items-center gap-1.5"
            >
              <span>Selected Builds</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link
              to="/activities"
              className="btn-editorial w-full sm:w-auto justify-center px-6 py-3 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-all flex items-center gap-1.5"
            >
              <Compass size={14} />
              <span>Campus Activities</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
