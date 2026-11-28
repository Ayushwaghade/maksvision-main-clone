import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Award,
  BookOpen,
  Users,
  Calendar,
  MapPin,
  Building2,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  FileText,
  Handshake,
  Laptop,
  Briefcase,
  Target,
  ExternalLink,
  ChevronRight,
  Clock,
  Star,
  Check,
  X,
  Compass,
  Zap,
  Globe2
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Types
type DomainType = 'All' | 'AI & ML' | 'IoT & Robotics' | 'Full-Stack Web' | 'Cloud & DevOps' | 'UI/UX Design';
type ActiveTab = 'workshops' | 'internships' | 'mous';

interface Workshop {
  id: string;
  title: string;
  domain: 'AI & ML' | 'IoT & Robotics' | 'Full-Stack Web' | 'Cloud & DevOps' | 'UI/UX Design';
  college: string;
  city: string;
  date: string;
  attendees: number;
  duration: string;
  rating: number;
  badge: string;
  description: string;
  highlights: string[];
  technologies: string[];
  capstone: string;
}

interface InternshipTrack {
  id: string;
  role: string;
  department: string;
  mode: 'Hybrid' | 'On-Campus Lab' | 'Virtual Intensive';
  duration: string;
  stipend: string;
  skills: string[];
  deliverables: string[];
  prerequisites: string;
  openings: number;
  gradient: string;
}

interface MoUCollege {
  id: string;
  name: string;
  shortCode: string;
  city: string;
  type: 'Autonomous University' | 'Engineering College' | 'Polytechnic Institute';
  signedYear: string;
  validity: string;
  tier: 'Center of Excellence' | 'Research & Innovation' | 'Campus Placement Partner';
  scope: string[];
  beneficiariesCount: number;
  featuredLab: string;
  deanQuote: string;
  deanName: string;
}

