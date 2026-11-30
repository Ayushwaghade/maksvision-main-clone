export type EventDomain = 'All' | 'AI & RAG' | 'Flutter & Mobile' | 'Python & School Tech' | 'SDLC & Career';
export type CampusRegion = 'All' | 'Nashik' | 'Shegaon' | 'Jalgaon Region';

export interface EventPhoto {
  src: string;
  caption: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  subtitle: string;
  type: 'Workshop' | 'Guest Lecture' | 'Expert Session' | 'Induction Program';
  domain: Exclude<EventDomain, 'All'>;
  region: Exclude<CampusRegion, 'All'>;
  college: string;
  city: string;
  date: string;
  audience: string;
  speakers: string[];
  coordinators?: string;
  coverImage: string;
  photos: EventPhoto[];
  description: string;
  outcomes: string[];
  technologies: string[];
}

export interface MoURecord {
  id: string;
  college: string;
  branchOrDetails: string;
  city: string;
  region: Exclude<CampusRegion, 'All'>;
  date: string;
  tier: string;
  image: string;
  summary: string;
  pillars: string[];
}

export interface InternshipTrack {
  id: string;
  role: string;
  department: string;
  mode: string;
  duration: string;
  partnerNote: string;
  skills: string[];
  deliverables: string[];
}

export interface RadarNode {
  id: CampusRegion;
  label: string;
  code: string;
  coords: string;
  x: number; // SVG percentage 0-100
  y: number; // SVG percentage 0-100
  institutions: string[];
  eventCount: number;
  mouCount: number;
  highlight: string;
}

export const radarNodes: RadarNode[] = [
  {
    id: 'All',
    label: 'All Maharashtra Network',
    code: 'NODE://ALL-REGIONS',
    coords: '19.96°N – 21.00°N',
    x: 50,
    y: 50,
    institutions: ['SITRC Nashik', 'Sandip University', 'STC Shegaon', 'ACS Kurha Kakoda', 'ACS Bodwad', 'Varangaon Schools'],
    eventCount: 10,
    mouCount: 3,
    highlight: 'Complete multi-city academic footprint across engineering campuses & junior colleges.',
  },
  {
    id: 'Nashik',
    label: 'Nashik Tech Hub',
    code: 'NODE://NSK-422213',
    coords: '19.964° N, 73.667° E',
    x: 20,
    y: 62,
    institutions: ['SITRC (Sandip Foundation)', 'Sandip University (AI & DS)'],
    eventCount: 3,
    mouCount: 1,
    highlight: 'Parallel 2-day GenAI & RAG bootcamps + AI & DS Branch MoU + Beyond Coding session.',
  },
  {
    id: 'Jalgaon Region',
    label: 'Jalgaon & Muktainagar Belt',
    code: 'NODE://JLG-425327',
    coords: '20.994° N, 76.287° E',
    x: 54,
    y: 34,
    institutions: ['ACS Kurha Kakoda', 'ACS Bodwad', 'MG Vidyalaya Varangaon', 'GS Vidyalaya Varangaon'],
    eventCount: 6,
    mouCount: 2,
    highlight: '2 Academic MoUs, Flutter Bootcamp, Python Workshop, SDLC Session & Induction 2026–27.',
  },
  {
    id: 'Shegaon',
    label: 'Shegaon Campus',
    code: 'NODE://SHG-444203',
    coords: '20.736° N, 76.614° E',
    x: 82,
    y: 48,
    institutions: ['Siddhivinayak Technical Campus (STC)'],
    eventCount: 1,
    mouCount: 0,
    highlight: 'CSESA Guest Lecture on RAG & Vector Stores in the STC Seminar Hall.',
  },
];

