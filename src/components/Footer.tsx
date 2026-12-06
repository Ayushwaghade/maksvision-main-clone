import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react';
import { FaLinkedin, FaInstagram, FaWhatsapp, FaGithub } from 'react-icons/fa';
import AstronautVisual from './AstronautVisual';
import logoWhite from '../logo-white.svg';

export const Footer: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: true,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZone: 'Asia/Kolkata',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-[#050507] pt-8 lg:pt-12 pb-0 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* ========================================================================= */}
        {/* CTA BANNER WITH ASTRONAUT & DARK PURPLE/INDIGO SILK WAVE CONTAINER       */}
        {/* ========================================================================= */}
        <div className="relative rounded-2xl lg:rounded-3xl p-6 sm:p-10 lg:p-14 mb-12 lg:mb-20 overflow-hidden bg-gradient-to-r from-[#16162C] via-[#211E4E] to-[#121324] border border-white/10 shadow-2xl">
          {/* Ambient silk wave glows */}
          <div className="absolute -left-20 -top-20 w-60 h-60 lg:w-96 lg:h-96 rounded-full bg-[#A855F7]/25 blur-3xl pointer-events-none" />
          <div className="absolute right-10 bottom-0 w-52 h-52 lg:w-80 lg:h-80 rounded-full bg-[#9333EA]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left text & CTA */}
            <div className="lg:col-span-8 space-y-5 lg:space-y-6 text-center lg:text-left">
              <span className="text-xs font-mono tracking-widest text-[#A855F7] uppercase font-semibold">
                Start a Conversation
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Let's Create Something <br />
                <span className="text-gradient-indigo">That Matters.</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#8E929F] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Whether launching a pioneering AI platform, enterprise software, or mentoring the next generation of engineers — we're ready.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="btn-editorial group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#A855F7]/30 hover:scale-105"
                >
                  <span>Start Project</span>
                  <div className="w-6 h-6 rounded-[2px] bg-white/20 flex items-center justify-center transition-transform group-hover:rotate-45">
                    <ArrowUpRight size={13} className="text-white" />
                  </div>
                </Link>
                <Link
                  to="/ourwork"
                  className="btn-editorial w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-colors"
                >
                  Explore Our Work ↗
                </Link>
              </div>
            </div>

            {/* Right: Floating Astronaut in Space Visual */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <AstronautVisual className="w-44 h-44 sm:w-60 sm:h-60 lg:w-80 lg:h-80" />
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4-COLUMN FOOTER NAVIGATION & LIVE CLOCK TELEMETRY                         */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 lg:pb-16 border-b border-white/5">
          {/* Column 1: Brand & Live Clock */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img src={logoWhite} alt="MaksVision logo" className="h-7 w-auto" />
              <span className="font-extrabold text-xl tracking-tight text-white">MAKSVISION</span>
              <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
            </div>
            <p className="text-xs text-[#8E929F] max-w-xs leading-relaxed">
              Engineering-led digital studio architecting advanced 3D web systems, enterprise architectures, and clinical intelligence platforms.
            </p>

            {/* Live Clock Telemetry Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0D0E12] border border-white/10 text-[11px] font-mono text-[#8E929F]">
              <Clock size={12} className="text-[#A855F7]" />
              <span>IST</span>
              <span className="text-white font-semibold tabular-nums">{time || '12:00:00 PM'}</span>
              <span className="text-white/30">|</span>
              <span className="flex items-center gap-1">
                <MapPin size={10} /> IN
              </span>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#8E929F]">
              <Mail size={13} className="text-[#A855F7]" />
              <a
                href="mailto:maksvisionofficial@gmail.com"
                className="text-sm text-white hover:text-[#A855F7] transition-colors font-mono"
              >
                maksvisionofficial@gmail.com
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono tracking-widest text-[#8E929F] uppercase font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-[#8E929F]">
              <li><Link to="/services" className="hover:text-white transition-colors">Product Design</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Full-Stack Development</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">GTM & Growth Strategy</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Healthcare & Clinical Apps</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">AI & Neural Networks</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">IoT & Cloud Architecture</Link></li>
            </ul>
          </div>

          {/* Column 3: Builds & Campus */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono tracking-widest text-[#8E929F] uppercase font-semibold">
              Ecosystem &amp; Builds
            </h4>
            <ul className="space-y-2 text-sm text-[#8E929F]">
              <li><Link to="/ourwork" className="hover:text-white transition-colors">Selected Builds &amp; R&amp;D</Link></li>
              <li><Link to="/activities" className="hover:text-white transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" /> <span>College Workshops</span></Link></li>
              <li><Link to="/activities" className="hover:text-white transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" /> <span>NextGen Internships</span></Link></li>
              <li><Link to="/activities" className="hover:text-white transition-colors flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> <span>Institutional MoUs</span></Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Company Mission</Link></li>
            </ul>
          </div>

          {/* Column 4: Social Channels */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono tracking-widest text-[#8E929F] uppercase font-semibold">
              Social
            </h4>
            <ul className="space-y-2 text-sm text-[#8E929F]">
              <li>
                <a
                  href="https://www.linkedin.com/company/maskvision-edutech-it-servises"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FaLinkedin size={14} /> <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/maksvisionofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FaInstagram size={14} /> <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919156333691"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FaWhatsapp size={14} /> <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FaGithub size={14} /> <span>GitHub</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM COPYRIGHT & VERSION BAR                                            */}
        {/* ========================================================================= */}
        <div className="relative pt-6 lg:pt-10 pb-4 flex flex-col items-center">
          <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left text-[11px] sm:text-xs text-[#8E929F]">
            <p>© 2025 MaksVision Edu Tech and IT Services. All rights reserved.</p>
            <p className="font-mono text-[10px] sm:text-[11px]">VERSION://3.0.0_3D</p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FULL-WIDTH WATERMARK LOGO WITH LEFT/RIGHT PADDING & ZERO VERTICAL PADDING */}
      {/* ========================================================================= */}
      <div className="w-full px-4 sm:px-10 md:px-16 lg:px-28 overflow-hidden pointer-events-none select-none leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1000 112"
          className="w-full h-auto block"
          preserveAspectRatio="xMidYMid meet"
        >
          <text
            x="500"
            y="109"
            textAnchor="middle"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            className="font-sans font-black uppercase tracking-[-0.04em] fill-white/[0.06]"
            style={{ fontSize: '150px' }}
          >
            MAKSVISION
          </text>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
