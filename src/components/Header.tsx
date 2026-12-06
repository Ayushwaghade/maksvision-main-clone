import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ArrowUpRight, 
  ChevronDown, 
  Code2, 
  Cpu, 
  Boxes, 
  Activity, 
  BarChart3, 
  Network, 
  Menu, 
  X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoWhite from '../logo-white.svg';

export const Header: React.FC = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setServicesDropdown(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Work', path: '/ourwork' },
    { label: 'Services', path: '/services', hasDropdown: true },
    { label: 'Activities', path: '/activities' },
    { label: 'Company', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const serviceGrid = [
    { title: 'Product Design', icon: <Boxes size={16} />, desc: 'UI/UX & 3D Web Systems' },
    { title: 'Development', icon: <Code2 size={16} />, desc: 'Modern Full-Stack Engineering' },
    { title: 'GTM Strategy', icon: <BarChart3 size={16} />, desc: 'Growth, SEO & Metrics' },
    { title: 'Healthcare Apps', icon: <Activity size={16} />, desc: 'Clinical Portals & HIPAA' },
    { title: 'AI Development', icon: <Cpu size={16} />, desc: 'Neural Networks & Models' },
    { title: 'IoT Development', icon: <Network size={16} />, desc: 'Connected Devices & Cloud' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-10 transition-all duration-300 border-b ${
        isScrolled
          ? 'py-3 lg:py-3.5 bg-[#050507]/[0.05] backdrop-blur-2xl backdrop-saturate-150 border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.2)]'
          : 'py-4 lg:py-5 bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Logo & Wordmark on Left */}
        <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
          <img
            src={logoWhite}
            alt="MaksVision logo"
            className="h-5 sm:h-6 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-[#A855F7] transition-colors">
            MAKSVISION<span className="text-[#A855F7]">.</span>
          </span>
        </Link>

        {/* 5 Centered Text Links */}
        <nav className="hidden md:flex items-center space-x-8 relative">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;

            if (link.hasDropdown) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setServicesDropdown(true)}
                  onMouseLeave={() => setServicesDropdown(false)}
                >
                  <Link
                    to={link.path}
                    className={`text-sm tracking-wide transition-colors flex items-center gap-1 py-2 ${
                      isActive || servicesDropdown
                        ? 'text-white font-medium'
                        : isScrolled
                          ? 'text-white/90 hover:text-white'
                          : 'text-[#8E929F] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-[#A855F7]' : ''}`}
                    />
                  </Link>

                  {/* Mega-Menu Dropdown */}
                  <AnimatePresence>
                    {servicesDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] bg-[#0D0E12]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl grid grid-cols-12 gap-6"
                      >
                        {/* Featured "Latest Build" Card on Left */}
                        <div className="col-span-5 bg-black/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between group/card hover:border-[#A855F7]/40 transition-colors">
                          <div>
                            <span className="text-[10px] font-mono tracking-widest text-[#A855F7] uppercase block mb-2 font-semibold">
                              Studio Showcase
                            </span>
                            <div className="h-28 rounded-lg bg-gradient-to-tr from-[#7E22CE]/40 to-[#16162C]/60 border border-white/5 flex items-center justify-center p-3 mb-3">
                              <span className="text-xs font-mono text-white/80">3D Particle Morphing Engine</span>
                            </div>
                            <h4 className="text-sm font-bold text-white group-hover/card:text-[#A855F7] transition-colors">
                              MaksVision 3D WebGL
                            </h4>
                            <p className="text-[11px] text-[#8E929F] mt-1 leading-relaxed">
                              Custom Three.js &amp; GLSL point-cloud engine with spring physics.
                            </p>
                          </div>
                          <Link
                            to="/ourwork"
                            className="mt-4 inline-flex items-center gap-1 text-xs text-[#A855F7] font-semibold hover:underline"
                          >
                            <span>View selected builds</span>
                            <ArrowUpRight size={13} />
                          </Link>
                        </div>

                        {/* 2x3 Icon Grid of Services on Right */}
                        <div className="col-span-7 grid grid-cols-2 gap-3">
                          {serviceGrid.map((svc) => (
                            <Link
                              key={svc.title}
                              to="/services"
                              className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all group/item"
                            >
                              <div className="flex items-center space-x-2 text-white group-hover/item:text-[#A855F7] transition-colors">
                                <span className="text-[#A855F7]">{svc.icon}</span>
                                <span className="text-xs font-semibold">{svc.title}</span>
                              </div>
                              <p className="text-[10px] text-[#8E929F] mt-1 pl-6 leading-tight">
                                {svc.desc}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.label}
                to={link.path}
                className={`text-sm tracking-wide transition-colors ${
                  isActive
                    ? 'text-white font-medium'
                    : isScrolled
                      ? 'text-white/90 hover:text-white'
                      : 'text-[#8E929F] hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Editorial CTA Button with Corner Brackets */}
        <div className="hidden sm:flex items-center">
          <Link
            to="/contact"
            className="btn-editorial group inline-flex items-center gap-3 px-5 py-2 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-semibold tracking-wide transition-all duration-300 shadow-lg shadow-[#A855F7]/25"
          >
            <span>Start Your Project</span>
            <div className="w-5 h-5 rounded-[2px] bg-white/20 flex items-center justify-center transition-transform group-hover:rotate-45">
              <ArrowUpRight size={12} className="text-white" />
            </div>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 -mr-1 text-[#8E929F] hover:text-white transition-colors"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden mt-3 bg-[#0D0E12]/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-5 space-y-1 shadow-2xl"
          >
            {navLinks.map((l) => {
              const isActive = location.pathname === l.path;
              return (
                <Link
                  key={l.label}
                  to={l.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between text-sm py-2.5 border-b border-white/5 last:border-b-0 transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-[#8E929F] hover:text-white'
                  }`}
                >
                  <span>{l.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-editorial w-full py-3 bg-[#A855F7] text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                Start Your Project <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