export const Activities: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('workshops');
  const [selectedDomain, setSelectedDomain] = useState<DomainType>('All');
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showMoUModal, setShowMoUModal] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [mouSubmittedSuccess, setMouSubmittedSuccess] = useState(false);

  // Form states
  const [internForm, setInternForm] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    degree: 'B.E / B.Tech (Computer Science)',
    gradYear: '2025',
    track: 'AI & Deep Learning Systems',
    portfolio: '',
    resumeLink: '',
  });

  const [mouForm, setMouForm] = useState({
    collegeName: '',
    contactPerson: '',
    designation: 'Principal / Dean / TPO',
    email: '',
    phone: '',
    city: '',
    preferredDate: '',
    message: '',
  });

  // Workshop Data
  const workshops: Workshop[] = [
    {
      id: 'ws-1',
      title: 'Autonomous Generative AI & LLM Agent Workflows',
      domain: 'AI & ML',
      college: 'Sandip University',
      city: 'Nashik, Maharashtra',
      date: 'October 2024',
      attendees: 340,
      duration: '2-Day Bootcamp (16 Hours)',
      rating: 4.95,
      badge: 'Advanced AI',
      description:
        'Hands-on immersion into building production-grade RAG systems, quantized model fine-tuning with PyTorch, and deploying autonomous AI agent workforces on cloud GPUs.',
      highlights: [
        'Live PyTorch architecture build & model quantization',
        'Custom RAG knowledge retriever with Pinecone vector DB',
        'Multi-agent orchestration with function calling & LangGraph',
      ],
      technologies: ['Python', 'PyTorch', 'LangChain', 'Llama 3', 'Pinecone', 'Docker'],
      capstone: 'Automated campus grievance resolution AI agent with citation grounding',
    },
    {
      id: 'ws-2',
      title: 'Industrial IoT Telemetry, Sensor Grids & MQTT Architecture',
      domain: 'IoT & Robotics',
      college: 'SSBT College of Engineering & Technology',
      city: 'Jalgaon, Maharashtra',
      date: 'September 2024',
      attendees: 280,
      duration: '3-Day Hands-on Lab',
      rating: 4.9,
      badge: 'Hardware & Cloud',
      description:
        'Comprehensive embedded hardware masterclass covering ESP32 microcontrollers, custom sensor bus protocols, low-latency MQTT brokers, and cloud telemetry ingestion pipelines.',
      highlights: [
        'Breadboard to PCB firmware flashing in Embedded C/C++',
        'High-throughput WebSocket & MQTT broker configuration',
        'Real-time factory vibration & temperature dashboard integration',
      ],
      technologies: ['ESP32', 'FreeRTOS', 'MQTT', 'Node-RED', 'InfluxDB', 'Grafana'],
      capstone: 'Real-time solar panel grid telemetry hub with automated fault detection',
    },
    {
      id: 'ws-3',
      title: 'Modern Full-Stack Microservices & Cloud-Native React',
      domain: 'Full-Stack Web',
      college: 'MIT Academy of Engineering',
      city: 'Pune, Maharashtra',
      date: 'August 2024',
      attendees: 420,
      duration: 'Full-Day Intensive Sprint',
      rating: 4.92,
      badge: 'Enterprise Dev',
      description:
        'Zero-to-production bootcamp focusing on headless Next.js architecture, TypeScript type safety, distributed microservices in Node.js, and automated GitHub Actions CI/CD.',
      highlights: [
        'Production Next.js 14 server components & streaming SSR',
        'PostgreSQL database design with Prisma ORM & Redis caching',
        'Docker containerization and automated blue-green cloud deployment',
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis'],
      capstone: 'Omnichannel student marketplace with instantaneous real-time bidding',
    },
    {
      id: 'ws-4',
      title: '3D WebGL Experiences & Micro-Interactions in Three.js',
      domain: 'UI/UX Design',
      college: 'KK Wagh Institute of Engineering & Research',
      city: 'Nashik, Maharashtra',
      date: 'July 2024',
      attendees: 230,
      duration: '2-Day Studio Workshop',
      rating: 4.88,
      badge: 'Interactive Design',
      description:
        'Creative engineering masterclass exploring spatial design, GPU shader programming with GLSL, particle systems in Three.js, and conversion-optimized UX typography.',
      highlights: [
        'GLSL custom fragment & vertex shader lighting effects',
        'Smooth mouse-driven physics with critically-damped springs',
        'Design systems with Figma tokens and modern Tailwind v4',
      ],
      technologies: ['Three.js', 'GLSL Shaders', 'Figma', 'Framer Motion', 'Tailwind CSS'],
      capstone: 'Interactive 3D planetary observatory and spacecraft telemetry viewer',
    },
    {
      id: 'ws-5',
      title: 'Kubernetes Orchestration, DevOps & Microservices Scaling',
      domain: 'Cloud & DevOps',
      college: 'Government Polytechnic',
      city: 'Jalgaon, Maharashtra',
      date: 'May 2024',
      attendees: 190,
      duration: 'Weekend Deep-Dive',
      rating: 4.85,
      badge: 'Cloud Infrastructure',
      description:
        'Enterprise infrastructure practical session covering Docker image optimization, multi-node Kubernetes cluster configuration, Helm charts, and automated zero-downtime rollouts.',
      highlights: [
        'Multi-stage Dockerfile builds with sub-50MB Alpine images',
        'Ingress controllers, TLS cert-manager, and load balancing',
        'Prometheus & Grafana alerting on distributed pod memory spikes',
      ],
      technologies: ['Kubernetes', 'Docker', 'AWS EKS', 'Prometheus', 'Helm', 'Nginx'],
      capstone: 'Fault-tolerant distributed microservices cluster withstands load chaos tests',
    },
    {
      id: 'ws-6',
      title: 'Embedded Computer Vision & Edge AI on Jetson Nano',
      domain: 'AI & ML',
      college: 'Adv. S. A. Baheti College',
      city: 'Jalgaon, Maharashtra',
      date: 'March 2024',
      attendees: 310,
      duration: '2-Day Hands-on Workshop',
      rating: 4.94,
      badge: 'Edge Computing',
      description:
        'Bridging hardware sensors and neural models: running YOLO real-time object detection models locally on embedded Edge GPUs for industrial automation and safety monitoring.',
      highlights: [
        'TensorRT model pruning for 60+ FPS on embedded hardware',
        'OpenCV multi-threaded camera ingestion pipelines',
        'Real-time industrial PPE & helmet detection system',
      ],
      technologies: ['NVIDIA Jetson', 'YOLOv8', 'TensorRT', 'OpenCV', 'Python', 'C++'],
      capstone: 'Autonomous smart campus security camera with instantaneous boundary breach alerts',
    },
  ];

  // Internship Program Tracks
  const internshipTracks: InternshipTrack[] = [
    {
      id: 'track-ai',
      role: 'Generative AI & Data Systems Engineer',
      department: 'AI & Research Lab',
      mode: 'Hybrid',
      duration: '3 to 6 Months',
      stipend: '₹12,000 – ₹20,000 / month',
      openings: 8,
      gradient: 'from-[#A855F7]/20 via-[#7E22CE]/10 to-transparent',
      skills: ['PyTorch', 'Hugging Face', 'LangChain', 'FastAPI', 'Vector Databases', 'Python'],
      deliverables: [
        'Train & optimize enterprise LLM fine-tuning pipelines',
        'Engineer low-latency RAG architectures for healthcare & legal data',
        'Publish benchmark telemetry on inference quantization speeds',
      ],
      prerequisites: 'Strong mathematical foundation in Linear Algebra, Python OOP, and PyTorch basics.',
    },
    {
      id: 'track-fullstack',
      role: 'Full-Stack Software Architecture Intern',
      department: 'Product Engineering',
      mode: 'Hybrid',
      duration: '3 to 6 Months',
      stipend: '₹12,000 – ₹18,000 / month',
      openings: 12,
      gradient: 'from-[#06B6D4]/20 via-[#0284C7]/10 to-transparent',
      skills: ['React 18', 'Next.js 14', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
      deliverables: [
        'Architect high-throughput REST & GraphQL microservices',
        'Build responsive, zero-cumulative-layout-shift UI components',
        'Implement automated testing with Jest, Vitest, and Cypress',
      ],
      prerequisites: 'Proficiency in modern TypeScript, React ecosystem, and relational database schemas.',
    },
    {
      id: 'track-iot',
      role: 'Embedded Systems & IoT Firmware Engineer',
      department: 'Hardware & Connected Devices',
      mode: 'On-Campus Lab',
      duration: '3 to 6 Months',
      stipend: '₹14,000 – ₹22,000 / month',
      openings: 6,
      gradient: 'from-[#10B981]/20 via-[#047857]/10 to-transparent',
      skills: ['C / Embedded C++', 'ESP-IDF', 'FreeRTOS', 'MQTT', 'I2C/SPI', 'PCB Design'],
      deliverables: [
        'Write deterministic FreeRTOS tasks for multi-sensor hardware',
        'Optimize low-power deep sleep cycles for battery telemetry nodes',
        'Integrate secure TLS MQTT communication to AWS IoT Core',
      ],
      prerequisites: 'Hands-on experience with microcontroller programming (ESP32/STM32) and basic schematics.',
    },
    {
      id: 'track-uiux',
      role: '3D Interactive & Digital Product Designer',
      department: 'Design Systems & Studio',
      mode: 'Virtual Intensive',
      duration: '3 to 6 Months',
      stipend: '₹10,000 – ₹16,000 / month',
      openings: 5,
      gradient: 'from-[#EC4899]/20 via-[#BE185D]/10 to-transparent',
      skills: ['Figma Mastery', 'Three.js / WebGL', 'Framer Motion', 'Tailwind', 'Design Tokens'],
      deliverables: [
        'Design cohesive UI component libraries for enterprise web dashboards',
        'Create interactive 3D WebGL particle simulations & shaders',
        'Conduct usability testing interviews and behavioral heatmaps',
      ],
      prerequisites: 'Strong portfolio demonstrating visual polish, typography mastery, and interactive prototypes.',
    },
  ];

  // Academic MoUs
  const mouColleges: MoUCollege[] = [
    {
      id: 'mou-sandip',
      name: 'Sandip University',
      shortCode: 'SUN',
      city: 'Nashik, Maharashtra',
      type: 'Autonomous University',
      signedYear: '2023',
      validity: '5-Year Strategic CoE Accord',
      tier: 'Center of Excellence',
      beneficiariesCount: 1450,
      featuredLab: 'Maksvision Cloud & AI Innovation Center',
      scope: [
        'Joint establishment of a dedicated 60-seat High-Performance AI Lab',
        'Curriculum co-design for B.Tech CSE (Cloud & AI Specialization)',
        'Annual sponsored 36-Hour Hackathon with cash awards & PPOs',
        'Direct campus placement drives for top 15% student performers',
      ],
      deanQuote:
        'Our partnership with Maksvision has fundamentally transformed our students from textbook learners into production-ready engineers who write clean, industry-grade software.',
      deanName: 'Dr. P. R. Patil, Dean of Engineering',
    },
    {
      id: 'mou-ssbt',
      name: 'SSBT College of Engineering & Technology',
      shortCode: 'SSBT COET',
      city: 'Jalgaon, Maharashtra',
      type: 'Engineering College',
      signedYear: '2022',
      validity: '3-Year Active Renewal',
      tier: 'Research & Innovation',
      beneficiariesCount: 1100,
      featuredLab: 'Embedded IoT & Industrial Robotics Testbed',
      scope: [
        'Setup of advanced Industrial IoT sensor testbench for final year projects',
        'Quarterly Faculty Development Programs on Deep Learning & WebGL',
        'Internship quotas reserved for meritorious students every semester',
        'Joint intellectual property patent filings for university hardware inventions',
      ],
      deanQuote:
        'The technical rigor and mentorship provided by Maksvision mentors has helped our students win university awards and crack competitive engineering roles.',
      deanName: 'Dr. S. B. Shegaonkar, Head of Department (Computer Engineering)',
    },
    {
      id: 'mou-mit',
      name: 'MIT Academy of Engineering',
      shortCode: 'MIT AOE',
      city: 'Pune, Maharashtra',
      type: 'Autonomous University',
      signedYear: '2023',
      validity: '3-Year Renewable',
      tier: 'Center of Excellence',
      beneficiariesCount: 880,
      featuredLab: 'Distributed Cloud Systems & Microservices Hub',
      scope: [
        'Co-developed elective course: "Cloud-Native Full-Stack Architecture"',
        'Bi-annual corporate masterclasses conducted by Maksvision Tech Leads',
        'Sponsored cloud credits & Docker infrastructure for student capstones',
        'Fast-track interview pipelines for Maksvision engineering teams',
      ],
      deanQuote:
        'Maksvision does not just sign a piece of paper; they physically show up on campus with real-world problems and guide students through actual architectural design.',
      deanName: 'Dr. N. M. Kulkarni, Director of Academic Collaborations',
    },
    {
      id: 'mou-baheti',
      name: 'Adv. S. A. Baheti College',
      shortCode: 'SABC',
      city: 'Jalgaon, Maharashtra',
      type: 'Engineering College',
      signedYear: '2022',
      validity: 'Permanent Technology Partner',
      tier: 'Campus Placement Partner',
      beneficiariesCount: 750,
      featuredLab: 'Maksvision NextGen Software Incubation Lab',
      scope: [
        'Live academic project mentoring with formal GitHub code reviews',
        'Weekly technical office hours for student capstone teams',
        'Free certification programs in React, Node.js, and Cloud deployment',
        'Regular placement preparation bootcamps & mock technical interviews',
      ],
      deanQuote:
        'The transition of our students from rural backgrounds into capable modern software engineers is largely credited to the continuous workshops led by Maksvision.',
      deanName: 'Prof. R. V. Deshmukh, Training & Placement Officer',
    },
  ];

  // Filtered workshops
  const filteredWorkshops =
    selectedDomain === 'All'
      ? workshops
      : workshops.filter((ws) => ws.domain === selectedDomain);

  const domains: DomainType[] = [
    'All',
    'AI & ML',
    'IoT & Robotics',
    'Full-Stack Web',
    'Cloud & DevOps',
    'UI/UX Design',
  ];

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
        degree: 'B.E / B.Tech (Computer Science)',
        gradYear: '2025',
        track: 'AI & Deep Learning Systems',
        portfolio: '',
        resumeLink: '',
      });
    }, 2200);
  };

  const handleMoUSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMouSubmittedSuccess(true);
    setTimeout(() => {
      setMouSubmittedSuccess(false);
      setShowMoUModal(false);
      setMouForm({
        collegeName: '',
        contactPerson: '',
        designation: 'Principal / Dean / TPO',
        email: '',
        phone: '',
        city: '',
        preferredDate: '',
        message: '',
      });
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white pt-24 pb-20 select-none overflow-hidden relative">
      {/* Background Decorative Ambient Gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-[#A855F7]/15 via-[#7E22CE]/5 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-[800px] -left-40 w-[500px] h-[500px] bg-[#9333EA]/10 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-[1600px] -right-40 w-[600px] h-[600px] bg-[#06B6D4]/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* ========================================================================= */}
        {/* HERO SECTION                                                             */}
        {/* ========================================================================= */}
        <div className="text-center max-w-4xl mx-auto pt-6 pb-12 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-[#A855F7]/30 text-xs font-mono uppercase tracking-widest text-[#A855F7]"
          >
            <Sparkles size={13} className="text-[#A855F7] animate-pulse" />
            <span>Academic Ecosystem & Community Impact</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]"
          >
            Nurturing Engineers.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#E879F9]">
              Powering Campuses.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#8E929F] max-w-2xl mx-auto leading-relaxed"
          >
            From intensive technical bootcamps across 6+ modern domains to paid client-grade project internships and long-term university MoUs — explore how Maksvision bridges academia with frontier industry code.
          </motion.p>

          {/* Action CTAs in Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => setActiveTab('workshops')}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'workshops'
                  ? 'bg-[#A855F7] text-white shadow-lg shadow-[#A855F7]/30 scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10'
              }`}
            >
              <BookOpen size={14} />
              <span>Explore Workshops</span>
            </button>

            <button
              onClick={() => setActiveTab('internships')}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'internships'
                  ? 'bg-[#A855F7] text-white shadow-lg shadow-[#A855F7]/30 scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10'
              }`}
            >
              <Briefcase size={14} />
              <span>Internship Program</span>
            </button>

            <button
              onClick={() => setActiveTab('mous')}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'mous'
                  ? 'bg-[#A855F7] text-white shadow-lg shadow-[#A855F7]/30 scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10'
              }`}
            >
              <Handshake size={14} />
              <span>Institutional MoUs</span>
            </button>
          </motion.div>
        </div>

        {/* ========================================================================= */}
        {/* LIVE TELEMETRY STATS BENTO                                                */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-10">
          {[
            { label: 'Workshops Conducted', value: '35+', icon: <Laptop size={18} className="text-[#A855F7]" /> },
            { label: 'Colleges & MoUs', value: '12+', icon: <Building2 size={18} className="text-[#38BDF8]" /> },
            { label: 'Students Upskilled', value: '5,200+', icon: <Users size={18} className="text-[#A855F7]" /> },
            { label: 'Internships Awarded', value: '180+', icon: <Briefcase size={18} className="text-[#34D399]" /> },
            { label: 'PPO Conversion Rate', value: '94%', icon: <Target size={18} className="text-[#FBBF24]" /> },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-[#0D0E12] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-[#A855F7]/40 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </span>
                <span className="text-[10px] font-mono tracking-wider text-white/40 uppercase">Verified</span>
              </div>
              <div className="mt-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono group-hover:text-[#A855F7] transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs text-[#8E929F] mt-1 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE NAVIGATION PILL TABS                                          */}
        {/* ========================================================================= */}
        <div className="flex justify-center my-12">
          <div className="bg-[#0D0E12] border border-white/10 p-1.5 rounded-full inline-flex gap-2">
            {[
              { id: 'workshops', label: 'Technical Workshops', icon: <BookOpen size={14} />, count: '35+' },
              { id: 'internships', label: 'Internship Tracks', icon: <Briefcase size={14} />, count: '4 Tracks' },
              { id: 'mous', label: 'Academic MoUs', icon: <Handshake size={14} />, count: '12 Colleges' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ActiveTab)}
                className={`flex items-center gap-2.5 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#A855F7] text-white shadow-md shadow-[#A855F7]/30'
                    : 'text-[#8E929F] hover:text-white'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                    activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-white/5 text-white/50'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: WORKSHOPS ACROSS COLLEGES & DOMAINS                                 */}
        {/* ========================================================================= */}
        {activeTab === 'workshops' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="space-y-10"
          >
            {/* Domain Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <BookOpen size={20} className="text-[#A855F7]" />
                  <span>College Workshops & Technical Masterclasses</span>
                </h3>
                <p className="text-xs text-[#8E929F] mt-1">
                  Filter across cutting-edge technical tracks conducted at accredited engineering institutions.
                </p>
              </div>

              {/* Domain Pills */}
              <div className="flex flex-wrap items-center gap-2">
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

            {/* Workshop Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorkshops.map((ws) => (
                <div
                  key={ws.id}
                  className="bg-[#0D0E12] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#A855F7]/40 transition-all group hover:-translate-y-1 shadow-lg"
                >
                  <div className="space-y-4">
                    {/* Top Meta: Domain Badge + Date */}
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#A855F7]/15 text-[#A855F7] border border-[#A855F7]/30 font-semibold">
                        {ws.domain}
                      </span>
                      <span className="text-xs font-mono text-[#8E929F] flex items-center gap-1">
                        <Calendar size={12} />
                        {ws.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="text-lg font-bold text-white group-hover:text-[#A855F7] transition-colors leading-snug">
                      {ws.title}
                    </h4>

                    {/* College & Location */}
                    <div className="space-y-1 pt-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                        <Building2 size={13} className="text-[#A855F7]" />
                        <span>{ws.college}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#8E929F]">
                        <MapPin size={12} />
                        <span>{ws.city}</span>
                      </div>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-[#8E929F] leading-relaxed line-clamp-3">
                      {ws.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="space-y-1.5 pt-2 border-t border-white/5">
                      {ws.highlights.slice(0, 2).map((hl, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11px] text-white/80">
                          <CheckCircle2 size={12} className="text-[#A855F7] mt-0.5 shrink-0" />
                          <span className="leading-tight">{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {ws.technologies.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#8E929F] border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer: Attendees & Action */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-white/70 flex items-center gap-1 font-mono">
                        <Users size={12} className="text-[#A855F7]" />
                        {ws.attendees}+ Trained
                      </span>
                      <span className="text-xs text-amber-400 flex items-center gap-1 font-mono">
                        <Star size={12} className="fill-amber-400" />
                        {ws.rating}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedWorkshop(ws)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#A855F7] hover:text-[#9333EA] group-hover:translate-x-1 transition-all"
                    >
                      <span>Retrospective</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Invite Maksvision for a Campus Workshop CTA Card */}
            <div className="rounded-3xl p-8 bg-gradient-to-r from-[#16162C] via-[#211E4E] to-[#121324] border border-[#A855F7]/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold">
                  For Student Clubs & TPO Cells
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Want Maksvision to Conduct a Workshop on Your Campus?
                </h3>
                <p className="text-xs sm:text-sm text-[#8E929F] max-w-xl">
                  We partner with college management, CSI/IEEE student branches, and autonomous departments to deliver rigorous 2-day hands-on bootcamps with industry certificates.
                </p>
              </div>
              <button
                onClick={() => setShowMoUModal(true)}
                className="px-6 py-3 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#A855F7]/30 transition-all shrink-0 flex items-center gap-2"
              >
                <span>Request Workshop</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: INTERNSHIP PROGRAM                                                 */}
        {/* ========================================================================= */}
        {activeTab === 'internships' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="space-y-12"
          >
            {/* Internship Intro Banner */}
            <div className="bg-[#0D0E12] border border-white/10 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
              <div className="max-w-3xl space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#06B6D4] font-semibold">
                  Industry-Grade Talent Pipeline
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  The Maksvision NextGen Internship.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#38BDF8]">
                    No Toy Projects.
                  </span>
                </h2>
                <p className="text-sm text-[#8E929F] leading-relaxed">
                  Most student internships are passive observation tasks with generic certificates. At Maksvision, interns are paired 1-on-1 with senior architects to write production code for enterprise clients, push reviewed pull requests, and earn competitive stipends with direct Pre-Placement Offer (PPO) evaluation.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    onClick={() => setShowApplyModal(true)}
                    className="px-6 py-3 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#A855F7]/30 flex items-center gap-2 transition-all"
                  >
                    <span>Apply for Spring / Summer '25</span>
                    <ArrowUpRight size={14} />
                  </button>
                  <a
                    href="#internship-tracks"
                    className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-colors"
                  >
                    View All 4 Tracks ↓
                  </a>
                </div>
              </div>
            </div>

            {/* 4-Stage Internship Roadmap */}
            <div className="space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="text-xs font-mono text-[#A855F7] uppercase tracking-widest font-semibold">
                  Structured Growth Roadmap
                </span>
                <h3 className="text-2xl font-bold text-white">From Selection to Pre-Placement Offer</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    step: '01',
                    title: 'Coding Sprint & Assessment',
                    desc: 'Take an objective logic assessment and complete a 48-hour architecture challenge tailored to your track.',
                    icon: <Code2 size={20} className="text-[#A855F7]" />,
                  },
                  {
                    step: '02',
                    title: 'Mentor Pairing & Lab Immersion',
                    desc: 'Get paired with a dedicated senior engineer. Set up your dev environment, Docker containers, and Git workflows.',
                    icon: <Users size={20} className="text-[#38BDF8]" />,
                  },
                  {
                    step: '03',
                    title: 'Production Client Sprints',
                    desc: 'Ship actual features: backend APIs, UI systems, or embedded telemetry pipelines under rigorous code reviews.',
                    icon: <Zap size={20} className="text-[#FBBF24]" />,
                  },
                  {
                    step: '04',
                    title: 'Evaluation, Certificate & PPO',
                    desc: 'Present your capstone to executive tech leadership, receive your certified recommendation letter and full-time offer.',
                    icon: <Award size={20} className="text-[#34D399]" />,
                  },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="bg-[#0D0E12] border border-white/10 rounded-2xl p-6 relative group hover:border-[#A855F7]/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono font-bold text-[#A855F7]">{s.step}</span>
                        <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">{s.icon}</div>
                      </div>
                      <h4 className="text-base font-bold text-white mb-2">{s.title}</h4>
                      <p className="text-xs text-[#8E929F] leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialized Internship Tracks Grid */}
            <div id="internship-tracks" className="space-y-6 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Briefcase size={20} className="text-[#A855F7]" />
                    <span>Active Internship Tracks</span>
                  </h3>
                  <p className="text-xs text-[#8E929F] mt-1">
                    Accepting applications from 3rd & 4th year B.E / B.Tech / MCA students.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {internshipTracks.map((track) => (
                  <div
                    key={track.id}
                    className="bg-[#0D0E12] border border-white/10 rounded-2xl p-6 hover:border-[#A855F7]/40 transition-all flex flex-col justify-between shadow-xl"
                  >
                    <div className="space-y-4">
                      {/* Top Header */}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/[0.05] text-white/80 font-semibold border border-white/10">
                          {track.department}
                        </span>
                        <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                          {track.stipend}
                        </span>
                      </div>

                      {/* Role */}
                      <h4 className="text-xl font-bold text-white leading-tight">{track.role}</h4>

                      {/* Meta Pill bar */}
                      <div className="flex flex-wrap gap-2 text-xs text-[#8E929F]">
                        <span className="flex items-center gap-1 bg-white/[0.02] px-2 py-1 rounded">
                          <Compass size={12} /> {track.mode}
                        </span>
                        <span className="flex items-center gap-1 bg-white/[0.02] px-2 py-1 rounded">
                          <Clock size={12} /> {track.duration}
                        </span>
                        <span className="flex items-center gap-1 bg-white/[0.02] px-2 py-1 rounded text-[#A855F7]">
                          <Users size={12} /> {track.openings} Open Slots
                        </span>
                      </div>

                      {/* Key Deliverables */}
                      <div className="space-y-2 pt-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/40 block">
                          What You Will Build & Own:
                        </span>
                        {track.deliverables.map((deliv, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-white/80">
                            <Check size={14} className="text-[#A855F7] mt-0.5 shrink-0" />
                            <span className="leading-relaxed">{deliv}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="pt-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/40 block mb-1.5">
                          Technologies & Frameworks:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {track.skills.map((sk) => (
                            <span
                              key={sk}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#A855F7] border border-white/10"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Apply Button */}
                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[11px] text-[#8E929F] italic">{track.prerequisites}</span>
                      <button
                        onClick={() => {
                          setInternForm((prev) => ({ ...prev, track: track.role }));
                          setShowApplyModal(true);
                        }}
                        className="px-4 py-2 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 shrink-0 ml-4"
                      >
                        <span>Apply</span>
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: INSTITUTIONAL MOUs & ACADEMIC COLLABORATIONS                         */}
        {/* ========================================================================= */}
        {activeTab === 'mous' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="space-y-12"
          >
            {/* MoU Overview Banner */}
            <div className="bg-[#0D0E12] border border-white/10 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
              <div className="max-w-3xl space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold flex items-center gap-1.5">
                  <Handshake size={14} /> Official Industry-Academia Accords
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Memorandums of Understanding (MoU).{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                    Sustained Institutional Partnerships.
                  </span>
                </h2>
                <p className="text-sm text-[#8E929F] leading-relaxed">
                  Maksvision enters binding institutional MoUs with universities and engineering faculties to establish permanent Centers of Excellence, co-develop curriculum with NBA/NAAC alignment, conduct annual funded hackathons, and provide direct campus recruitment pipelines.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    onClick={() => setShowMoUModal(true)}
                    className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all"
                  >
                    <span>Request University MoU Discussion</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Scope of Maksvision MoUs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  title: 'Centers of Excellence (CoE)',
                  desc: 'Setup of physical labs on campus equipped with IoT hardware, GPU servers, and telemetry sensor testbeds.',
                  icon: <Building2 className="text-emerald-400" size={20} />,
                },
                {
                  title: 'Faculty Development (FDP)',
                  desc: 'Annual upskilling programs for college professors on PyTorch, Microservices, and Cloud Security.',
                  icon: <GraduationCap className="text-[#38BDF8]" size={20} />,
                },
                {
                  title: 'Curriculum Modernization',
                  desc: 'Co-designing elective courses and capstone project rubrics aligned with Tier-1 tech industry hiring criteria.',
                  icon: <BookOpen className="text-[#A855F7]" size={20} />,
                },
                {
                  title: 'Placement & Internship Fast-Track',
                  desc: 'Direct on-campus placement drives and pre-placement offer slots reserved exclusively for partner universities.',
                  icon: <Briefcase className="text-[#FBBF24]" size={20} />,
                },
              ].map((p, idx) => (
                <div
                  key={idx}
                  className="bg-[#0D0E12] border border-white/10 rounded-2xl p-5 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="p-2.5 rounded-xl bg-white/[0.03] w-fit border border-white/5">{p.icon}</div>
                    <h4 className="text-sm font-bold text-white">{p.title}</h4>
                    <p className="text-xs text-[#8E929F] leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Partner Universities Roster */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Handshake size={20} className="text-emerald-400" />
                    <span>Accredited MoU Partner Colleges</span>
                  </h3>
                  <p className="text-xs text-[#8E929F] mt-1">
                    Universities with active Centers of Excellence and long-term academic pacts.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mouColleges.map((col) => (
                  <div
                    key={col.id}
                    className="bg-[#0D0E12] border border-white/10 rounded-2xl p-6 sm:p-7 hover:border-emerald-500/40 transition-all flex flex-col justify-between shadow-xl space-y-6"
                  >
                    <div className="space-y-4">
                      {/* Top Header */}
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-md">
                          {col.tier}
                        </span>
                        <span className="text-xs font-mono text-[#8E929F] flex items-center gap-1">
                          <Calendar size={12} />
                          Active Since {col.signedYear}
                        </span>
                      </div>

                      {/* College Name & Details */}
                      <div>
                        <h4 className="text-2xl font-extrabold text-white tracking-tight">{col.name}</h4>
                        <div className="flex items-center gap-3 text-xs text-[#8E929F] mt-1">
                          <span className="flex items-center gap-1">
                            <MapPin size={12} /> {col.city}
                          </span>
                          <span>•</span>
                          <span className="text-white/60 font-medium">{col.type}</span>
                        </div>
                      </div>

                      {/* Featured Lab Badge */}
                      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
                          On-Campus Facility Established:
                        </span>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <Building2 size={13} className="text-emerald-400" />
                          <span>{col.featuredLab}</span>
                        </div>
                      </div>

                      {/* Scope List */}
                      <div className="space-y-2 pt-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/40 block">
                          Key MoU Provisions & Impact:
                        </span>
                        {col.scope.map((sc, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-white/80">
                            <CheckCircle2 size={13} className="text-emerald-400 mt-0.5 shrink-0" />
                            <span className="leading-relaxed">{sc}</span>
                          </div>
                        ))}
                      </div>

                      {/* Dean Endorsement Quote */}
                      <div className="pt-2 border-t border-white/5">
                        <p className="text-xs text-[#8E929F] italic leading-relaxed">
                          "{col.deanQuote}"
                        </p>
                        <span className="text-[11px] font-mono text-white/50 block mt-1.5 font-semibold">
                          — {col.deanName}
                        </span>
                      </div>
                    </div>

                    {/* Footer Stats */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <div className="text-xs text-white/80 font-mono">
                        <span className="text-emerald-400 font-bold">{col.beneficiariesCount}+</span> Students Impacted
                      </div>
                      <span className="text-[11px] font-mono text-white/40">{col.validity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* STUDENT & FACULTY TESTIMONIAL SHOWCASE                                    */}
        {/* ========================================================================= */}
        <div className="my-20 space-y-8 border-t border-white/10 pt-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A855F7] font-semibold">
              Voice of Campuses
            </span>
            <h3 className="text-3xl font-extrabold text-white tracking-tight">
              What Students & Faculty Experience
            </h3>
            <p className="text-xs sm:text-sm text-[#8E929F]">
              Direct feedback from students who transformed their technical careers through Maksvision workshops and internships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Siddheshwar Patil',
                role: 'Placed at Top Product Firm (₹14 LPA)',
                college: 'Sandip University, Nashik',
                domain: 'AI & Full-Stack Intern',
                quote:
                  'The NextGen Internship gave me the exact architecture experience asked during technical rounds. The mentors do not spoon-feed you; they teach you how to think like a staff engineer.',
              },
              {
                name: 'Pooja Chaudhari',
                role: 'Final-Year Project Winner',
                college: 'SSBT College of Engineering, Jalgaon',
                domain: 'Industrial IoT Workshop',
                quote:
                  'Our 3-day IoT telemetry bootcamp with Maksvision was the highlight of our college year. We wired hardware, deployed an MQTT broker, and had our live cloud dashboard running by Sunday evening.',
              },
              {
                name: 'Aditya Sonawane',
                role: 'Cloud Architect Intern → PPO Hired',
                college: 'MIT Academy of Engineering, Pune',
                domain: 'Microservices & DevOps',
                quote:
                  'I went from writing basic express servers to managing Dockerized microservices and automated Kubernetes pods. The recommendation letter from Maksvision carried real weight.',
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-[#0D0E12] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#A855F7]/40 transition-all space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <h5 className="text-sm font-bold text-white">{t.name}</h5>
                  <div className="text-[11px] text-[#A855F7] font-medium">{t.role}</div>
                  <div className="text-[10px] text-[#8E929F] font-mono mt-0.5">{t.college}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* FINAL EYE-CATCHING CTA: PARTNER WITH MAKSVISION                           */}
        {/* ========================================================================= */}
        <div className="rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-[#16162C] via-[#211E4E] to-[#121324] border border-[#A855F7]/40 text-center relative overflow-hidden shadow-2xl space-y-6">
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-[#A855F7]/20 blur-3xl pointer-events-none" />
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#38BDF8]/15 blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-bold">
              Ready to Upgrade Your Academic Ecosystem?
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Bring Industry Tech <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#38BDF8]">
                Directly to Your Campus.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed">
              Whether you are an engineering student looking for a career-defining internship or an academic institution seeking a formal MoU and Center of Excellence — connect with our academic team today.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setShowApplyModal(true)}
                className="px-7 py-3.5 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-xl shadow-[#A855F7]/30 transition-all hover:scale-105 flex items-center gap-2"
              >
                <span>Apply for Internship</span>
                <ArrowUpRight size={14} />
              </button>
              <button
                onClick={() => setShowMoUModal(true)}
                className="px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-colors flex items-center gap-2"
              >
                <span>Institutional MoU Inquiries</span>
                <Handshake size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* WORKSHOP RETROSPECTIVE MODAL                                              */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedWorkshop && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0D0E12] border border-white/20 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedWorkshop(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#A855F7] font-semibold">
                  Workshop Retrospective & Capstone Details
                </span>
                <h3 className="text-2xl font-bold text-white">{selectedWorkshop.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E929F]">
                  <span className="flex items-center gap-1">
                    <Building2 size={12} className="text-[#A855F7]" />
                    {selectedWorkshop.college}
                  </span>
                  <span>•</span>
                  <span>{selectedWorkshop.city}</span>
                  <span>•</span>
                  <span className="text-amber-400 font-mono flex items-center gap-1">
                    <Star size={11} className="fill-amber-400" /> {selectedWorkshop.rating}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white/50 block">Overview</span>
                <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed">
                  {selectedWorkshop.description}
                </p>
              </div>

              {/* Capstone Project */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#A855F7] font-bold block flex items-center gap-1.5">
                  <Zap size={13} /> Featured Capstone Built by Students:
                </span>
                <p className="text-xs font-medium text-white">{selectedWorkshop.capstone}</p>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white/50 block">Curriculum Highlights</span>
                <div className="space-y-1.5">
                  {selectedWorkshop.highlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-white/90">
                      <CheckCircle2 size={13} className="text-[#A855F7] mt-0.5 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white/50 block">Tools Covered</span>
                <div className="flex flex-wrap gap-2">
                  {selectedWorkshop.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-3 py-1 rounded-md bg-[#A855F7]/10 text-[#A855F7] border border-[#A855F7]/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-white/60">
                  {selectedWorkshop.duration} • {selectedWorkshop.attendees} Students Certified
                </span>
                <button
                  onClick={() => {
                    setSelectedWorkshop(null);
                    setShowMoUModal(true);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold tracking-wide transition-all"
                >
                  Book for Your Campus
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* INTERNSHIP APPLICATION MODAL                                              */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showApplyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0D0E12] border border-white/20 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl relative"
            >
              <button
                onClick={() => setShowApplyModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#A855F7] font-semibold">
                  Maksvision NextGen Program
                </span>
                <h3 className="text-2xl font-bold text-white">Apply for Student Internship</h3>
                <p className="text-xs text-[#8E929F]">
                  Fill out your technical details. Meritorious applicants receive logic assessment links within 48 hours.
                </p>
              </div>

              {appliedSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-white">Application Received!</h4>
                  <p className="text-xs text-[#8E929F] max-w-sm mx-auto">
                    Thank you, {internForm.name}. Our engineering mentor team has received your profile and will review your technical links.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={internForm.name}
                        onChange={(e) => setInternForm({ ...internForm, name: e.target.value })}
                        placeholder="e.g. Ayush Waghade"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={internForm.email}
                        onChange={(e) => setInternForm({ ...internForm, email: e.target.value })}
                        placeholder="you@college.edu"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={internForm.phone}
                        onChange={(e) => setInternForm({ ...internForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">College / University *</label>
                      <input
                        type="text"
                        required
                        value={internForm.college}
                        onChange={(e) => setInternForm({ ...internForm, college: e.target.value })}
                        placeholder="e.g. Sandip University"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Preferred Track *</label>
                      <select
                        value={internForm.track}
                        onChange={(e) => setInternForm({ ...internForm, track: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#161720] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                      >
                        <option value="Generative AI & Data Systems Engineer">AI & Data Systems</option>
                        <option value="Full-Stack Software Architecture Intern">Full-Stack & Cloud Architecture</option>
                        <option value="Embedded Systems & IoT Firmware Engineer">Embedded Systems & IoT</option>
                        <option value="3D Interactive & Digital Product Designer">3D WebGL & UI/UX Product Design</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Graduation Year *</label>
                      <select
                        value={internForm.gradYear}
                        onChange={(e) => setInternForm({ ...internForm, gradYear: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#161720] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                      >
                        <option value="2025">2025 (Final Year)</option>
                        <option value="2026">2026 (Third Year)</option>
                        <option value="2027">2027 (Second Year)</option>
                        <option value="Recent Graduate">Recent Graduate</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                      GitHub / Portfolio / Project Link *
                    </label>
                    <input
                      type="url"
                      required
                      value={internForm.portfolio}
                      onChange={(e) => setInternForm({ ...internForm, portfolio: e.target.value })}
                      placeholder="https://github.com/yourusername"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#A855F7]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#A855F7]/30 transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    <span>Submit Internship Application</span>
                    <ArrowUpRight size={14} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* INSTITUTIONAL MOU INQUIRY MODAL                                           */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showMoUModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0D0E12] border border-white/20 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl relative"
            >
              <button
                onClick={() => setShowMoUModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5">
                  <Handshake size={14} /> Academic Partnership Desk
                </span>
                <h3 className="text-2xl font-bold text-white">University MoU & Workshop Request</h3>
                <p className="text-xs text-[#8E929F]">
                  Designed for Principals, Deans, HODs, and Training & Placement Officers (TPOs) seeking on-campus collaboration.
                </p>
              </div>

              {mouSubmittedSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-white">Inquiry Registered!</h4>
                  <p className="text-xs text-[#8E929F] max-w-sm mx-auto">
                    Thank you. Our Academic Partnerships Lead will contact {mouForm.contactPerson} within 24 hours to coordinate an institutional presentation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleMoUSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">College / Institution Name *</label>
                    <input
                      type="text"
                      required
                      value={mouForm.collegeName}
                      onChange={(e) => setMouForm({ ...mouForm, collegeName: e.target.value })}
                      placeholder="e.g. Government Engineering College"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Official Contact Person *</label>
                      <input
                        type="text"
                        required
                        value={mouForm.contactPerson}
                        onChange={(e) => setMouForm({ ...mouForm, contactPerson: e.target.value })}
                        placeholder="Dr. / Prof. Name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Designation *</label>
                      <input
                        type="text"
                        required
                        value={mouForm.designation}
                        onChange={(e) => setMouForm({ ...mouForm, designation: e.target.value })}
                        placeholder="TPO / HOD / Principal"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Official Email *</label>
                      <input
                        type="email"
                        required
                        value={mouForm.email}
                        onChange={(e) => setMouForm({ ...mouForm, email: e.target.value })}
                        placeholder="tpo@college.ac.in"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={mouForm.phone}
                        onChange={(e) => setMouForm({ ...mouForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                      Collaboration Scope / Message
                    </label>
                    <textarea
                      rows={3}
                      value={mouForm.message}
                      onChange={(e) => setMouForm({ ...mouForm, message: e.target.value })}
                      placeholder="Specify requirements: e.g., On-campus IoT Bootcamp, Center of Excellence, or Annual Placement MoU."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    <span>Send Collaboration Request</span>
                    <ArrowUpRight size={14} />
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