export const campusEvents: CampusEvent[] = [
  {
    id: 'sitrc-rag',
    title: 'Introduction to RAG (Retrieval-Augmented Generation)',
    subtitle: 'Two-Day Hands-on Workshop • Third Year B.Tech (AI & ML)',
    type: 'Workshop',
    domain: 'AI & RAG',
    region: 'Nashik',
    college: 'Sandip Institute of Technology & Research Centre (SITRC)',
    city: 'Nashik, Maharashtra',
    date: '23–24 July 2026',
    audience: '3rd Year B.Tech AI & ML',
    speakers: ['Er. Ayush A. Waghade (CTO, MaksVision)'],
    coordinators: 'Prof. Gaurav R. Savade • Prof. Vishwajit K. Barbudhe (HoD) • Dr. Amol D. Potgantwar (Principal)',
    coverImage: '/activities/sitrc/felicitation.jpg',
    description:
      'Intensive 2-day offline workshop guiding 3rd-year AI & ML students from foundational LLMs and vector embeddings to implementing real Retrieval-Augmented Generation pipelines and live quizzes.',
    outcomes: [
      'Chunking, embedding, and vector database indexing architecture',
      'Live Gemini API & Python implementation in VS Code',
      'Interactive RAG pipeline comprehension assessment',
    ],
    technologies: ['Python', 'RAG', 'LLMs', 'Vector Databases', 'Gemini API', 'Prompt Engineering'],
    photos: [
      { src: '/activities/sitrc/felicitation.jpg', caption: 'Floral bouquet felicitation with SITRC faculty in front of RAG Workshop screen' },
      { src: '/activities/sitrc/coding.jpg', caption: 'Live hands-on Python & GEMINI_API_KEY coding session in VS Code' },
      { src: '/activities/sitrc/quiz.jpg', caption: 'Interactive classroom quiz on RAG indexing pipelines' },
      { src: '/activities/sitrc/group.jpg', caption: 'Final group photograph with SITRC AI & ML students and faculty' },
    ],
  },
  {
    id: 'sitrc-genai',
    title: 'Understanding Generative AI',
    subtitle: 'Two-Day Hands-on Workshop • Second Year B.Tech (AI & ML)',
    type: 'Workshop',
    domain: 'AI & RAG',
    region: 'Nashik',
    college: 'Sandip Institute of Technology & Research Centre (SITRC)',
    city: 'Nashik, Maharashtra',
    date: '23–24 July 2026',
    audience: '2nd Year B.Tech AI & ML',
    speakers: ['Er. Amol V. Hatagale (Product & Operations Manager, MaksVision)'],
    coordinators: 'Prof. Gaurav R. Savade • Prof. Vishwajit K. Barbudhe (HoD) • Dr. Amol D. Potgantwar (Principal)',
    coverImage: '/activities/sitrc/slide-genai.jpg',
    description:
      'Parallel two-day offline workshop crafted for 2nd-year engineering students covering Generative AI vs. traditional ML, LLM mechanics, API communication, and real-world industry career tracks.',
    outcomes: [
      'How Generative AI differs from classical Machine Learning',
      'Hands-on API calls to modern foundation models in Python',
      'Embeddings, prompt engineering & applied AI career roadmap',
    ],
    technologies: ['Generative AI', 'Python', 'LLMs', 'APIs', 'Prompt Engineering', 'Embeddings'],
    photos: [
      { src: '/activities/sitrc/slide-genai.jpg', caption: 'Day 1 Opening Slide: Understanding Generative AI & Live Gemini API Demo' },
      { src: '/activities/sitrc/team-slide.jpg', caption: 'Introducing the MaksVision Leadership & Engineering Team' },
      { src: '/activities/sitrc/classroom.jpg', caption: 'Full classroom batch following along with hands-on laptops' },
      { src: '/activities/sitrc/group.jpg', caption: 'SITRC Nashik Workshop closing group photo (24 Jul 2026)' },
    ],
  },
  {
    id: 'stc-rag-lecture',
    title: 'Guest Lecture on RAG & Vector Stores',
    subtitle: 'CSESA Technical Session • Engineering, Diploma & BCA',
    type: 'Guest Lecture',
    domain: 'AI & RAG',
    region: 'Shegaon',
    college: 'Siddhivinayak Technical Campus (STC)',
    city: 'Shegaon, Maharashtra',
    date: '30 September 2026',
    audience: 'Engineering, Diploma & BCA',
    speakers: ['Mr. Ayush Waghade (CTO, MaksVision)', 'Mr. Suyog Pufolkar (Product Manager, MaksVision)'],
    coordinators: 'Organized by CSESA • Prof. V. P. Shete (Incharge) • Prof. G. G. Metkar (Coordinator)',
    coverImage: '/activities/stc/vector-store.jpg',
    description:
      'Packed seminar hall session exploring how Retrieval Augmented Generation combines external knowledge stores with Large Language Models for reliable, context-aware software.',
    outcomes: [
      'Live walkthrough: Building a Simple Vector Store from scratch',
      'Connecting external domain documents to LLMs for grounded answers',
      'Interactive Q&A with CSESA student community at STC Shegaon',
    ],
    technologies: ['RAG', 'Vector Stores', 'LLMs', 'Embeddings', 'Python'],
    photos: [
      { src: '/activities/stc/vector-store.jpg', caption: 'Live code demonstration: "Building a Simple Vector Store"' },
      { src: '/activities/stc/welcome.jpg', caption: 'Floral welcome of Ayush Waghade & Suyog Pufolkar by STC faculty' },
      { src: '/activities/stc/stage-dais.jpg', caption: 'Speakers seated on stage with STC Shegaon faculty dignitaries' },
      { src: '/activities/stc/hall.jpg', caption: 'Full Seminar Hall audience engagement at STC Shegaon' },
      { src: '/activities/stc/group.jpg', caption: 'Stage group photo with CSESA coordinators and faculty (30 Sep 2026)' },
    ],
  },
  {
    id: 'sandip-beyond-coding',
    title: 'Beyond Coding: Hidden Concepts Every Engineer Must Know',
    subtitle: 'Industry Readiness & Engineering Mindset Session',
    type: 'Expert Session',
    domain: 'SDLC & Career',
    region: 'Nashik',
    college: 'Sandip University',
    city: 'Nashik, Maharashtra',
    date: '11 February 2026',
    audience: 'Engineering Undergraduates',
    speakers: ['MaksVision Engineering Leadership'],
    coverImage: '/activities/sandip-beyond/felicitation.jpg',
    description:
      'Bridging the gap between classroom syntax and production engineering — covering system thinking, clean architecture, debugging discipline, and real-world software teamwork.',
    outcomes: [
      'What companies actually evaluate beyond DSA & textbook syntax',
      'Engineering habits for scalable software delivery',
      'Speaker shawl felicitation & interactive student Q&A',
    ],
    technologies: ['System Thinking', 'Clean Architecture', 'Git Workflows', 'Engineering Mindset'],
    photos: [
      { src: '/activities/sandip-beyond/felicitation.jpg', caption: 'Shawl felicitation by Sandip University faculty (11 Feb 2026)' },
      { src: '/activities/sandip-beyond/group.jpg', caption: 'Group photo with Sandip University students and faculty' },
      { src: '/activities/sandip-beyond/classroom.jpg', caption: 'Classroom presentation during the TechSandip session' },
    ],
  },
  {
    id: 'acs-flutter',
    title: 'Wings of Flutter — Hands-on Mobile App Workshop',
    subtitle: 'Cross-Platform UI & Mobile Development Bootcamp',
    type: 'Workshop',
    domain: 'Flutter & Mobile',
    region: 'Jalgaon Region',
    college: 'Arts, Commerce & Science College, Kurha Kakoda',
    city: 'Kurha Kakoda, Jalgaon',
    date: 'Academic Session 2025–26',
    audience: 'Computer Science Students',
    speakers: ['MaksVision Mobile & Product Team'],
    coverImage: '/activities/flutter/certs.jpg',
    description:
      'Hands-on Computer Science lab workshop introducing students to Flutter widget trees, stateful UI composition, and shipping cross-platform Android/iOS interfaces.',
    outcomes: [
      'Built working Flutter mobile interfaces directly in the CS lab',
      'Certificate distribution ceremony for all participating students',
      'Floral welcome & faculty collaboration with the CS Department',
    ],
    technologies: ['Flutter', 'Dart', 'Cross-Platform UI', 'State Management'],
    photos: [
      { src: '/activities/flutter/certs.jpg', caption: 'Floral welcome & outdoor certificate distribution group photo' },
      { src: '/activities/flutter/slides.jpg', caption: 'Presenting "Wings of Flutter" inside the Computer Science Lab' },
      { src: '/activities/flutter/lab.jpg', caption: 'Students actively taking notes during the Flutter session' },
    ],
  },
  {
    id: 'acs-induction',
    title: 'Induction Program 2026–27: Career Opportunities in IT',
    subtitle: 'First-Year Student Orientation & Tech Roadmap',
    type: 'Induction Program',
    domain: 'SDLC & Career',
    region: 'Jalgaon Region',
    college: 'Arts, Commerce & Science College, Kurha Kakoda',
    city: 'Kurha Kakoda, Jalgaon',
    date: '18 August 2026',
    audience: 'First-Year Incoming Batch (2026–27)',
    speakers: ['Er. Amol V. Hatagale & MaksVision Team'],
    coverImage: '/activities/induction/collage.jpg',
    description:
      'Guiding incoming 2026–27 college students on IT industry career opportunities, skill roadmaps from Day 1 of college, and how industry-academia collaboration shapes employability.',
    outcomes: [
      'Structured 3-year skill roadmap for incoming undergraduate students',
      'Overview of software engineering, AI, cloud & product roles',
      'Featured on ACS College Kurha Kakoda official announcements',
    ],
    technologies: ['IT Career Roadmap', 'Software Industry Overview', 'Skill Development'],
    photos: [
      { src: '/activities/induction/collage.jpg', caption: 'Multi-moment collage from Induction Program 2026–27' },
      { src: '/activities/induction/overview.jpg', caption: 'MaksVision Company Overview slide & student classroom' },
      { src: '/activities/induction/audience.jpg', caption: 'Engaged incoming batch at ACS Kurha Kakoda (18 Aug 2026)' },
      { src: '/activities/induction/thankyou.jpg', caption: 'Closing remarks with faculty and chalkboard banner' },
      { src: '/activities/induction/fb-post.jpg', caption: 'Official Facebook coverage by ACS College, Kurha Kakoda' },
    ],
  },
  {
    id: 'acs-sdlc',
    title: 'Requirement to Release — Software Lifecycle Session',
    subtitle: 'Expert Session on Production SDLC',
    type: 'Expert Session',
    domain: 'SDLC & Career',
    region: 'Jalgaon Region',
    college: 'Arts, Commerce & Science College, Kurha Kakoda',
    city: 'Kurha Kakoda, Jalgaon',
    date: 'Academic Session 2025–26',
    audience: 'CS & IT Students',
    speakers: ['MaksVision Engineering Team'],
    coverImage: '/activities/sdlc/session.jpg',
    description:
      'Walking students through how real software products go from initial client requirement gathering, architecture planning, and QA testing all the way to cloud release.',
    outcomes: [
      'Understanding client requirements vs. technical specifications',
      'Version control, staging environments, and release pipelines',
      'Live Q&A with students and department faculty',
    ],
    technologies: ['SDLC', 'Agile Sprints', 'Requirement Analysis', 'Release Management'],
    photos: [
      { src: '/activities/sdlc/session.jpg', caption: 'Lab presentation on "Requirement to Release" at ACS Kurha Kakoda' },
      { src: '/activities/sdlc/group.jpg', caption: 'Group photo on the college steps with students and MaksVision team' },
    ],
  },
  {
    id: 'varangaon-python',
    title: 'Hands-On Python Programming Workshop',
    subtitle: 'Foundational Coding & Real-World Python Scripting',
    type: 'Workshop',
    domain: 'Python & School Tech',
    region: 'Jalgaon Region',
    college: 'Mahatma Gandhi Vidyalaya & Jr. College',
    city: 'Varangaon, Maharashtra',
    date: '19 July 2025',
    audience: 'Junior College & High School Students',
    speakers: ['MaksVision Team (Ayush, Amol, Jaydip, Suyog)'],
    coverImage: '/activities/python/collage1.jpg',
    description:
      'Interactive coding bootcamp introducing junior college students to Python syntax, loops, logic building, VS Code workflows, and how Python powers AI and web systems.',
    outcomes: [
      'Live Python coding demos (`loop.py`, `pyramid.py`, `ai.py`) in VS Code',
      'Explaining high-level programming concepts in an approachable way',
      'Encouraging early tech curiosity among junior college learners',
    ],
    technologies: ['Python', 'VS Code', 'Logic Building', 'Scripting'],
    photos: [
      { src: '/activities/python/collage1.jpg', caption: 'Team with faculty & Python Workshop presentation slide' },
      { src: '/activities/python/collage2.jpg', caption: 'Presenting "Shaping Tomorrow with clear Vision" to students' },
      { src: '/activities/python/vscode.jpg', caption: 'Faculty interaction in front of live VS Code Python files (19 Jul 2025)' },
      { src: '/activities/python/stage.jpg', caption: 'Full classroom presentation showcasing Maksvision platform' },
    ],
  },
  {
    id: 'varangaon-school-tech',
    title: 'Empowering Young Minds Through Technology',
    subtitle: 'School Computer Lab Outreach Workshop',
    type: 'Workshop',
    domain: 'Python & School Tech',
    region: 'Jalgaon Region',
    college: 'Nath Education Society, Gangadhar Sandu Vidyalaya',
    city: 'Varangaon, Maharashtra',
    date: 'Community Outreach',
    audience: 'School Computer Lab Students',
    speakers: ['MaksVision Outreach Mentors'],
    coverImage: '/activities/school-tech/lab.jpg',
    description:
      'Interactive technology orientation workshop inside the school computer lab helping young students explore how software, coding, and digital tools shape the modern world.',
    outcomes: [
      'Hands-on orientation on desktop lab systems',
      'Inspiring curiosity in STEM and software engineering early',
    ],
    technologies: ['Computing Fundamentals', 'Digital Literacy', 'STEM Mentorship'],
    photos: [
      { src: '/activities/school-tech/lab.jpg', caption: 'Mentoring students directly in the school computer lab' },
    ],
  },
  {
    id: 'lab-beyond-coding',
    title: 'Beyond Coding — Partner Lab Session',
    subtitle: 'Software Engineering Fundamentals & Career Prep',
    type: 'Expert Session',
    domain: 'SDLC & Career',
    region: 'Jalgaon Region',
    college: 'Partner College Computer Lab',
    city: 'Maharashtra',
    date: 'Academic Outreach',
    audience: 'Undergraduate Students',
    speakers: ['MaksVision Technical Speaker'],
    coverImage: '/activities/beyond-lab/session.jpg',
    description:
      'Delivering "Beyond Coding: Hidden Concepts Every Engineer Must Know" directly inside a partner institution’s computer lab with faculty participation.',
    outcomes: [
      'Practical breakdown of industry expectations for fresh graduates',
      'Interactive discussion with faculty and computer lab batch',
    ],
    technologies: ['Engineering Concepts', 'Software Design', 'Career Readiness'],
    photos: [
      { src: '/activities/beyond-lab/session.jpg', caption: 'Two-angle classroom session on "Beyond Coding"' },
    ],
  },
];

