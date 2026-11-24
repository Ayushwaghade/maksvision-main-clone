import React from 'react';

export const AstronautVisual: React.FC<{ className?: string }> = ({ className = 'w-72 h-72' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Ambient background glow */}
      <div className="absolute w-48 h-48 rounded-full bg-[#A855F7]/20 blur-3xl pointer-events-none" />

      {/* High-contrast Monochrome Astronaut Vector */}
      <svg
        viewBox="0 0 200 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(91,88,235,0.25)] animate-float"
      >
        {/* Tether line */}
        <path
          d="M120 180 C 140 220, 190 230, 220 250"
          stroke="rgba(255, 255, 255, 0.4)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Life support backpack */}
        <rect x="58" y="75" width="84" height="90" rx="16" fill="#181A22" stroke="#333745" strokeWidth="2" />
        <rect x="70" y="85" width="60" height="20" rx="6" fill="#0D0E12" />
        <circle cx="85" cy="120" r="6" fill="#A855F7" />
        <circle cx="115" cy="120" r="6" fill="#7E22CE" />

        {/* Suit Torso */}
        <path
          d="M68 95 C 68 85, 132 85, 132 95 L 140 160 C 140 170, 60 170, 60 160 Z"
          fill="#E5E7EB"
        />
        {/* Chest Plate Detail */}
        <rect x="80" y="105" width="40" height="35" rx="4" fill="#1F2937" />
        <line x1="88" y1="115" x2="112" y2="115" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" />
        <line x1="88" y1="123" x2="104" y2="123" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />

        {/* Helmet */}
        <circle cx="100" cy="55" r="34" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="2" />
        {/* Visor with purple/indigo reflection */}
        <ellipse cx="100" cy="55" rx="24" ry="20" fill="#0D0E12" />
        <path
          d="M82 45 C 92 40, 115 42, 120 52 C 112 50, 95 48, 82 45 Z"
          fill="#A855F7"
          opacity="0.8"
        />
        <circle cx="92" cy="50" r="3" fill="#FFFFFF" opacity="0.6" />

        {/* Left Arm */}
        <path
          d="M68 95 C 45 105, 35 130, 48 150 L 58 144 C 50 128, 58 112, 74 105 Z"
          fill="#E5E7EB"
        />
        {/* Left Glove */}
        <ellipse cx="46" cy="154" rx="8" ry="9" fill="#374151" transform="rotate(-15 46 154)" />

        {/* Right Arm - Reaching forward toward light */}
        <path
          d="M132 95 C 155 102, 175 115, 185 135 L 175 142 C 168 126, 150 115, 128 108 Z"
          fill="#E5E7EB"
        />
        {/* Right Glove */}
        <ellipse cx="188" cy="138" rx="8" ry="9" fill="#374151" transform="rotate(20 188 138)" />

        {/* Legs */}
        <path
          d="M75 165 L 68 215 C 68 220, 85 220, 88 215 L 94 165 Z"
          fill="#D1D5DB"
        />
        {/* Left Boot */}
        <path d="M62 215 L 88 215 C 88 225, 60 225, 62 215 Z" fill="#1F2937" />

        <path
          d="M106 165 L 112 215 C 112 220, 129 220, 132 215 L 125 165 Z"
          fill="#D1D5DB"
        />
        {/* Right Boot */}
        <path d="M112 215 L 138 215 C 138 225, 110 225, 112 215 Z" fill="#1F2937" />
      </svg>
    </div>
  );
};

export default AstronautVisual;
