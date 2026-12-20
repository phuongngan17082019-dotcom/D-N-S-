import React, { useMemo, useState } from 'react';
import { QrCode, Maximize2, X, Puzzle, Search } from 'lucide-react';
import { HeritageExhibit, HeritageRegion } from '../data/heritageData';
import { AudioGuidePlayer } from './AudioGuidePlayer';
import { ArchivalPlateVisual } from './ArchivalPlateVisual';
import { ColorfulLacHongBanner, VectorVietnamSeal } from './HeritageOrnaments';

interface ExhibitionSectionProps {
  exhibits: HeritageExhibit[];
  selectedExhibitId: string;
  onSelectExhibit: (id: string) => void;
  audioAutoPlaySignal: number;
  onCreateQrForExhibit: (exhibitId: string, mode: 'article' | 'audio') => void;
  onPlayPuzzleWithExhibit: (exhibitId: string) => void;
}

type RegionFilter = 'Tất cả' | HeritageRegion;

const REGION_TABS: RegionFilter[] = [
  'Tất cả',
  'Miền Bắc',
  'Miền Trung',
  'Miền Nam'
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export const ExhibitionSection: React.FC<ExhibitionSectionProps> = ({
  exhibits,
  selectedExhibitId,
  onSelectExhibit,
  audioAutoPlaySignal,
  onCreateQrForExhibit,
  onPlayPuzzleWithExhibit
}) => {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('Tất cả');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [zoomOpen, setZoomOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredExhibits = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return exhibits.filter((item) => {
      if (regionFilter !== 'Tất cả' && item.region !== regionFilter) return false;
      if (!q) return true;
      return (
        normalizeText(item.title).includes(q) ||
        normalizeText(item.location).includes(q) ||
        normalizeText(item.category).includes(q) ||
        normalizeText(item.accessionNumber).includes(q)
      );
    });
  }, [exhibits, regionFilter, searchQuery]);

  const activeExhibit =
    exhibits.find((item) => item.id === selectedExhibitId) || exhibits[0];

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const hasWorkingPhoto =
    Boolean(activeExhibit.imageUrl) && !failedImages[activeExhibit.id];

  return (
    <section id="danh-muc-bac-nam" className="py-10 lg:py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2DCD2]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] font-semibold">
              Thứ tự vĩ độ · Bắc → Nam ({exhibits.length} địa danh)
            </p>
            <p className="text-sm text-[#57534E] mt-1">
              Chọn một địa danh bên dưới để đọc hồ sơ khảo cứu và phát Audio Guide
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[220px]">
              <Search
                className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm địa danh, tỉnh thành..."
                aria-label="Tìm kiếm địa danh"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
              />
            </div>

            {/* Interactive Region Filter */}
            <div
              role="tablist"
              aria-label="Lọc địa danh theo vùng miền"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-[#DFD8CC] rounded-md self-start sm:self-auto"
            >
              {REGION_TABS.map((region) => {
                const count =
                  region === 'Tất cả'
                    ? exhibits.length
                    : exhibits.filter((e) => e.region === region).length;
                const active = regionFilter === region;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRegionFilter(region)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {region} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* North -> South Guide Ribbon */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
          <span>
            Thứ tự địa danh được sắp xếp theo vĩ độ địa lý từ{' '}
            <strong className="text-[#1C1917]">Bắc (23.36°B)</strong> xuôi về{' '}
            <strong className="text-[#1C1917]">Nam (8.68°B)</strong>.
          </span>
          <span className="font-mono tabular-nums">
            Đang hiển thị {filteredExhibits.length}/{exhibits.length} địa danh
          </span>
        </div>

        {/* Landmark Directory Grid with Thumbnails */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {filteredExhibits.length === 0 ? (
            <div className="col-span-full py-8 text-center text-sm text-[#57534E] bg-[#F3EFE7]/60 border border-[#E2DCD2] rounded-md">
              Không tìm thấy địa danh nào khớp với từ khóa “{searchQuery}”.
            </div>
          ) : (
            filteredExhibits.map((item) => {
            const isSelected = item.id === activeExhibit.id;
            const itemHasPhoto =
              Boolean(item.imageUrl) && !failedImages[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectExhibit(item.id)}
                className={`text-left p-3 rounded-md border transition-colors cursor-pointer flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#F3EFE7]/75 text-[#1C1917] border-[#E2DCD2] hover:border-[#9A3412]'
                }`}
              >
                <div className="w-16 h-16 rounded-xs overflow-hidden border border-black/10 shrink-0 bg-[#EBE6DF]">
                  {itemHasPhoto ? (
                    <img
                      src={item.imageUrl}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(item.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ArchivalPlateVisual
                      compact
                      motif={item.plateMotif}
                      accessionNumber={item.accessionNumber}
                      title={item.title}
                      era={item.era}
                      location={item.location}
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                    <span className={isSelected ? 'text-[#E7A282]' : 'text-[#9A3412]'}>
                      {item.indexLabel}. {item.region}
                    </span>
                    <span className={isSelected ? 'text-stone-400' : 'text-[#57534E]'}>
                      {item.lat.toFixed(2)}°B
                    </span>
                  </div>
                  <p className="font-serif text-base font-semibold leading-snug line-clamp-1 mt-0.5">
                    {item.title}
                  </p>
                  <p
                    className={`text-xs mt-0.5 truncate ${
                      isSelected ? 'text-stone-300' : 'text-[#57534E]'
                    }`}
                  >
                    {item.location} · {item.readTime}
                  </p>
                </div>
              </button>
            );
          })
          )}
        </div>

        <ColorfulLacHongBanner className="mt-10" />

        {/* Main Museum Accession & Editorial Layout */}
        <div
          id="ho-so-chi-tiet"
          className="mt-6 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-24"
        >
          {/* Left Column: Artwork/Landmark Viewer + Accession Metadata + Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="relative bg-[#EBE6DF] border border-[#E2DCD2] rounded-md overflow-hidden aspect-[4/3]">
                {hasWorkingPhoto ? (
                  <img
                    src={activeExhibit.imageUrl}
                    alt={activeExhibit.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(activeExhibit.id)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ArchivalPlateVisual
                    motif={activeExhibit.plateMotif}
                    accessionNumber={activeExhibit.accessionNumber}
                    title={activeExhibit.title}
                    era={activeExhibit.era}
                    location={activeExhibit.location}
                  />
                )}

                {hasWorkingPhoto && (
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label="Phóng to ảnh địa danh"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1C1917]/85 text-[#FBF9F5] hover:bg-[#1C1917] rounded-md transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Phóng to</span>
                  </button>
                )}
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                {activeExhibit.figureCaption}
              </p>
            </div>

            {/* Accession Metadata Grid */}
            <div className="border-t border-[#E2DCD2] pt-5">
              <h3 className="text-xs uppercase tracking-[0.14em] text-[#57534E] font-medium mb-3">
                Thông số hồ sơ địa danh
              </h3>
              <dl className="divide-y divide-[#E2DCD2] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E] shrink-0">Mã lưu trữ</dt>
                  <dd className="font-mono text-xs tabular-nums text-[#1C1917] text-right">
                    {activeExhibit.accessionNumber}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E] shrink-0">Niên đại</dt>
                  <dd className="text-[#1C1917] text-right">{activeExhibit.era}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E] shrink-0">Địa điểm</dt>
                  <dd className="text-[#1C1917] text-right">{activeExhibit.location}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E] shrink-0">Vật liệu / Cấu trúc</dt>
                  <dd className="text-[#1C1917] text-right">{activeExhibit.medium}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E] shrink-0">Quy mô</dt>
                  <dd className="font-mono text-xs tabular-nums text-[#1C1917] text-right">
                    {activeExhibit.dimensions}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E] shrink-0">Ghi danh</dt>
                  <dd className="text-[#1C1917] text-right">{activeExhibit.provenance}</dd>
                </div>
              </dl>
            </div>

            {/* Direct Action Links for QR & Game */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onCreateQrForExhibit(activeExhibit.id, 'audio')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#F3EFE7] border border-[#D6CEBE] hover:border-[#9A3412] text-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
                <span>Xem Mã QR Địa Danh</span>
              </button>
              {hasWorkingPhoto && (
                <button
                  type="button"
                  onClick={() => onPlayPuzzleWithExhibit(activeExhibit.id)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#F3EFE7] border border-[#D6CEBE] hover:border-[#9A3412] text-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Puzzle className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
                  <span>Ghép Tranh Địa Danh Này</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Editorial Prose + Audio Guide */}
          <div className="lg:col-span-7 space-y-8">
            <article>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span>{activeExhibit.region}</span>
                <span aria-hidden="true">·</span>
                <span>{activeExhibit.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeExhibit.era}</span>
                <span aria-hidden="true">·</span>
                <span>{activeExhibit.readTime}</span>
              </div>

              <div className="flex items-start justify-between gap-4 mt-2">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] text-balance">
                    {activeExhibit.title}
                  </h3>
                  <p className="text-base text-[#57534E] mt-1">{activeExhibit.subtitle}</p>
                </div>
                <VectorVietnamSeal label={activeExhibit.indexLabel} className="hidden sm:inline-flex" />
              </div>

              {/* Pull Quote with clean top/bottom hairline dividers */}
              <blockquote className="my-6 py-5 border-y border-[#E2DCD2] font-serif text-xl sm:text-2xl italic text-[#292524] leading-relaxed">
                “{activeExhibit.leadQuote}”
              </blockquote>

              {/* Editorial Paragraphs with Drop Cap on first paragraph */}
              <div className="space-y-4 max-w-prose text-[15.5px] text-[#292524] leading-[1.82]">
                {activeExhibit.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:text-[#9A3412] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                        : ''
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Margin / Curatorial Note */}
              <div className="mt-6 p-4 bg-[#F3EFE7]/80 border border-[#E2DCD2] rounded-md">
                <p className="text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold">
                  {activeExhibit.marginNoteTitle}
                </p>
                <p className="text-sm text-[#44403C] mt-1 leading-relaxed">
                  {activeExhibit.marginNote}
                </p>
              </div>
            </article>

            {/* Integrated Audio Guide Player */}
            <AudioGuidePlayer
              exhibit={activeExhibit}
              autoPlaySignal={audioAutoPlaySignal}
            />
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {zoomOpen && hasWorkingPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem chi tiết ${activeExhibit.title}`}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FBF9F5] rounded-md overflow-hidden border border-[#E2DCD2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2DCD2]">
              <p className="font-serif text-lg font-semibold text-[#1C1917] truncate">
                {activeExhibit.title} · {activeExhibit.accessionNumber}
              </p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Đóng cửa sổ phóng to"
                className="p-1.5 text-[#57534E] hover:text-[#1C1917] rounded cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#1C1917] max-h-[75vh] flex items-center justify-center">
              <img
                src={activeExhibit.imageUrl}
                alt={activeExhibit.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3 text-xs font-serif italic text-[#57534E] bg-[#FBF9F5]">
              {activeExhibit.figureCaption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
