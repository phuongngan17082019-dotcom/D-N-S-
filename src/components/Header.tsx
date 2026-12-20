import React from 'react';
import { AppPageId, ColorfulVietnamFlag } from './HeritageOrnaments';

interface HeaderProps {
  activePage: AppPageId;
  onNavigatePage: (page: AppPageId) => void;
}

const NAV_ITEMS: { id: AppPageId; label: string; shortLabel: string }[] = [
  { id: 'trang-chu', label: 'Trang Chủ', shortLabel: 'Trang Chủ' },
  { id: 'so-do', label: 'Sơ Đồ Di Tích', shortLabel: 'Sơ Đồ' },
  { id: 'ma-qr', label: 'Mã QR Địa Danh', shortLabel: 'Mã QR' },
  { id: 'danh-muc', label: 'Danh Mục Bắc – Nam', shortLabel: 'Bắc – Nam' },
  { id: 'thu-thach', label: 'Thử Thách Số', shortLabel: 'Mini-game' }
];

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigatePage }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E2DCD2]">
      {/* Thin vibrant Vietnamese heritage color bar */}
      <div
        className="h-0.5 w-full bg-gradient-to-r from-[#DA251D] via-[#EAB308] via-[#15803D] to-[#1D4ED8]"
        aria-hidden="true"
      />
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Left: Colorful Flag + Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigatePage('trang-chu')}
          className="inline-flex items-center gap-2.5 text-left shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] rounded-sm"
        >
          <ColorfulVietnamFlag className="w-7 h-5" />
          <span className="font-display text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap">
            Di Sản Số
          </span>
        </button>

        {/* Center: Desktop Page Switcher */}
        <nav
          aria-label="Điều hướng các trang"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigatePage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#9A3412] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#DA251D] to-[#D97706] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Primary Action CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onNavigatePage('ma-qr')}
            className="px-4 py-2 text-sm font-medium text-[#FBF9F5] bg-[#9A3412] hover:bg-[#7C2D12] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2"
          >
            Kho Mã QR
          </button>
        </div>
      </div>

      {/* Mobile Compact Page Bar */}
      <nav
        aria-label="Chuyển trang nhanh trên di động"
        className="md:hidden border-t border-[#E2DCD2] bg-[#F3EFE7]/85 px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigatePage(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#9A3412] text-[#FBF9F5]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
