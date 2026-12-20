import React from 'react';
import { ArrowLeft } from 'lucide-react';

export type AppPageId = 'trang-chu' | 'so-do' | 'ma-qr' | 'danh-muc' | 'thu-thach';

export const ColorfulVietnamFlag: React.FC<{ className?: string }> = ({
  className = 'w-7 h-5'
}) => (
  <svg
    viewBox="0 0 36 24"
    className={`shrink-0 drop-shadow-xs ${className}`}
    aria-label="Quốc kỳ Việt Nam"
    role="img"
  >
    <path
      d="M2 2 C10 0.5, 18 3.5, 34 2 L34 21 C26 22.5, 14 19.5, 2 21 Z"
      fill="#DA251D"
      stroke="#991B1B"
      strokeWidth="0.7"
    />
    <polygon
      points="18,5.2 19.6,10.1 24.8,10.1 20.6,13.1 22.2,18 18,15 13.8,18 15.4,13.1 11.2,10.1 16.4,10.1"
      fill="#FFCD00"
    />
  </svg>
);

/* Intricate pure-vector Dong Son Bronze Drum & Flying Chim Lac SVG Graphic */
export const VectorDongSonDrum: React.FC<{ className?: string }> = ({
  className = 'w-32 h-32'
}) => (
  <svg
    viewBox="0 0 200 200"
    className={className}
    fill="none"
    aria-hidden="true"
  >
    {/* Outer emerald & gold rings */}
    <circle cx="100" cy="100" r="95" fill="#FEF7E6" stroke="#B45309" strokeWidth="2.5" />
    <circle cx="100" cy="100" r="88" stroke="#15803D" strokeWidth="2" strokeDasharray="3 3" />
    <circle cx="100" cy="100" r="80" stroke="#DA251D" strokeWidth="1.5" />

    {/* 6 Flying Chim Lac birds & geometric motifs around outer ring */}
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 100 100)`}>
        {/* Stylized Chim Lac silhouette */}
        <path
          d="M100 24 C108 22, 118 25, 124 31 L113 31 C116 36, 120 40, 125 42 L109 37 L101 41 L104 33 L92 29 Z"
          fill="#9A3412"
        />
        <circle cx="102" cy="27.5" r="1.4" fill="#FFCD00" />
        {/* Lotus petal divider */}
        <path d="M144 45 L150 38 L153 47 Z" fill="#15803D" opacity="0.85" />
      </g>
    ))}

    {/* Inner Sunburst Ring */}
    <circle cx="100" cy="100" r="56" fill="#FDF2D6" stroke="#D97706" strokeWidth="1.8" />
    <circle cx="100" cy="100" r="48" stroke="#DA251D" strokeWidth="1.2" strokeDasharray="4 2" />

    {/* 12-Ray Radiant Dong Son Sun Star */}
    {Array.from({ length: 12 }).map((_, idx) => (
      <polygon
        key={idx}
        points="100,56 105.5,78 94.5,78"
        fill={idx % 2 === 0 ? '#DA251D' : '#D97706'}
        transform={`rotate(${idx * 30} 100 100)`}
      />
    ))}
    <circle cx="100" cy="100" r="22" fill="#FFCD00" stroke="#9A3412" strokeWidth="2" />
    <circle cx="100" cy="100" r="11" fill="#DA251D" />
    <circle cx="100" cy="100" r="4" fill="#FEF7E6" />
  </svg>
);

/* Pure-vector Traditional Square Vermilion Woodblock Seal */
export const VectorVietnamSeal: React.FC<{ label?: string; className?: string }> = ({
  label = 'DI SẢN',
  className = ''
}) => (
  <div
    className={`inline-flex flex-col items-center justify-center w-12 h-12 border-2 border-[#B91C1C] bg-[#FEF2F2] rounded-[4px] shadow-xs rotate-[-4deg] select-none shrink-0 ${className}`}
    aria-hidden="true"
  >
    <div className="w-10 h-10 border border-[#B91C1C]/60 flex flex-col items-center justify-center leading-none">
      <span className="font-display text-[9px] font-bold tracking-widest text-[#B91C1C]">
        {label}
      </span>
      <span className="w-5 h-px bg-[#B91C1C]/60 my-0.5" />
      <span className="font-mono text-[8px] font-bold text-[#B91C1C]">VN</span>
    </div>
  </div>
);

