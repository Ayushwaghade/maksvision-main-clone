import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Star, ExternalLink, CheckCircle2, Filter, Layers, GraduationCap, Building2 } from 'lucide-react';

export const OurWork: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Academic' | 'Commercial'>('All');

  const allProjects = [
    {
      id: 1,
      title: 'E-Learning Management System',
      description: 'Comprehensive college LMS featuring course modules, submission tracking, attendance reports, and role-based student and teacher dashboards.',
      category: 'Academic',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      metrics: 'Over 3,000+ Students Onboarded',
      highlight: 'Live assignments, instant grading, and automated notifications.',
    },
    {
      id: 2,
      title: 'Omni-Channel E-Commerce Platform',
      description: 'Modern storefront with automated catalog synchronization, instant payments via Stripe/Razorpay, order dispatch tracking, and inventory analytics.',
      category: 'Commercial',
      technologies: ['React', 'Next.js', 'Tailwind', 'PostgreSQL'],
      metrics: '40% Surge in Online Conversions',
      highlight: 'Sub-second page speeds with headless microservices architecture.',
    },
    {
      id: 3,
      title: 'Hospital & Patient Care System',
      description: 'Comprehensive healthcare portal managing electronic health records, automated doctor appointment queues, pharmacy inventory, and billing.',
      category: 'Commercial',
      technologies: ['Angular', 'Spring Boot', 'PostgreSQL', 'Docker'],
      metrics: '80% Reduction in Patient Waiting Time',
      highlight: 'Encrypted patient records and automated digital prescriptions.',
    },
    {
      id: 4,
      title: 'Student Portal & Academic Tracker',
      description: 'End-to-end academic progress tracking system designed for university departments with project milestone submissions and evaluation analytics.',
      category: 'Academic',
      technologies: ['React', 'Express.js', 'MongoDB', 'Chart.js'],
      metrics: '98% Positive Faculty Feedback',
      highlight: 'Real-time GPA forecasting and capstone project rubric scoring.',
    },
    {
      id: 5,
      title: 'Smart Bus Booking & Fleet Management',
      description: 'Real-time transit tracker, GPS bus seating selection, and automated digital ticket generation designed for regional transit routes.',
      category: 'Academic',
      technologies: ['React', 'Node.js', 'Leaflet Maps', 'MongoDB'],
      metrics: 'Final-Year Project of the Year Award',
      highlight: 'Integrated live map tracking and automated SMS boarding alerts.',
    },
    {
      id: 6,
      title: 'Real-Time Warehouse & Inventory Platform',
      description: 'Industrial stock level tracker with automated re-order triggers, barcode scanning, supplier management, and exportable financial reports.',
      category: 'Commercial',
      technologies: ['Python', 'Django', 'PostgreSQL', 'Redis'],
      metrics: '95% Reduction in Stock Discrepancies',
      highlight: 'Predictive stock forecasting and audit-ready bookkeeping.',
    },
  ];

  const studentFeedback = [
    {
      name: 'Vaishnav Badgujar',
      project: 'Smart Bus Booking System',
      college: 'Adv. S. A. Baheti College, Jalgaon',
      rating: 5,
      quote: 'MaksVision guided me every step of the way. From clean database structuring to viva preparation, the support was unmatched!',
    },
    {
      name: 'Komal Darkonde',
      project: 'Hospitality & All-in-One Booking',
      college: 'SSBT College of Engineering, Jalgaon',
      rating: 5,
      quote: 'Working with MaksVision was a great experience. Not only was my project completed on time, but the mentors made sure I understood the logic thoroughly.',
    },
    {
      name: 'Akshay Johare',
      project: 'Online Furnishings Portal',
      college: 'Smt. G. G. Khadse College, Muktainagar',
      rating: 5,
      quote: 'Clear milestones, timely delivery, and genuine guidance. Their direction helped me stay focused and ace my project presentations.',
    },
    {
      name: 'Harish Bhamare',
      project: 'Total Budget Intelligence Platform',
      college: 'Sandip University, Nashik',
      rating: 5,
      quote: 'The communication was clear, professional, and prompt. Their attention to technical detail and code quality truly set my project apart.',
    },
  ];

  const filteredProjects =
    filter === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <div className="relative min-h-screen bg-[#050508] text-white pt-24 sm:pt-28 pb-20">
      {/* Ambient background glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 border border-white/10 text-brand-violet mb-4">
          <Layers size={13} />
          <span>Case Studies & Track Record</span>
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
          Selected <span className="text-gradient">Projects & Testimonials.</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Explore our real-world implementations across student academic research and commercial enterprise systems.
        </p>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center mt-10">
          <div className="glass-pill p-1.5 rounded-full border border-white/10 flex items-center space-x-2">
            {(['All', 'Academic', 'Commercial'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  filter === cat
                    ? 'bg-gradient-to-r from-brand-violet to-brand-cyan text-white shadow-glow-violet'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Projects' : `${cat} Projects`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel glass-panel-hover rounded-3xl p-7 border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                      project.category === 'Commercial'
                        ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20'
                        : 'bg-brand-violet/10 text-brand-violet border-brand-violet/20'
                    }`}
                  >
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">0{project.id}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 mb-6">
                  <div className="text-[11px] font-semibold text-brand-cyan uppercase tracking-wider mb-1">
                    Key Highlight:
                  </div>
                  <div className="text-xs text-slate-300">{project.highlight}</div>
                  <div className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1.5">
                    <CheckCircle2 size={13} /> {project.metrics}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mb-6">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="w-full py-3 rounded-xl glass-pill text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 flex items-center justify-center gap-1.5 transition-colors border border-white/10"
                >
                  <span>Build Similar Project</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-20 border-t border-white/5">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-cyan mb-2 block">
            Student Outcomes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Student <span className="text-gradient">Success Stories.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {studentFeedback.map((student, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-1 text-yellow-400 mb-4">
                  {[...Array(student.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 italic leading-relaxed mb-6">
                  "{student.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center space-x-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-brand-violet to-brand-cyan p-[1px] flex-shrink-0">
                  <div className="w-full h-full bg-[#050508] rounded-full flex items-center justify-center font-bold text-sm text-white">
                    {student.name[0]}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{student.name}</h4>
                  <p className="text-xs text-brand-cyan font-medium">{student.project}</p>
                  <p className="text-[11px] text-slate-400">{student.college}</p>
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