export const mouRecords: MoURecord[] = [
  {
    id: 'mou-sandip-aids',
    college: 'Sandip University (AI & DS Branch)',
    branchOrDetails: 'Department of Artificial Intelligence & Data Science',
    city: 'Nashik, Maharashtra',
    region: 'Nashik',
    date: '24 July 2026',
    tier: 'ACADEMIC & AI SKILL ACCORD',
    image: '/activities/mou/mou-sandip-aids.jpg',
    summary:
      'Formal industry-academia Memorandum of Understanding signed alongside faculty leadership during our intensive Generative AI & RAG workshop week in Nashik.',
    pillars: [
      'Hands-on Generative AI, LLM & RAG technical workshops',
      'Real-world industry project mentorship for B.Tech cohorts',
      'Direct technical evaluation & internship pathways',
    ],
  },
  {
    id: 'mou-acs-kurha',
    college: 'Arts, Commerce & Science College',
    branchOrDetails: 'Kurha Kakoda, Tal. Muktainagar',
    city: 'Dist. Jalgaon, Maharashtra',
    region: 'Jalgaon Region',
    date: 'Active Multi-Program Accord',
    tier: 'STRATEGIC CAMPUS PARTNER',
    image: '/activities/mou/mou-acs-kurha.jpg',
    summary:
      'Deep multi-event collaboration encompassing formal MoU signing, Induction Program 2026–27 orientation, "Wings of Flutter" hands-on bootcamp, and SDLC expert sessions.',
    pillars: [
      'Annual First-Year IT Career Induction Programs',
      'Certified hands-on workshops (Flutter, SDLC, Modern Dev)',
      'Joint technical skill elevation for rural & semi-urban talent',
    ],
  },
  {
    id: 'mou-acs-bodwad',
    college: 'Arts, Commerce & Science College',
    branchOrDetails: 'Bodwad Campus Partnership',
    city: 'Bodwad, Dist. Jalgaon',
    region: 'Jalgaon Region',
    date: 'Active Accord',
    tier: 'INDUSTRY-ACADEMIA MOU',
    image: '/activities/mou/mou-acs-bodwad.jpg',
    summary:
      'Official MoU document exchange with college leadership focused on equipping undergraduate students with practical software engineering skills and career readiness.',
    pillars: [
      'Curriculum-bridging industry seminars & coding labs',
      'Student project guidance & viva readiness support',
      'Internship nomination pipeline for meritorious learners',
    ],
  },
];