/* Colorful Pure-Vector Traditional Cloud Scroll + 5-Element Pennant Divider */
export const ColorfulLacHongBanner: React.FC<{ className?: string }> = ({
  className = ''
}) => (
  <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
    <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-[#EAB308] to-[#DA251D]" />
    <svg viewBox="0 0 280 40" className="w-72 h-10 shrink-0" fill="none">
      {/* Traditional Cloud Flourishes (Left) */}
      <path
        d="M6 20 C14 10, 24 12, 24 20 C24 26, 17 27, 17 22"
        stroke="#D97706"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Colorful Five-Element Festival Pennants (Left) */}
      <polygon points="34,11 49,6 45,20" fill="#1D4ED8" />
      <polygon points="53,11 68,6 64,20" fill="#15803D" />
      <polygon points="72,11 87,6 83,20" fill="#EAB308" />
      <polygon points="91,11 106,6 102,20" fill="#DA251D" />

      {/* Central Golden Dong Son Sun & Stylized Chim Lac Wings */}
      <path
        d="M112 21 C119 10, 128 8, 134 15"
        stroke="#B45309"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M168 21 C161 10, 152 8, 146 15"
        stroke="#B45309"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="140" cy="20" r="12" fill="#FEF3C7" stroke="#DA251D" strokeWidth="1.8" />
      <circle cx="140" cy="20" r="6.5" fill="#EAB308" />
      <circle cx="140" cy="20" r="2.6" fill="#DA251D" />
      <path
        d="M140 3.5 V7 M140 33 V36.5 M123.5 20 H127 M153 20 H156.5"
        stroke="#B45309"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Colorful Five-Element Festival Pennants (Right) */}
      <polygon points="189,11 174,6 178,20" fill="#DA251D" />
      <polygon points="208,11 193,6 197,20" fill="#EAB308" />
      <polygon points="227,11 212,6 216,20" fill="#15803D" />
      <polygon points="246,11 231,6 235,20" fill="#1D4ED8" />

      {/* Traditional Cloud Flourishes (Right) */}
      <path
        d="M274 20 C266 10, 256 12, 256 20 C256 26, 263 27, 263 22"
        stroke="#D97706"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
    <div className="flex-1 h-[2px] bg-gradient-to-l from-transparent via-[#EAB308] to-[#DA251D]" />
  </div>
);

export const DongSonDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ColorfulLacHongBanner className={className} />
);

