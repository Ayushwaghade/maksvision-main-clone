import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Compass, Terminal } from 'lucide-react';
import Particle404Canvas from '../components/Particle404Canvas';

export const NotFound: React.FC = () => {
  const location = useLocation();

  const quickRoutes = [
    { label: 'Services', to: '/services' },
    { label: 'Our Work', to: '/ourwork' },
    { label: 'Activities', to: '/activities' },
    { label: 'Company', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <div className="relative min-h-screen bg-[#050507] text-white pt-20 pb-14 lg:pt-24 lg:pb-20 overflow-hidden flex flex-col items-center justify-center">
      {/* Ambient Radial Glows */}
      <div className="absolute top-12 lg:top-16 left-1/2 -translate-x-1/2 w-[360px] sm:w-[620px] lg:w-[820px] h-[240px] sm:h-[320px] lg:h-[420px] bg-gradient-to-b from-[#A855F7]/20 via-[#7E22CE]/10 to-transparent blur-[90px] lg:blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[300px] sm:w-[440px] lg:w-[560px] h-[180px] lg:h-[260px] bg-[#38BDF8]/10 blur-[80px] lg:blur-[120px] pointer-events-none rounded-full" />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex flex-col items-center text-center">
        {/* Top Telemetry Pill Badge (Soft-Square) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-md bg-[#0D0E12] border border-[#A855F7]/35 text-[10px] sm:text-[11px] font-mono tracking-widest text-[#A855F7] uppercase font-semibold mb-1 sm:mb-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-ping" />
          <span>ERROR://404 • SECTOR_NOT_FOUND</span>
        </motion.div>

        {/* Giant Interactive 3D Particle "404" Canvas */}
        <div className="relative w-full h-[200px] sm:h-[300px] md:h-[340px] lg:h-[400px] my-1 sm:my-2 select-none">
          <Particle404Canvas className="w-full h-full cursor-crosshair" />
          <span className="sr-only">404</span>
        </div>

        {/* Copy & Navigation Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="max-w-xl space-y-4 sm:space-y-5 -mt-1 sm:-mt-2 w-full"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D0E12] border border-white/10 text-[10px] sm:text-[11px] font-mono text-[#8E929F] max-w-full">
            <Terminal size={12} className="text-[#A855F7] shrink-0" />
            <span className="truncate max-w-[230px] sm:max-w-sm">
              REQUESTED_PATH: <span className="text-white">{location.pathname}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Lost in the{' '}
            <span className="text-gradient-indigo">Particle Mesh.</span>
          </h1>

          <p className="text-xs sm:text-sm lg:text-base text-[#8E929F] leading-relaxed">
            The route you entered doesn’t exist or was moved to another node. Move your cursor across the 3D 404 field above or jump back to an active system below.
          </p>

          {/* Primary Editorial CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="btn-editorial group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-bold uppercase tracking-wider shadow-xl shadow-[#A855F7]/30 transition-all hover:scale-105"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/ourwork"
              className="btn-editorial w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/15 transition-all"
            >
              <span>Explore Builds</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Quick Route Switcher Row (Soft-Square Multi-Button Row) */}
          <div className="pt-6 border-t border-white/10 flex flex-col items-center gap-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E929F] flex items-center gap-1.5">
              <Compass size={12} className="text-[#A855F7]" />
              <span>Quick Sector Jump</span>
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {quickRoutes.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-3.5 py-1.5 rounded-lg bg-[#0D0E12] hover:bg-[#A855F7]/15 border border-white/10 hover:border-[#A855F7]/50 text-xs font-mono text-[#8E929F] hover:text-white transition-all"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