export const internshipTracks: InternshipTrack[] = [
  {
    id: 'track-ai',
    role: 'Generative AI & RAG Systems Intern',
    department: 'AI & LLM Engineering',
    mode: 'Hybrid / Sprint-Based',
    duration: '3 to 6 Months',
    partnerNote: 'Joint Certification w/ Industry Partners',
    skills: ['Python', 'RAG Pipelines', 'Gemini API', 'Vector Stores', 'FastAPI'],
    deliverables: [
      'Build & benchmark custom retrieval-augmented generation backends',
      'Optimize prompt orchestration & document chunking pipelines',
      'Collaborate directly with CTO & senior engineers via Git PRs',
    ],
  },
  {
    id: 'track-fullstack',
    role: 'Full-Stack Web & Cloud Developer Intern',
    department: 'Product Engineering',
    mode: 'Hybrid / Live Client Repos',
    duration: '3 to 6 Months',
    partnerNote: 'Production Code Review Included',
    skills: ['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL / MongoDB'],
    deliverables: [
      'Ship responsive UI modules and REST APIs for live platforms',
      'Write clean, type-safe TypeScript validated in CI builds',
      'Participate in real requirement-to-release product sprints',
    ],
  },
  {
    id: 'track-mobile',
    role: 'Flutter Cross-Platform Mobile Intern',
    department: 'Mobile App Studio',
    mode: 'Hybrid / Lab-Backed',
    duration: '3 to 6 Months',
    partnerNote: 'Hands-on App Store Pipeline',
    skills: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'Responsive UI'],
    deliverables: [
      'Translate Figma wireframes into smooth 60fps Flutter screens',
      'Integrate authentication, real-time notifications & API state',
      'Prepare production builds & deployment documentation',
    ],
  },
  {
    id: 'track-iot',
    role: 'IoT & Embedded Telemetry Intern',
    department: 'Connected Hardware Systems',
    mode: 'Lab & Cloud Sync',
    duration: '3 to 6 Months',
    partnerNote: 'Hardware + Cloud Dashboard',
    skills: ['ESP32', 'Embedded C/C++', 'MQTT', 'WebSockets', 'Cloud Dashboards'],
    deliverables: [
      'Connect sensor telemetry streams to real-time cloud dashboards',
      'Test low-latency MQTT brokers & edge device synchronization',
      'Document schematic & firmware architecture cleanly',
    ],
  },
];

