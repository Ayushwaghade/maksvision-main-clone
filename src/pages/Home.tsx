import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Code2, 
  Boxes, 
  BarChart3, 
  Activity, 
  Cpu, 
  Network, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Background3DDome, DomeShape } from '../components/Background3DDome';

interface HomeProps {
  isLoaded?: boolean;
}

export const Home: React.FC<HomeProps> = ({ isLoaded = true }) => {
  const [activeShape, setActiveShape] = useState<DomeShape>('sphere');
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [hoveredCaseIndex, setHoveredCaseIndex] = useState(0);
  const servicesSectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Calculate starting vertical offset so watermark starts aligned with preloader center
  const getCenterOffset = () => {
    if (typeof window === 'undefined') return 250;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const containerTop = vw >= 1024 ? 96 : vw >= 640 ? 80 : 64;
    const padding = vw >= 640 ? 16 : 8;
    const textHalfHeight = (0.15 * vw) / 2;
    return Math.max(0, (vh / 2) - (containerTop + padding) - textHalfHeight);
  };

  const [startOffset, setStartOffset] = useState(getCenterOffset);

  useEffect(() => {
    const updateOffset = () => setStartOffset(getCenterOffset());
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, []);

  // 6 Services matching the exact video showcase
  const services = [
    {
      id: '01',
      title: 'Product Design',
      shape: 'cube' as DomeShape,
      desc: 'End-to-end user experience and interface architecture. We sculpt intuitive, high-conversion visual design systems and 3D web interactions.',
      bullets: [
        'User Journey Mapping & Wireframing',
        'Interactive 3D Prototyping in Figma & WebGL',
        'Design Systems & Accessible Component Libraries',
      ],
      tools: ['Figma', 'Blender', 'Spline', 'Tailwind'],
    },
    {
      id: '02',
      title: 'Development',
      shape: 'code' as DomeShape,
      desc: 'Robust, production-ready web and mobile engineering built with contemporary frameworks, optimized for extreme performance and SEO.',
      bullets: [
        'React, Next.js & TypeScript Architectures',
        'High-Velocity Flutter & Cross-Platform Mobile Apps',
        'Sub-Second Edge Rendering & Global CDN Hosting',
      ],
      tools: ['React', 'Next.js', 'Flutter', 'Node.js', 'PostgreSQL'],
    },
    {
      id: '03',
      title: 'GTM Strategy',
      shape: 'chart' as DomeShape,
      desc: 'Data-informed go-to-market execution, organic search authority, and funnel conversion tracking that accelerates pipeline growth.',
      bullets: [
        'Organic Search & Technical SEO Architecture',
        'Behavioral Funnel Telemetry & Event Tracking',
        'Product-Led Growth Experiments & A/B Loops',
      ],
      tools: ['Mixpanel', 'GA4', 'PostHog', 'Ahrefs'],
    },
    {
      id: '04',
      title: 'Healthcare Apps',
      shape: 'medical' as DomeShape,
      desc: 'HIPAA-compliant medical applications, patient care management systems, EHR software, and encrypted telehealth platforms.',
      bullets: [
        'End-to-End Encrypted Health Records',
        'Telehealth Video Consultations & Queues',
        'Doctor Appointment & Prescription Billing',
      ],
      tools: ['WebRTC', 'HL7/FHIR', 'Spring Boot', 'PostgreSQL'],
    },
    {
      id: '05',
      title: 'AI Development',
      shape: 'ai' as DomeShape,
      desc: 'Custom machine learning models, autonomous agent integrations, intelligent workflow automation, and predictive analytics engines.',
      bullets: [
        'Custom LLM Fine-Tuning & Vector RAG Pipelines',
        'Predictive Data Modeling & Forecasting',
        'Automated Computer Vision & OCR Systems',
      ],
      tools: ['Python', 'PyTorch', 'OpenAI', 'LangChain', 'Pinecone'],
    },
    {
      id: '06',
      title: 'IoT Development',
      shape: 'iot' as DomeShape,
      desc: 'Connected device telemetry, industrial IoT dashboards, firmware cloud synchronization, and sensor network management.',
      bullets: [
        'MQTT & WebSocket Device Telemetry',
        'Low-Latency Edge Computing Pipelines',
        'Real-Time Industrial Analytics Dashboards',
      ],
      tools: ['MQTT', 'AWS IoT', 'Docker', 'Raspberry Pi'],
    },
  ];

  // Dynamic scroll listener: shifts shapes smoothly on normal scroll through services
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (servicesSectionRef.current) {
        const sectionRect = servicesSectionRef.current.getBoundingClientRect();
        const focusY = window.innerHeight * 0.45;

        // Above the services section -> sphere
        if (sectionRect.top > focusY) {
          setActiveShape((prev) => (prev !== 'sphere' ? 'sphere' : prev));
          return;
        }

        // Inside services section -> shift shape according to nearest card
        if (sectionRect.bottom > focusY - 120) {
          let bestIdx = 0;
          let minDiff = Infinity;

          cardRefs.current.forEach((cardEl, idx) => {
            if (!cardEl) return;
            const rect = cardEl.getBoundingClientRect();
            const center = (rect.top + rect.bottom) / 2;
            const diff = Math.abs(center - focusY);
            if (diff < minDiff) {
              minDiff = diff;
              bestIdx = idx;
            }
          });

          setActiveServiceIndex((prev) => {
            if (prev !== bestIdx) {
              setActiveShape(services[bestIdx].shape);
              return bestIdx;
            }
            return prev;
          });
          return;
        }

        // Scrolled past the services section into case studies/footer
        setActiveShape((prev) => (prev !== 'sphere' ? 'sphere' : prev));
      } else {
        if (scrollY < 480) {
          setActiveShape((prev) => (prev !== 'sphere' ? 'sphere' : prev));
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Real Selected Builds, R&D Prototypes & Mentor-Guided Capstones
  const selectedBuilds = [
    {
      id: '01',
      client: 'MaksVision 3D Engine',
      tags: ['Three.js', 'GLSL Shaders', 'React'],
      title: 'Interactive 3D Particle Morphing Platform',
      desc: 'Custom 6,200-particle Three.js visualization engine using Halton low-discrepancy sampling, critically-damped spring physics, and cursor repulsion.',
      metric: '60fps GPU-Accelerated WebGL',
      mockupBg: 'from-[#7E22CE]/40 to-[#16162C]/60',
      badge: 'STUDIO SHOWCASE',
    },
    {
      id: '02',
      client: 'AI Vision & Verification',
      tags: ['Python', 'Computer Vision', 'ML'],
      title: 'Rice Quality Analysis & Signature Verification',
      desc: 'Machine learning R&D systems for automated agricultural grain grading and handwritten document signature verification.',
      metric: 'Automated ML Inspection Pipeline',
      mockupBg: 'from-[#A855F7]/30 to-[#0D0E12]',
      badge: 'R&D PROTOTYPE',
    },
    {
      id: '03',
      client: 'Smart Bus & Fleet',
      tags: ['React', 'Node.js', 'Leaflet Maps'],
      title: 'Real-Time Transit & Route Management',
      desc: 'GPS-guided transit booking platform with live route visualization and digital seat ticketing mentored at Adv. S. A. Baheti College.',
      metric: 'Final-Year Project Award',
      mockupBg: 'from-[#1E1B4B] to-[#0D0E12]',
      badge: 'CAPSTONE ARCHITECTURE',
    },
    {
      id: '04',
      client: 'Call-App Log Sync',
      tags: ['Mobile Telemetry', 'REST APIs', 'Cloud'],
      title: 'Mobile-to-Backend Call Synchronization',
      desc: 'Real-time mobile communication sync architecture connecting edge call logs with cloud backend pipelines for unified tracking.',
      metric: 'Low-Latency Sync Architecture',
      mockupBg: 'from-[#2E1065] to-[#0D0E12]',
      badge: 'INTERNAL BUILD',
    },
    {
      id: '05',
      client: 'Diet & Budget Systems',
      tags: ['Python', 'React', 'Analytics'],
      title: 'Smart Diet & Budget Intelligence Platforms',
      desc: 'Personalized nutrition recommendation engine paired with the Total Budget Intelligence platform mentored for Sandip University.',
      metric: 'Full-Stack & Python Delivery',
      mockupBg: 'from-[#172554] to-[#0D0E12]',
      badge: 'CAPSTONE ARCHITECTURE',
    },
  ];

  // Real Student & Campus Outcomes
  const testimonials = [
    {
      quote:
        'MaksVision guided me every step of the way. From clean database structuring to viva preparation, the mentorship and attention to detail was unmatched!',
      author: 'Vaishnav Badgujar',
      role: 'Smart Bus Booking • Adv. S. A. Baheti College',
    },
    {
      quote:
        'The communication was clear, professional, and prompt. Their attention to technical detail and code quality truly set my Total Budget Intelligence project apart.',
      author: 'Harish Bhamare',
      role: 'Lead Student Developer • Sandip University',
    },
    {
      quote:
        'Working with MaksVision was a great experience. Not only was my project completed on time, but the mentors made sure I understood every piece of logic thoroughly.',
      author: 'Komal Darkonde',
      role: 'All-in-One Booking • SSBT COET, Jalgaon',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#050507] text-white selection:bg-[#A855F7]/30 selection:text-white pt-20 sm:pt-24 lg:pt-28 overflow-x-hidden">
      {/* ========================================================================= */}
      {/* LAYER 1 (BOTTOM): HERO BACKGROUND BRAND TEXT (BEHIND 3D SPHERE)           */}
      {/* Smoothly glides from loading screen center into aligned homepage position  */}
      {/* Uses exact loading screen styling: watermark-text text-[15vw] tracking-tighter opacity-40 */}
      {/* ========================================================================= */}
      <motion.div
        initial={isLoaded ? false : { y: startOffset }}
        animate={{ y: isLoaded ? 0 : startOffset }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-16 sm:top-20 lg:top-24 left-0 right-0 pointer-events-none select-none z-0 overflow-hidden pt-2 sm:pt-4 flex items-center justify-center"
      >
        <span className="watermark-text text-[15vw] tracking-tighter block leading-none w-full text-center whitespace-nowrap opacity-40">
          MAKSVISION
        </span>
      </motion.div>

      {/* ========================================================================= */}
      {/* LAYER 2 (MIDDLE): 3D SPHERE DOME (ABOVE MAKSVISION, BELOW HEADLINE)       */}
      {/* ========================================================================= */}
      <Background3DDome
        activeShape={activeShape}
      />

      {/* ========================================================================= */}
      {/* LAYER 3 (TOP): HERO SECTION (ABOVE 3D SPHERE)                             */}
      {/* ========================================================================= */}
      <section className="relative z-20 min-h-[calc(100svh-5rem)] lg:min-h-[calc(100vh-7rem)] flex flex-col justify-between px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto pt-2 lg:pt-4 pb-8 lg:pb-10">
        {/* Hero Top Spacer */}
        <div className="h-2 lg:h-4" />

        {/* Hero Centered Headline (In front of 3D particle globe, shifted to bottom) */}
        <motion.div
          initial={isLoaded ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 24 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 text-center max-w-4xl mx-auto my-auto py-6 sm:py-8 lg:py-12 translate-y-2 sm:translate-y-4 lg:translate-y-10 bg-[radial-gradient(ellipse_at_center,rgba(5,5,7,0.52)_0%,transparent_72%)] lg:bg-none"
        >
          <h1 className="text-[2.15rem] sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.03em] leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(5,5,7,0.95)]">
            Building <span className="font-extrabold text-white">Digital Solutions</span> <br />
            <span className="font-extrabold text-gradient-indigo">That Matter.</span>
          </h1>
        </motion.div>

        {/* Hero Bottom Split: Value Prop + CTA on Left | 3-Column Metrics on Right */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end pt-6 lg:pt-8 border-t border-white/5 bg-[#050507]/55 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none rounded-xl lg:rounded-none px-3 py-3 md:px-0 md:py-0">
          {/* Bottom Left: Short 2-line value proposition + Indigo CTA */}
          <div className="md:col-span-6 space-y-4 text-center md:text-left">
            <p className="text-xs sm:text-sm text-[#8E929F] max-w-sm mx-auto md:mx-0 leading-relaxed font-normal">
              An engineering-led digital studio turning complex challenges into high-performance 3D web systems.
            </p>
            <Link
              to="/contact"
              className="btn-editorial group inline-flex items-center gap-3 px-6 py-3 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-semibold tracking-wide transition-all shadow-lg shadow-[#A855F7]/30"
            >
              <span>Start Your Project</span>
              <div className="w-5 h-5 rounded-[2px] bg-white/20 flex items-center justify-center transition-transform group-hover:rotate-45">
                <ArrowUpRight size={12} className="text-white" />
              </div>
            </Link>
          </div>

          {/* Bottom Right: 3-Column Metric Bar with Tabular Numerals */}
          <div className="md:col-span-6 grid grid-cols-3 gap-2 sm:gap-4 border-l-0 md:border-l border-white/5 md:pl-8 text-center md:text-left pt-2 md:pt-0">
            <div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tabular-nums font-mono">
                50<span className="text-[#A855F7]">+</span>
              </div>
              <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8E929F] mt-1 font-semibold">
                Projects Delivered
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tabular-nums font-mono">
                100<span className="text-[#A855F7]">%</span>
              </div>
              <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8E929F] mt-1 font-semibold">
                Client Satisfaction
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tabular-nums font-mono">
                24<span className="text-[#A855F7]">/7</span>
              </div>
              <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#8E929F] mt-1 font-semibold">
                Support Available
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INTERACTIVE SERVICES SHOWCASE (SPLIT STICKY LAYOUT)                   */}
      {/* ========================================================================= */}
      <section ref={servicesSectionRef} className="relative z-20 py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Sticky 3D Particle Canvas HUD on Desktop | Compact Bar on Mobile/Tablet */}
          <div className="lg:col-span-5 relative lg:sticky lg:top-32 h-auto lg:h-[420px] flex flex-col justify-between gap-3 lg:gap-0 p-0 lg:p-6 pointer-events-none">
            <div className="w-fit px-3.5 py-1.5 rounded-md bg-[#0D0E12]/90 backdrop-blur-md lg:backdrop-blur-none border border-white/10 text-xs font-mono text-[#A855F7] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-pulse" />
              <span>3D MESH://{activeShape.toUpperCase()}</span>
            </div>

            <div className="bg-[#0D0E12]/80 backdrop-blur-md p-3.5 sm:p-4 rounded-xl border border-white/10 pointer-events-auto">
              <span className="text-[10px] font-mono tracking-widest text-[#8E929F] uppercase block mb-1">
                Active Service Representation:
              </span>
              <div className="text-sm font-bold text-white">
                {services[activeServiceIndex].title}
              </div>
            </div>
          </div>

          {/* Right Column: Cards (Active card has vibrant indigo vertical gradient) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="mb-6 lg:mb-8">
              <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
                Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Our Services.
              </h2>
            </div>

            {services.map((svc, idx) => {
              const isActive = idx === activeServiceIndex;
              return (
                <div
                  key={svc.id}
                  ref={(el) => { cardRefs.current[idx] = el; }}
                  onClick={() => {
                    setActiveServiceIndex(idx);
                    setActiveShape(svc.shape);
                  }}
                  onMouseEnter={() => {
                    setActiveServiceIndex(idx);
                    setActiveShape(svc.shape);
                  }}
                  className={`cursor-pointer rounded-2xl p-5 sm:p-6 lg:p-7 transition-all duration-300 ${
                    isActive
                      ? 'card-active-gradient shadow-2xl lg:scale-[1.01]'
                      : 'card-inactive-dark'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-xs font-mono font-bold ${isActive ? 'text-white/80' : 'text-[#8E929F]'}`}>
                        {svc.id}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                        {svc.title}
                      </h3>
                    </div>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-transform ${
                      isActive ? 'bg-white/20 text-white rotate-45' : 'text-[#8E929F]'
                    }`}>
                      <ArrowUpRight size={16} />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#8E929F] mt-3 leading-relaxed">
                    {svc.desc}
                  </p>

                  {/* Bulleted deliverables */}
                  <ul className="space-y-1.5 mt-4 pt-4 border-t border-white/5">
                    {svc.bullets.map((b, i) => (
                      <li key={i} className="flex items-center text-xs text-white/90">
                        <CheckCircle2 size={13} className="text-[#A855F7] mr-2 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tool tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5">
                    {svc.tools.map((t) => (
                      <span
                        key={t}
                        className={`text-[10px] px-2.5 py-0.5 rounded-[4px] font-medium ${
                          isActive ? 'bg-black/30 text-white border border-white/10' : 'bg-white/5 text-[#8E929F]'
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SELECTED BUILDS (INTERACTIVE NUMBERED LIST + DEVICE PREVIEW)           */}
      {/* ========================================================================= */}
      <section className="relative z-20 py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-8 lg:mb-14">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            Engineering &amp; R&amp;D
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Selected Builds.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Side: Clean Numbered List */}
          <div className="lg:col-span-6 space-y-2">
            {selectedBuilds.map((cs, index) => {
              const isHovered = index === hoveredCaseIndex;
              return (
                <div
                  key={cs.id}
                  onMouseEnter={() => setHoveredCaseIndex(index)}
                  onClick={() => setHoveredCaseIndex(index)}
                  className={`cursor-pointer rounded-xl p-4 lg:p-5 border transition-all duration-200 flex items-center justify-between ${
                    isHovered
                      ? 'bg-[#0D0E12] border-[#A855F7]/50 pl-5 lg:pl-7'
                      : 'bg-[#0D0E12]/60 lg:bg-transparent border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
                    <span className="text-xs font-mono text-[#8E929F] font-bold shrink-0">{cs.id}</span>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-white truncate">{cs.client}</h4>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {cs.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono text-[#8E929F] bg-white/[0.03] px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className={`shrink-0 transition-all duration-200 ${
                      isHovered ? 'text-[#A855F7] translate-x-1 -translate-y-1 opacity-100' : 'text-transparent opacity-0'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Right Side: Floating Device Mockup Frame */}
          <div className="lg:col-span-6 bg-[#0D0E12] border border-white/10 rounded-2xl p-5 sm:p-6 lg:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden min-h-[300px] lg:min-h-[380px]">
            {/* Window bar */}
            <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-4">
              <div className="flex items-center space-x-2 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-[#8E929F] truncate">
                maksvision://builds/{selectedBuilds[hoveredCaseIndex].client.toLowerCase().replace(/\s+/g, '-')}
              </span>
            </div>

            {/* Screen Content preview */}
            <div className="py-6 lg:py-8 my-auto space-y-3 sm:space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-[#A855F7] uppercase font-semibold px-2.5 py-1 rounded bg-[#A855F7]/10 border border-[#A855F7]/20 inline-block">
                {selectedBuilds[hoveredCaseIndex].badge}
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                {selectedBuilds[hoveredCaseIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed max-w-md">
                {selectedBuilds[hoveredCaseIndex].desc}
              </p>
              <div className="pt-1 lg:pt-2 text-xs font-mono text-emerald-400 font-bold">
                ✓ {selectedBuilds[hoveredCaseIndex].metric}
              </div>
            </div>

            {/* Frame Footer */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
              <span className="text-xs text-[#8E929F]">Full System Breakdown</span>
              <Link
                to="/ourwork"
                className="text-xs font-semibold text-[#A855F7] hover:underline flex items-center gap-1 shrink-0"
              >
                <span>Explore All Builds</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. TESTIMONIALS (ASYMMETRIC BENTO GRID) & MONOCHROME LOGO MARQUEE        */}
      {/* ========================================================================= */}
      <section className="relative z-20 py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-10 lg:mb-14">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            Endorsements
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            What our clients <br />
            say about us.
          </h2>
        </div>

        {/* Asymmetric Bento Grid of Dark Cards with Oversized Quotation Marks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-14 lg:mb-24">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`bg-[#0D0E12] border border-white/10 rounded-2xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between hover:border-white/20 transition-colors ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <span className="text-5xl font-serif text-[#A855F7] leading-none block mb-2">
                  “
                </span>
                <p className="text-sm text-white/90 leading-relaxed font-normal mb-6">
                  {t.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="text-sm font-bold text-white">{t.author}</div>
                <div className="text-xs text-[#8E929F] mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Seamless Infinite Horizontal Marquee of Real Partners */}
        <div className="pt-4 lg:pt-8 text-center">
          <span className="text-xs font-mono tracking-widest text-[#8E929F] uppercase font-semibold block mb-6 lg:mb-8">
            Academic &amp; Ecosystem Collaborations
          </span>

          <div className="overflow-hidden relative select-none marquee-mask">
            <div className="flex space-x-10 lg:space-x-16 animate-marquee whitespace-nowrap py-3">
              {[
                'SITRC Nashik',
                'Sandip University',
                'STC Shegaon',
                'ACS Kurha Kakoda',
                'ACS Bodwad',
                'AI Story Software Pvt. Ltd.',
                'SSBT COET Jalgaon',
                'Adv. S. A. Baheti College',
                'MG Vidyalaya Varangaon',
              ].map((logo, idx) => (
                <div
                  key={idx}
                  className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#8E929F]/70 hover:text-white transition-colors cursor-default font-sans"
                >
                  {logo}
                </div>
              ))}
            </div>

            <div className="flex space-x-10 lg:space-x-16 animate-marquee whitespace-nowrap py-3" aria-hidden="true">
              {[
                'SITRC Nashik',
                'Sandip University',
                'STC Shegaon',
                'ACS Kurha Kakoda',
                'ACS Bodwad',
                'AI Story Software Pvt. Ltd.',
                'SSBT COET Jalgaon',
                'Adv. S. A. Baheti College',
                'MG Vidyalaya Varangaon',
              ].map((logo, idx) => (
                <div
                  key={`repeat-${idx}`}
                  className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#8E929F]/70 hover:text-white transition-colors cursor-default font-sans"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
