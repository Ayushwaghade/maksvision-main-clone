import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Star, CheckCircle2, Layers } from 'lucide-react';

type BuildCategory = 'All' | 'R&D & Internal' | 'Capstone Systems';

interface ProjectBuild {
  id: string;
  title: string;
  description: string;
  category: Exclude<BuildCategory, 'All'>;
  badge: 'STUDIO SHOWCASE' | 'R&D PROTOTYPE' | 'INTERNAL BUILD' | 'CAPSTONE ARCHITECTURE';
  technologies: string[];
  metrics: string;
  highlight: string;
}

export const OurWork: React.FC = () => {
  const [filter, setFilter] = useState<BuildCategory>('All');

  const allProjects: ProjectBuild[] = [
    {
      id: '01',
      title: 'MaksVision 3D WebGL Platform',
      description:
        'Custom 6,200-particle Three.js morphing engine combining Halton low-discrepancy surface sampling, critically-damped spring physics, and GLSL fragment glow.',
      category: 'R&D & Internal',
      badge: 'STUDIO SHOWCASE',
      technologies: ['Three.js', 'GLSL Shaders', 'React', 'TypeScript', 'Tailwind v4'],
      metrics: '60fps Interactive Point-Cloud Engine',
      highlight: 'Smooth scroll-linked morphing across 7 distinct geometric topologies.',
    },
    {
      id: '02',
      title: 'AI Rice Quality Analysis & Signature Verification',
      description:
        'Computer vision & machine learning R&D pipelines grading agricultural rice grain dimensions and verifying handwritten document signatures automatically.',
      category: 'R&D & Internal',
      badge: 'R&D PROTOTYPE',
      technologies: ['Python', 'OpenCV', 'Computer Vision', 'ML Classification'],
      metrics: 'Automated Visual Inspection Pipeline',
      highlight: 'Dual ML models extracting contour geometry & stroke similarity vectors.',
    },
    {
      id: '03',
      title: 'Call-App Log Sync Architecture',
      description:
        'Background mobile-to-cloud synchronization service designed to capture, batch, and sync device call-log telemetry to backend dashboards reliably.',
      category: 'R&D & Internal',
      badge: 'INTERNAL BUILD',
      technologies: ['Mobile Sync', 'REST APIs', 'Node.js', 'Cloud Storage'],
      metrics: 'Low-Latency Background Telemetry Sync',
      highlight: 'Resilient offline queue handling and instant backend state reconciliation.',
    },
    {
      id: '04',
      title: 'Smart Diet & Health Recommendation Engine',
      description:
        'Data-driven Python recommendation engine generating personalized nutrition and meal plans tuned to individual fitness goals and dietary constraints.',
      category: 'R&D & Internal',
      badge: 'R&D PROTOTYPE',
      technologies: ['Python', 'Recommendation Logic', 'FastAPI', 'JSON Schemas'],
      metrics: 'Personalized Nutrition Rule Engine',
      highlight: 'Structured caloric macro matching with dynamic daily meal balancing.',
    },
    {
      id: '05',
      title: 'Smart Bus Booking & Fleet Tracker',
      description:
        'GPS-guided regional transit tracker featuring live route visualization, interactive bus seat selection, and automated digital ticket generation.',
      category: 'Capstone Systems',
      badge: 'CAPSTONE ARCHITECTURE',
      technologies: ['React', 'Node.js', 'Leaflet Maps', 'MongoDB'],
      metrics: 'Final-Year Project Award • Adv. S. A. Baheti College',
      highlight: 'End-to-end live map tracking and digital boarding pass workflows.',
    },
    {
      id: '06',
      title: 'Total Budget Intelligence Platform',
      description:
        'Personal & organizational expense intelligence suite providing category-wise cashflow analytics, threshold alerts, and clean financial breakdowns.',
      category: 'Capstone Systems',
      badge: 'CAPSTONE ARCHITECTURE',
      technologies: ['React', 'Express.js', 'MongoDB', 'Chart.js'],
      metrics: 'Mentored Build • Sandip University, Nashik',
      highlight: 'Real-time budget forecasting with crisp modular API architecture.',
    },
    {
      id: '07',
      title: 'Hospitality & All-in-One Booking Portal',
      description:
        'Unified reservation platform streamlining room availability calendars, guest scheduling, and booking confirmations with clean database modeling.',
      category: 'Capstone Systems',
      badge: 'CAPSTONE ARCHITECTURE',
      technologies: ['React', 'Node.js', 'SQL / MongoDB', 'REST APIs'],
      metrics: 'Mentored Build • SSBT COET, Jalgaon',
      highlight: 'Conflict-free slot reservation flow and responsive guest management.',
    },
    {
      id: '08',
      title: 'Online Furnishings E-Commerce Portal',
      description:
        'Full-stack digital catalog and storefront allowing customers to browse custom home furnishings, manage carts, and track order statuses.',
      category: 'Capstone Systems',
      badge: 'CAPSTONE ARCHITECTURE',
      technologies: ['React', 'Node.js', 'Tailwind CSS', 'MongoDB'],
      metrics: 'Mentored Build • Smt. G. G. Khadse College',
      highlight: 'Clear milestone delivery, clean UI hierarchy, and smooth checkout flow.',
    },
  ];

  const studentFeedback = [
    {
      name: 'Vaishnav Badgujar',
      project: 'Smart Bus Booking System',
      college: 'Adv. S. A. Baheti College, Jalgaon',
      rating: 5,
      quote:
        'MaksVision guided me every step of the way. From clean database structuring to viva preparation, the support was unmatched!',
    },
    {
      name: 'Komal Darkonde',
      project: 'Hospitality & All-in-One Booking',
      college: 'SSBT College of Engineering, Jalgaon',
      rating: 5,
      quote:
        'Working with MaksVision was a great experience. Not only was my project completed on time, but the mentors made sure I understood the logic thoroughly.',
    },
    {
      name: 'Akshay Johare',
      project: 'Online Furnishings Portal',
      college: 'Smt. G. G. Khadse College, Muktainagar',
      rating: 5,
      quote:
        'Clear milestones, timely delivery, and genuine guidance. Their direction helped me stay focused and ace my project presentations.',
    },
    {
      name: 'Harish Bhamare',
      project: 'Total Budget Intelligence Platform',
      college: 'Sandip University, Nashik',
      rating: 5,
      quote:
        'The communication was clear, professional, and prompt. Their attention to technical detail and code quality truly set my project apart.',
    },
  ];

  const filteredProjects =
    filter === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <div className="relative min-h-screen bg-[#050507] text-white pt-22 sm:pt-24 lg:pt-28 pb-14 lg:pb-20 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-16 lg:top-20 left-1/2 -translate-x-1/2 w-[340px] sm:w-[540px] lg:w-[700px] h-[220px] sm:h-[320px] lg:h-[400px] bg-[#A855F7]/15 rounded-full blur-[90px] lg:blur-[140px] pointer-events-none" />

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 lg:py-12 text-center relative z-10">
        <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-md text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-widest bg-[#0D0E12] border border-[#A855F7]/30 text-[#A855F7] mb-4 lg:mb-5">
          <Layers size={13} />
          <span>Selected Builds &amp; R&amp;D Showcase</span>
        </span>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 lg:mb-6">
          Engineering Builds &amp;{' '}
          <span className="text-gradient-indigo">Verified Outcomes.</span>
        </h1>
        <p className="text-sm sm:text-lg text-[#8E929F] max-w-2xl mx-auto leading-relaxed">
          Explore our internal R&amp;D prototypes, WebGL studio architecture, and mentor-guided capstone systems delivered with engineering students across Maharashtra.
        </p>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center mt-8 lg:mt-10">
          <div className="bg-[#0D0E12] p-1 sm:p-1.5 rounded-lg border border-white/10 flex flex-wrap justify-center items-center gap-1 sm:gap-1.5">
            {(['All', 'R&D & Internal', 'Capstone Systems'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 sm:px-5 py-1.5 sm:py-2 rounded-md text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  filter === cat
                    ? 'bg-[#A855F7] text-white shadow-lg shadow-[#A855F7]/30'
                    : 'text-[#8E929F] hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Builds' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 relative z-10">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -5 }}
                className="bg-[#0D0E12] rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-7 border border-white/10 hover:border-[#A855F7]/45 flex flex-col justify-between transition-colors shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${
                        project.category === 'R&D & Internal'
                          ? 'bg-[#A855F7]/15 text-[#A855F7] border-[#A855F7]/30'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                      }`}
                    >
                      {project.badge}
                    </span>
                    <span className="text-xs font-mono text-[#8E929F]">{project.id}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#8E929F] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="p-3.5 rounded-xl bg-[#050507] border border-white/5 mb-5">
                    <div className="text-[10px] font-mono font-semibold text-[#A855F7] uppercase tracking-wider mb-1">
                      Technical Highlight
                    </div>
                    <div className="text-xs text-white/85">{project.highlight}</div>
                    <div className="text-xs text-emerald-400 font-mono font-semibold mt-2 flex items-center gap-1.5">
                      <CheckCircle2 size={13} /> {project.metrics}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mb-5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-white/[0.04] text-[#8E929F] border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="btn-editorial w-full py-2.5 bg-white/5 hover:bg-[#A855F7] text-xs font-bold uppercase tracking-wider text-white flex items-center justify-center gap-1.5 transition-all border border-white/10 hover:border-[#A855F7]"
                  >
                    <span>Discuss Similar Build</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Student Success Stories */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-14 lg:py-20 border-t border-white/5 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-10 lg:mb-14">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#A855F7] mb-2 block">
            Student Outcomes
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            Student <span className="text-gradient-indigo">Success Stories.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {studentFeedback.map((student, idx) => (
            <div
              key={idx}
              className="bg-[#0D0E12] rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-7 border border-white/10 hover:border-[#A855F7]/35 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center space-x-1 text-amber-400 mb-4">
                  {[...Array(student.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-white/85 italic leading-relaxed mb-6">
                  "{student.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center space-x-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#A855F7] to-[#7E22CE] p-[1px] flex-shrink-0">
                  <div className="w-full h-full bg-[#050507] rounded-full flex items-center justify-center font-bold text-sm text-white">
                    {student.name[0]}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{student.name}</h4>
                  <p className="text-xs text-[#A855F7] font-medium">{student.project}</p>
                  <p className="text-[11px] font-mono text-[#8E929F]">{student.college}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default OurWork;