export const marqueeTopRow: EventPhoto[] = [
  { src: '/activities/sitrc/coding.jpg', caption: 'SITRC Nashik • Live Gemini API Coding' },
  { src: '/activities/stc/vector-store.jpg', caption: 'STC Shegaon • Vector Store Demo' },
  { src: '/activities/flutter/slides.jpg', caption: 'ACS Kurha Kakoda • Wings of Flutter' },
  { src: '/activities/python/vscode.jpg', caption: 'Varangaon • Python Workshop (Jul 2025)' },
  { src: '/activities/induction/overview.jpg', caption: 'ACS Kurha Kakoda • Induction 2026–27' },
  { src: '/activities/sdlc/session.jpg', caption: 'ACS Kurha Kakoda • Requirement to Release' },
  { src: '/activities/sitrc/quiz.jpg', caption: 'SITRC Nashik • Interactive RAG Quiz' },
  { src: '/activities/school-tech/lab.jpg', caption: 'GS Vidyalaya Varangaon • School Lab' },
];

export const marqueeBottomRow: EventPhoto[] = [
  { src: '/activities/stc/group.jpg', caption: 'STC Shegaon • CSESA Team & Speakers' },
  { src: '/activities/sitrc/group.jpg', caption: 'SITRC Nashik • AI/ML Batch Group Photo' },
  { src: '/activities/flutter/certs.jpg', caption: 'ACS Kurha Kakoda • Flutter Certificates' },
  { src: '/activities/internships/certificates.jpg', caption: 'MaksVision × AI Story • Intern Certificates' },
  { src: '/activities/sandip-beyond/felicitation.jpg', caption: 'Sandip University • Felicitation (Feb 2026)' },
  { src: '/activities/mou/mou-sandip-aids.jpg', caption: 'Sandip University (AI&DS) • MoU Signed' },
  { src: '/activities/mou/mou-acs-kurha.jpg', caption: 'ACS Kurha Kakoda • MoU Signed' },
  { src: '/activities/mou/mou-acs-bodwad.jpg', caption: 'ACS Bodwad • MoU Signed' },
];
