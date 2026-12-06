import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Boxes, 
  Code2, 
  BarChart3, 
  Activity, 
  Cpu, 
  Network, 
  CheckCircle2, 
  Server, 
  Database, 
  Globe, 
  Cloud 
} from 'lucide-react';

export const Services: React.FC = () => {
  const serviceOfferings = [
    {
      id: '01',
      title: 'Product Design & 3D Prototyping',
      icon: <Boxes size={22} className="text-[#A855F7]" />,
      desc: 'Intuitive user experiences, bespoke 3D WebGL interfaces, and scalable design token architectures that elevate modern web brands.',
      bullets: [
        'Interactive Figma Design Systems & Token Sets',
        '3D Web Visuals & Spline/WebGL Interfaces',
        'Accessibility (WCAG 2.1 AA) & Performance Design',
        'User Journey Mapping & Usability Testing',
      ],
      tags: ['Figma', 'Spline', 'Three.js', 'Tailwind', 'Design Systems'],
    },
    {
      id: '02',
      title: 'Full-Stack Development',
      icon: <Code2 size={22} className="text-[#A855F7]" />,
      desc: 'Sub-second web platforms, cross-platform mobile apps, and distributed backend systems engineered with contemporary TypeScript tooling.',
      bullets: [
        'React, Next.js & Modern TypeScript Stacks',
        'High-Velocity Flutter iOS & Android Mobile Apps',
        'Distributed REST & GraphQL Microservice APIs',
        'Zero-Downtime Deployment & CI/CD Pipelines',
      ],
      tags: ['React', 'Next.js', 'Node.js', 'Flutter', 'PostgreSQL'],
    },
    {
      id: '03',
      title: 'GTM & Growth Strategy',
      icon: <BarChart3 size={22} className="text-[#A855F7]" />,
      desc: 'Programmatic SEO, conversion funnel auditing, performance metric optimization, and data-driven client acquisition roadmaps.',
      bullets: [
        'Programmatic Technical SEO & Core Web Vitals',
        'Conversion Funnel & Behavioral Heatmapping',
        'Custom Growth Dashboards & Metric Tracking',
        'Multi-Channel Digital Strategy Consultation',
      ],
      tags: ['Analytics 4', 'Mixpanel', 'Semrush', 'PostHog'],
    },
    {
      id: '04',
      title: 'Healthcare & Clinical Apps',
      icon: <Activity size={22} className="text-[#A855F7]" />,
      desc: 'Compliant clinical software, patient telemetry portals, automated appointment billing, and encrypted medical data management.',
      bullets: [
        'End-to-End Encrypted Patient Health Records',
        'Telehealth Video Scheduling & WebRTC Queues',
        'Automated Doctor Prescriptions & Billing',
        'HIPAA & Clinical Data Compliance Audits',
      ],
      tags: ['WebRTC', 'Spring Boot', 'PostgreSQL', 'Security'],
    },
    {
      id: '05',
      title: 'AI & Neural Systems',
      icon: <Cpu size={22} className="text-[#A855F7]" />,
      desc: 'Bespoke machine learning models, fine-tuned LLM agents, intelligent workflow automation, and predictive data pipelines.',
      bullets: [
        'Custom LLM Fine-Tuning & Vector RAG Pipelines',
        'Autonomous Workflow & Document Automation',
        'Predictive Trend Analysis & Data Science Models',
        'On-Premise or Cloud Model Deployment',
      ],
      tags: ['Python', 'PyTorch', 'LangChain', 'OpenAI', 'Pinecone'],
    },
    {
      id: '06',
      title: 'IoT & Cloud Systems',
      icon: <Network size={22} className="text-[#A855F7]" />,
      desc: 'High-throughput connected device telemetry, industrial IoT dashboards, cloud synchronization, and sensor network management.',
      bullets: [
        'Low-Latency MQTT & WebSocket Telemetry',
        'Industrial Equipment Monitoring Dashboards',
        'Edge Computing & Embedded Device Sync',
        'Scalable AWS & GCP Cloud Orchestration',
      ],
      tags: ['MQTT', 'AWS IoT', 'Docker', 'Embedded Linux'],
    },
  ];

  const processFlow = [
    { num: '01', title: 'Discovery & Audit', desc: 'Understanding technical constraints, market demands, and user goals.' },
    { num: '02', title: 'System Architecture', desc: 'Wireframing, database schema design, and modular API blueprinting.' },
    { num: '03', title: 'Agile Engineering', desc: 'Rapid sprint cycles, type-safe development, and automated test suites.' },
    { num: '04', title: 'Production Launch', desc: 'Zero-downtime deployment, performance benchmarks, and ongoing support.' },
  ];

  return (
    <div className="relative min-h-screen bg-[#050507] text-white pt-22 sm:pt-24 lg:pt-28 pb-16 lg:pb-24 overflow-x-hidden">
      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-8 lg:py-12 text-center md:text-left">
        <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-3">
          Our Capabilities
        </span>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] max-w-4xl text-white leading-tight">
          Comprehensive digital & engineering <br className="hidden md:inline" />
          <span className="font-extrabold text-white">services for modern </span>
          <span className="font-extrabold text-gradient-indigo">enterprises.</span>
        </h1>
        <p className="text-sm sm:text-base text-[#8E929F] max-w-2xl mt-4 mx-auto md:mx-0 leading-relaxed">
          From concept prototyping to mission-critical software deployment, we deliver high-impact digital solutions.
        </p>
      </section>

      {/* Services Grid (6 Cards) */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-8 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {serviceOfferings.map((svc) => (
            <div
              key={svc.id}
              className="bg-[#0D0E12] border border-white/10 rounded-2xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between hover:border-[#A855F7]/50 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#8E929F]">
                    {svc.id}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-[#A855F7]">
                    {svc.icon}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-[#A855F7] transition-colors mb-2">
                  {svc.title}
                </h3>
                <p className="text-xs text-[#8E929F] leading-relaxed mb-6">
                  {svc.desc}
                </p>

                <ul className="space-y-2 mb-6 pt-4 border-t border-white/5">
                  {svc.bullets.map((b, i) => (
                    <li key={i} className="flex items-start text-xs text-white/90 leading-snug">
                      <CheckCircle2 size={13} className="text-[#A855F7] mr-2 flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mb-6">
                  {svc.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2.5 py-0.5 rounded-[4px] bg-white/[0.03] text-[#8E929F] border border-white/5 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="btn-editorial w-full py-2.5 bg-white/[0.04] hover:bg-[#A855F7] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors border border-white/10"
                >
                  <span>Request Scope</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Step Methodology */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-12 lg:py-20 border-t border-white/5">
        <div className="mb-8 lg:mb-12">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            How We Deliver.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {processFlow.map((p) => (
            <div
              key={p.num}
              className="bg-[#0D0E12] border border-white/10 rounded-2xl p-5 sm:p-6 relative group hover:border-[#A855F7]/40 transition-colors"
            >
              <div className="text-4xl font-extrabold font-mono text-white/10 group-hover:text-[#A855F7]/30 transition-colors mb-3">
                {p.num}
              </div>
              <h4 className="text-base font-bold text-white mb-2">{p.title}</h4>
              <p className="text-xs text-[#8E929F] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
