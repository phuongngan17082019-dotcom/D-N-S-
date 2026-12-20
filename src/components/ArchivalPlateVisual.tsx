import React from 'react';
import { ArchivalMotif } from '../data/heritageData';

interface ArchivalPlateVisualProps {
  motif?: ArchivalMotif;
  accessionNumber: string;
  title: string;
  era: string;
  location: string;
  compact?: boolean;
}

export const ArchivalPlateVisual: React.FC<ArchivalPlateVisualProps> = ({
  motif = 'temple',
  accessionNumber,
  title,
  era,
  location,
  compact = false
}) => {
  const renderMotifSvg = () => {
    switch (motif) {
      case 'citadel':
        return (
          <svg
            viewBox="0 0 120 80"
            className={compact ? 'w-9 h-6' : 'w-28 h-20'}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <polygon points="20,20 100,20 100,60 20,60" />
            <polygon points="12,12 24,12 20,20 12,24" />
            <polygon points="108,12 96,12 100,20 108,24" />
            <polygon points="12,68 24,68 20,60 12,56" />
            <polygon points="108,68 96,68 100,60 108,56" />
            <line x1="60" y1="12" x2="60" y2="68" strokeDasharray="3 3" />
            <line x1="12" y1="40" x2="108" y2="40" strokeDasharray="3 3" />
            <circle cx="60" cy="40" r="8" />
          </svg>
        );
      case 'port':
        return (
          <svg
            viewBox="0 0 120 80"
            className={compact ? 'w-9 h-6' : 'w-28 h-20'}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M18 52 L102 52" />
            <path d="M28 52 L28 32 L92 32 L92 52" />
            <path d="M22 32 Q60 14 98 32" />
            <circle cx="60" cy="18" r="4" />
            <path d="M40 52 L40 40 A6 6 0 0 1 52 40 L52 52" />
            <path d="M68 52 L68 40 A6 6 0 0 1 80 40 L80 52" />
            <path d="M14 62 Q37 57 60 62 T106 62" />
          </svg>
        );
      case 'memorial':
        return (
          <svg
            viewBox="0 0 120 80"
            className={compact ? 'w-9 h-6' : 'w-28 h-20'}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="22" y="24" width="76" height="40" />
            <path d="M48 64 L48 40 A12 12 0 0 1 72 40 L72 64" />
            <line x1="34" y1="34" x2="34" y2="54" />
            <line x1="86" y1="34" x2="86" y2="54" />
            <path d="M16 64 L104 64" />
            <path d="M22 24 L60 14 L98 24" />
          </svg>
        );
      case 'temple':
      default:
        return (
          <svg
            viewBox="0 0 120 80"
            className={compact ? 'w-9 h-6' : 'w-28 h-20'}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M24 34 Q60 14 96 34" />
            <path d="M32 24 Q60 10 88 24" />
            <line x1="34" y1="34" x2="34" y2="56" />
            <line x1="86" y1="34" x2="86" y2="56" />
            <line x1="50" y1="34" x2="50" y2="56" />
            <line x1="70" y1="34" x2="70" y2="56" />
            <rect x="22" y="56" width="76" height="6" />
            <rect x="14" y="62" width="92" height="6" />
          </svg>
        );
    }
  };

  if (compact) {
    return (
      <div className="w-full h-full bg-[#EBE6DF] text-[#78350F] flex items-center justify-center">
        {renderMotifSvg()}
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F3EFE7] to-[#E6DFD3] text-[#1C1917] p-6 sm:p-8 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#78350F]">
        <span>Hồ Sơ Kiến Trúc Lưu Trữ</span>
        <span>{accessionNumber}</span>
      </div>

      <div className="flex flex-col items-center justify-center text-center my-auto text-[#78350F]">
        {renderMotifSvg()}
        <h4 className="font-serif text-2xl font-semibold text-[#1C1917] mt-4 max-w-md text-balance">
          {title}
        </h4>
        <p className="text-xs text-[#57534E] mt-1.5">
          {era} · {location}
        </p>
      </div>

      <div className="pt-3 border-t border-[#D6CEBE] flex items-center justify-between text-[11px] text-[#57534E]">
        <span>Bản khắc minh họa lưu trữ</span>
        <span className="font-mono">Tư liệu Di Sản Số</span>
      </div>
    </div>
  );
};
