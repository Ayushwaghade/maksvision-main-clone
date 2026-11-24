import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, ShieldCheck, Heart, Sparkles, MapPin } from 'lucide-react';

export const About: React.FC = () => {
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
      desc: 'Innovation is measured by results: accelerated college student graduations, operational automation, and verifiable enterprise conversion growth.',
      badge: 'PILLAR://03',
    },
  ];

  const teamMembers = [
    {
      name: 'Prajakta Sadgar',
      role: 'Lead Architect & Co-Founder',
      skills: 'Full-Stack, Distributed Systems, Cloud',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Nitin Patil',
      role: 'Head of Engineering',
      skills: 'System Design, Security, DevOps',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Ayush Muley',
      role: 'Design & 3D Interactive Director',
      skills: 'WebGL, Three.js, Product Design',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Snehal Deshmukh',
      role: 'Senior TechEd Consultant',
      skills: 'AI & ML Curriculum, IEEE Mentorship',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    },
  ];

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

  return (
    <div className="relative min-h-screen bg-[#050507] text-white pt-28 pb-24">
      {/* Hero */}
      <section className="px-6 sm:px-12 max-w-7xl mx-auto py-12 text-center md:text-left">
        <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-3">
          Our Story
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-[-0.03em] max-w-4xl text-white leading-tight">
          We're a design-led AI & digital studio turning <br className="hidden md:inline" />
          <span className="font-extrabold text-white">complex challenges into </span>
          <span className="font-extrabold text-gradient-indigo">measurable results.</span>
        </h1>
      </section>

      {/* Dotted Matrix World Map Section */}
      <section className="px-6 sm:px-12 max-w-7xl mx-auto py-16">
        <div className="bg-[#0D0E12] border border-white/10 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold">
                Global Footprint
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Founded in Khamgaon. <br />
                Operating Worldwide.
              </h3>
              <p className="text-sm text-[#8E929F] leading-relaxed">
                Founded by engineers and educators, we set out to make modern technical knowledge practical, accessible, and human. We now collaborate with universities, institutions, and enterprise clients across India and globally.
              </p>
            </div>

            {/* Dotted Matrix Map Graphic with glowing dots */}
            <div className="lg:col-span-7 h-64 sm:h-80 relative flex items-center justify-center bg-black/40 rounded-2xl border border-white/5 p-6 overflow-hidden">
              {/* Dotted matrix background pattern */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(circle, #8E929F 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />

              {/* Glowing Indicator Dots for Hub Locations */}
              <div className="relative z-10 w-full h-full flex items-center justify-around">
                {/* Node 1: Khamgaon / India HQ */}
                <div className="flex flex-col items-center group cursor-pointer">
                  <div className="relative flex items-center justify-center">
                    <span className="w-4 h-4 rounded-full bg-[#A855F7] animate-ping opacity-75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white absolute" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white mt-2">Khamgaon, IN</span>
                  <span className="text-[10px] text-[#8E929F]">Central Engineering Hub</span>
                </div>

                {/* Node 2: Partner Network */}
                <div className="flex flex-col items-center group cursor-pointer">
                  <div className="relative flex items-center justify-center">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-75" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400 absolute" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white mt-2">Pune / Mumbai</span>
                  <span className="text-[10px] text-[#8E929F]">University Alliances</span>
                </div>

                {/* Node 3: Global Clients */}
                <div className="flex flex-col items-center group cursor-pointer">
                  <div className="relative flex items-center justify-center">
                    <span className="w-3 h-3 rounded-full bg-[#A855F7] animate-pulse opacity-75" />
                    <span className="w-2 h-2 rounded-full bg-white absolute" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white mt-2">Global Remote</span>
                  <span className="text-[10px] text-[#8E929F]">Commercial Clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Value Pillars with Full-Height Vertical Divider Lines */}
      <section className="px-6 sm:px-12 max-w-7xl mx-auto py-16">
        <div className="mb-10">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            Key Highlights
          </span>
          <h2 className="text-3xl font-extrabold text-white">
            Our Core Pillars.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-white/10 rounded-2xl bg-[#0D0E12] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10">
          {valuePillars.map((p) => (
            <div key={p.badge} className="p-8 sm:p-10 space-y-4">
              <span className="text-xs font-mono text-[#A855F7] font-bold block">
                {p.badge}
              </span>
              <h3 className="text-xl font-bold text-white">{p.title}</h3>
              <p className="text-sm text-[#8E929F] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Grid: Grayscale Portrait Cards that Lift & Color on Hover */}
      <section className="px-6 sm:px-12 max-w-7xl mx-auto py-16">
        <div className="mb-10">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            The Collective
          </span>
          <h2 className="text-3xl font-extrabold text-white">
            Meet the Team Behind MaksVision.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="group bg-[#0D0E12] border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A855F7]/50"
            >
              {/* Grayscale photo that shifts to color on hover */}
              <div className="h-64 w-full overflow-hidden relative">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E12] via-transparent to-transparent" />
              </div>

              <div className="p-5">
                <h4 className="text-base font-bold text-white group-hover:text-[#A855F7] transition-colors">
                  {member.name}
                </h4>
                <div className="text-xs text-[#A855F7] font-medium mt-0.5">{member.role}</div>
                <div className="text-[11px] text-[#8E929F] mt-2 font-mono">{member.skills}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Beliefs List Separated by Subtle Horizontal Hairlines */}
      <section className="px-6 sm:px-12 max-w-5xl mx-auto py-16">
        <div className="mb-10 text-center md:text-left">
          <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold block mb-2">
            Core Beliefs
          </span>
          <h2 className="text-3xl font-extrabold text-white">
            How We Think.
          </h2>
        </div>

        <div className="border-t border-white/10 divide-y divide-white/10">
          {coreBeliefs.map((b) => (
            <div key={b.id} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline group hover:pl-2 transition-all">
              <div className="md:col-span-5 flex items-center space-x-3">
                <span className="text-xs font-mono text-[#A855F7] font-bold">{b.id}</span>
                <h4 className="text-base font-bold text-white group-hover:text-[#A855F7] transition-colors">
                  {b.title}
                </h4>
              </div>
              <div className="md:col-span-7">
                <p className="text-xs sm:text-sm text-[#8E929F] leading-relaxed">
                  {b.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