/* Dedicated Pure-Vector SVG Graphic Emblems for the 4 Portal Cards */
export const VectorPortalGraphic: React.FC<{
  kind: 'map' | 'qr' | 'audio' | 'game';
  className?: string;
}> = ({ kind, className = 'w-20 h-20' }) => {
  if (kind === 'map') {
    return (
      <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
        <rect x="4" y="4" width="80" height="80" rx="10" fill="#E6F1F5" stroke="#D97706" strokeWidth="1.5" />
        <circle cx="44" cy="44" r="28" stroke="#5B9BD5" strokeWidth="1" strokeDasharray="3 3" />
        {/* Stylized Golden-Jade Vietnam S-curve */}
        <path
          d="M36 14 C44 16, 48 24, 42 32 C39 38, 47 45, 53 53 C56 60, 48 68, 39 74 C36 69, 43 60, 44 52 C40 44, 34 38, 34 29 C30 23, 30 16, 36 14 Z"
          fill="#FEF3C7"
          stroke="#B45309"
          strokeWidth="1.5"
        />
        {/* Red flag pin */}
        <line x1="40" y1="14" x2="40" y2="27" stroke="#78350F" strokeWidth="1.4" />
        <path d="M40 14 L53 16.5 L40 20 Z" fill="#DA251D" />
        <circle cx="49" cy="57" r="3" fill="#15803D" />
      </svg>
    );
  }

  if (kind === 'qr') {
    return (
      <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
        <rect x="4" y="4" width="80" height="80" rx="10" fill="#FEF2EC" stroke="#DA251D" strokeWidth="1.5" />
        {/* QR Corner Finders */}
        <rect x="16" y="16" width="20" height="20" rx="2" stroke="#1C1917" strokeWidth="3" fill="#FFF" />
        <rect x="22" y="22" width="8" height="8" fill="#DA251D" />
        <rect x="52" y="16" width="20" height="20" rx="2" stroke="#1C1917" strokeWidth="3" fill="#FFF" />
        <rect x="58" y="22" width="8" height="8" fill="#D97706" />
        <rect x="16" y="52" width="20" height="20" rx="2" stroke="#1C1917" strokeWidth="3" fill="#FFF" />
        <rect x="22" y="58" width="8" height="8" fill="#15803D" />
        {/* Decorative QR modules & audio spark */}
        <rect x="42" y="42" width="8" height="8" fill="#DA251D" />
        <rect x="56" y="46" width="6" height="6" fill="#1C1917" />
        <rect x="46" y="58" width="8" height="8" fill="#1C1917" />
        <rect x="62" y="58" width="10" height="10" rx="2" fill="#D97706" />
        <line x1="12" y1="44" x2="76" y2="44" stroke="#DA251D" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    );
  }

  if (kind === 'audio') {
    return (
      <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
        <rect x="4" y="4" width="80" height="80" rx="10" fill="#EFFAF2" stroke="#15803D" strokeWidth="1.5" />
        {/* Scroll & Sound Waves */}
        <rect x="18" y="20" width="32" height="48" rx="3" fill="#FCF9F2" stroke="#B45309" strokeWidth="1.5" />
        <line x1="25" y1="30" x2="43" y2="30" stroke="#9A3412" strokeWidth="2" />
        <line x1="25" y1="38" x2="43" y2="38" stroke="#57534E" strokeWidth="1.5" />
        <line x1="25" y1="45" x2="39" y2="45" stroke="#57534E" strokeWidth="1.5" />
        <circle cx="34" cy="56" r="5" fill="#15803D" />
        {/* Golden Audio Wave Bars */}
        <rect x="56" y="34" width="4" height="20" rx="2" fill="#DA251D" />
        <rect x="63" y="26" width="4" height="36" rx="2" fill="#D97706" />
        <rect x="70" y="38" width="4" height="12" rx="2" fill="#15803D" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 88" className={className} fill="none" aria-hidden="true">
      <rect x="4" y="4" width="80" height="80" rx="10" fill="#EEF4FC" stroke="#1D4ED8" strokeWidth="1.5" />
      {/* 4 Colorful Ngũ Hành Puzzle Blocks */}
      <rect x="16" y="16" width="25" height="25" rx="4" fill="#DA251D" />
      <polygon points="28.5,22 30.2,27 35.5,27 31.2,30 32.8,35 28.5,32 24.2,35 25.8,30 21.5,27 26.8,27" fill="#FFCD00" />
      <rect x="47" y="16" width="25" height="25" rx="4" fill="#EAB308" />
      <circle cx="59.5" cy="28.5" r="6" fill="#FEF7E6" />
      <rect x="16" y="47" width="25" height="25" rx="4" fill="#15803D" />
      <path d="M22 60 Q28.5 52 35 60 Q28.5 68 22 60 Z" fill="#FEF7E6" />
      <rect x="47" y="47" width="25" height="25" rx="4" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 2" />
    </svg>
  );
};

export const ArchivalCorners: React.FC = () => (
  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
    <span className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#DA251D]/70 rounded-tl-[2px]" />
    <span className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#D97706]/80 rounded-tr-[2px]" />
    <span className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#15803D]/70 rounded-bl-[2px]" />
    <span className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#DA251D]/70 rounded-br-[2px]" />
  </div>
);

interface PageTopBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  onBackHome: () => void;
}

export const PageTopBanner: React.FC<PageTopBannerProps> = ({
  kicker,
  title,
  subtitle,
  onBackHome
}) => {
  return (
    <div className="relative overflow-hidden border-b border-[#E2DCD2] bg-gradient-to-r from-[#FDF6EA] via-[#FBF9F5] to-[#FEF2EC] bg-lotus-lattice">
      {/* Top Festive Multi-Color Heritage Ribbon */}
      <div
        className="h-1 w-full bg-gradient-to-r from-[#DA251D] via-[#EAB308] via-[#15803D] to-[#1D4ED8]"
        aria-hidden="true"
      />

      {/* Crisp Pure-Vector Dong Son Bronze Drum & Chim Lac Ornament on Right */}
      <div className="pointer-events-none select-none absolute -right-10 top-1/2 -translate-y-1/2 opacity-30 hidden md:block">
        <VectorDongSonDrum className="w-60 h-60" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-8 sm:py-10 relative">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#9A3412] transition-colors mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Quay lại Trang Chủ</span>
        </button>

        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5">
            <ColorfulVietnamFlag className="w-6 h-4" />
            <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] font-semibold">
              {kicker}
            </p>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] mt-2 text-balance">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#44403C] mt-2 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};
