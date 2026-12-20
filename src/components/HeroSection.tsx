import React from 'react';
import {
  ArrowRight,
  Compass,
  Headphones,
  Puzzle,
  QrCode
} from 'lucide-react';
import { HeritageExhibit } from '../data/heritageData';
import {
  AppPageId,
  ArchivalCorners,
  ColorfulLacHongBanner,
  ColorfulVietnamFlag,
  VectorDongSonDrum,
  VectorPortalGraphic,
  VectorVietnamSeal
} from './HeritageOrnaments';

interface HeroSectionProps {
  exhibits: HeritageExhibit[];
  onNavigatePage: (page: AppPageId) => void;
  onSelectHighlightExhibit: (exhibitId: string, autoPlayAudio: boolean) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  exhibits,
  onNavigatePage,
  onSelectHighlightExhibit
}) => {
  const northCount = exhibits.filter((e) => e.region === 'Miền Bắc').length;
  const centralCount = exhibits.filter((e) => e.region === 'Miền Trung').length;
  const southCount = exhibits.filter((e) => e.region === 'Miền Nam').length;

  return (
    <section
      id="trang-chu"
      className="relative overflow-hidden bg-gradient-to-b from-[#FDF6EA] via-[#FBF9F5] to-[#F6EFE2] bg-dongson-pattern"
    >
      {/* Large Vector Dong Son Drum Backdrop Ornament (Top Right) */}
      <div
        className="pointer-events-none select-none absolute -top-16 -right-16 opacity-20 hidden lg:block"
        aria-hidden="true"
      >
        <VectorDongSonDrum className="w-80 h-80" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 pt-10 pb-16 lg:pt-12 lg:pb-20">
        {/* Hero Split with Graphic Seal, Vector Emblems & Panorama Artwork */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <ColorfulVietnamFlag className="w-7 h-5" />
                <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] font-semibold">
                  Hào Khí Lạc Hồng · Di Sản Việt Nam
                </p>
              </div>
              <VectorVietnamSeal label="DI SẢN" />
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1C1917] leading-[1.15] tracking-tight text-balance">
              Hành trình di sản Việt Nam qua bản đồ, mã QR &amp; âm thanh
            </h1>

            <p className="font-serif text-[17px] text-[#44403C] leading-relaxed max-w-prose">
              Khám phá 26 địa danh lịch sử trải dài từ Cực Bắc Lũng Cú đến Côn Đảo. Mỗi chuyên mục
              là một không gian riêng: bản đồ toàn quốc, kho mã QR quét bằng điện thoại để tự động
              mở bài và phát Audio Guide, danh mục Bắc – Nam và mini-game thử thách số.
            </p>

            {/* Primary Page Entry Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigatePage('so-do')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#9A3412] text-[#FBF9F5] hover:bg-[#7C2D12] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Xem Sơ Đồ Di Tích</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigatePage('ma-qr')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#FBF9F5] text-[#1C1917] border border-[#D6CEBE] hover:border-[#9A3412] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
                <span>Mở Kho Mã QR</span>
              </button>
            </div>

            {/* Compact Editorial Summary Counters */}
            <div className="pt-6 border-t border-[#E2DCD2] grid grid-cols-3 gap-4">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#B91C1C] tabular-nums">
                  {exhibits.length}
                </p>
                <p className="text-xs font-medium text-[#57534E] mt-0.5">Địa danh Bắc – Nam</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#B45309] tabular-nums">
                  26
                </p>
                <p className="text-xs font-medium text-[#57534E] mt-0.5">Mã QR &amp; Audio Guide</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#15803D] tabular-nums">
                  33
                </p>
                <p className="text-xs font-medium text-[#57534E] mt-0.5">Màn ghép tranh &amp; đố</p>
              </div>
            </div>
          </div>

          {/* Right: Framed Hero Artwork + Matting & Graphic Frame */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            <div className="relative p-2 bg-gradient-to-br from-[#FDE68A]/50 via-[#FBF9F5] to-[#FECACA]/45 border-2 border-[#B45309]/70 rounded-md shadow-sm">
              <div className="relative overflow-hidden rounded-sm border border-[#9A3412]/35">
                <img
                  src="/src/assets/images/lac_hong_legend_flag_1797602282709.jpg"
                  alt="Tranh đồ họa Chim Lạc Hồng, Trống đồng Đông Sơn, Cờ đỏ và Hoa sen Việt Nam"
                  className="w-full aspect-[16/9] object-cover saturate-[1.06] contrast-[1.03]"
                />
                <ArchivalCorners />
              </div>
              <div className="mt-2 rounded-sm bg-gradient-to-r from-[#7F1D1D] via-[#9A3412] to-[#78350F] text-[#FBF9F5] px-5 py-3 flex items-center justify-between gap-4 border border-[#FCD34D]/35">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-[#FDE68A] uppercase tracking-wider">
                    Huyền Sử Lạc Hồng &amp; Hào Khí Dân Tộc
                  </p>
                  <p className="font-display text-base sm:text-lg font-semibold truncate">
                    Chim Lạc · Trống Đồng Đông Sơn · Cờ Đỏ Sao Vàng · Sen Hồng
                  </p>
                </div>
                <ColorfulVietnamFlag className="w-8 h-5 hidden sm:block" />
              </div>
            </div>

            {/* 4 Photo Highlights Opening Landmark Audio Directly */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                {
                  id: 'dien-bien-phu',
                  src: '/src/assets/images/dien_bien_phu_victory_1797602281520.jpg',
                  label: 'Điện Biên Phủ'
                },
                {
                  id: 'hoang-thanh-thang-long',
                  src: '/src/assets/images/thang_long_festival_flags_1797602283305.jpg',
                  label: 'Cờ Hội Thăng Long'
                },
                {
                  id: 'ngo-mon-hue',
                  src: '/src/assets/images/heritage_imperial_gate_1797599512171.jpg',
                  label: 'Ngọ Môn Huế'
                },
                {
                  id: 'dinh-doc-lap',
                  src: '/src/assets/images/landmark_dinh_doc_lap_1797600080374.jpg',
                  label: 'Dinh Độc Lập'
                }
              ].map((thumb) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => onSelectHighlightExhibit(thumb.id, true)}
                  className="group relative aspect-[16/10] rounded-sm overflow-hidden border border-[#D6CEBE] hover:border-[#DA251D] transition-colors cursor-pointer"
                >
                  <img
                    src={thumb.src}
                    alt={thumb.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2.5 py-1.5 text-left">
                    <span className="text-[11px] font-medium text-[#FBF9F5] truncate block">
                      {thumb.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <ColorfulLacHongBanner className="my-12" />

        {/* Colorful Historical Illustrations Strip: Dien Bien Phu, Panorama, Festival Flags */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div className="flex items-center gap-3.5">
              <VectorDongSonDrum className="w-12 h-12 shrink-0 hidden sm:block" />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#B91C1C] font-semibold">
                  Tranh Đồ Họa Di Sản &amp; Chiến Công Lịch Sử
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                  Dấu ấn văn hóa và trang sử hào hùng qua sắc màu
                </h2>
              </div>
            </div>
            <p className="text-xs text-[#57534E]">
              Nhấn vào từng bức tranh để nghe Audio Guide địa danh tương ứng
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <button
              type="button"
              onClick={() => onSelectHighlightExhibit('dien-bien-phu', true)}
              className="group relative text-left bg-[#FBF9F5] border-2 border-[#D97706]/45 hover:border-[#DA251D] rounded-md overflow-hidden transition-all cursor-pointer shadow-xs"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EBE6DF]">
                <img
                  src="/src/assets/images/dien_bien_phu_victory_1797602281520.jpg"
                  alt="Quân đội Việt Nam phất cao lá cờ Quyết Chiến Quyết Thắng trên nóc hầm Đờ Cát tại Điện Biên Phủ"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 bg-gradient-to-b from-[#FEF2EC] to-[#FBF9F5]">
                <p className="text-[11px] font-mono font-semibold text-[#B91C1C] uppercase tracking-wider">
                  07/05/1954 · Lừng Lẫy Năm Châu
                </p>
                <h3 className="font-display text-xl font-bold text-[#1C1917] mt-1 group-hover:text-[#B91C1C] transition-colors">
                  Chiến Thắng Điện Biên Phủ
                </h3>
                <p className="text-xs text-[#44403C] mt-1.5 leading-relaxed">
                  Khoảnh khắc lá cờ đỏ sao vàng tung bay trên nóc hầm Đờ Cát giữa lòng chảo Mường
                  Thanh.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectHighlightExhibit('den-hung', true)}
              className="group relative text-left bg-[#FBF9F5] border-2 border-[#D97706]/45 hover:border-[#B45309] rounded-md overflow-hidden transition-all cursor-pointer shadow-xs"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EBE6DF]">
                <img
                  src="/src/assets/images/vietnam_heritage_panorama_1797601955487.jpg"
                  alt="Tranh toàn cảnh giang sơn gấm vóc Việt Nam từ núi đá miền Bắc, kinh thành miền Trung đến sông nước miền Nam"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 bg-gradient-to-b from-[#FEF9EC] to-[#FBF9F5]">
                <p className="text-[11px] font-mono font-semibold text-[#B45309] uppercase tracking-wider">
                  Nguồn Cội · Giang Sơn Gấm Vóc
                </p>
                <h3 className="font-display text-xl font-bold text-[#1C1917] mt-1 group-hover:text-[#B45309] transition-colors">
                  Non Sông Gấm Vóc Ba Miền
                </h3>
                <p className="text-xs text-[#44403C] mt-1.5 leading-relaxed">
                  Từ Đất Tổ Vua Hùng phương Bắc qua Cố Đô miền Trung tới miệt vườn sông nước Cửu
                  Long.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectHighlightExhibit('hoang-thanh-thang-long', true)}
              className="group relative text-left bg-[#FBF9F5] border-2 border-[#15803D]/40 hover:border-[#15803D] rounded-md overflow-hidden transition-all cursor-pointer shadow-xs"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EBE6DF]">
                <img
                  src="/src/assets/images/thang_long_festival_flags_1797602283305.jpg"
                  alt="Cờ ngũ hành rực rỡ sắc màu tung bay trong lễ hội tại Hoàng Thành cổ"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 bg-gradient-to-b from-[#EFFAF2] to-[#FBF9F5]">
                <p className="text-[11px] font-mono font-semibold text-[#15803D] uppercase tracking-wider">
                  Lễ Hội Truyền Thống · Cờ Ngũ Sắc
                </p>
                <h3 className="font-display text-xl font-bold text-[#1C1917] mt-1 group-hover:text-[#15803D] transition-colors">
                  Ngàn Năm Văn Hiến &amp; Cờ Hội
                </h3>
                <p className="text-xs text-[#44403C] mt-1.5 leading-relaxed">
                  Sắc cờ Ngũ Hành rực rỡ, rước rồng và đầm sen thơm ngát trước cổng thành Thăng
                  Long.
                </p>
              </div>
            </button>
          </div>
        </div>

        <ColorfulLacHongBanner className="mb-12" />

        {/* 4 Richly Decorated Page Portals with Custom Vector Graphics */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] font-semibold">
                Không Gian Tương Tác Độc Lập
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                Chọn chuyên mục bạn muốn khám phá
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">
              Mỗi mục mở thành một trang riêng biệt, rõ ràng và dễ thao tác
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Portal 1: Sơ đồ di tích */}
            <button
              type="button"
              onClick={() => onNavigatePage('so-do')}
              className="relative text-left p-6 bg-gradient-to-br from-[#FBF9F5] to-[#FEF7EB] hover:from-[#FEF3DE] hover:to-[#FBF9F5] bg-lotus-lattice border border-[#D97706]/45 hover:border-[#9A3412] rounded-md transition-all cursor-pointer group overflow-hidden"
            >
              <ArchivalCorners />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B45309]">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Trang 01 · Bản Đồ Địa Lý</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1C1917] group-hover:text-[#9A3412] transition-colors">
                    Sơ Đồ Di Tích Dọc Đất Nước
                  </h3>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    Bản đồ hình chữ S với đầy đủ Hoàng Sa, Trường Sa, Phú Quốc, Côn Đảo và 26 ghim
                    di tích định vị chuẩn vĩ độ từ Bắc vào Nam.
                  </p>
                </div>
                <VectorPortalGraphic kind="map" className="w-20 h-20 shrink-0 hidden sm:block" />
              </div>
              <div className="mt-5 pt-3 border-t border-[#E2DCD2] flex items-center justify-between text-xs font-medium text-[#9A3412]">
                <span>Miền Bắc ({northCount}) · Miền Trung ({centralCount}) · Miền Nam ({southCount})</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Mở trang <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* Portal 2: Kho Mã QR */}
            <button
              type="button"
              onClick={() => onNavigatePage('ma-qr')}
              className="relative text-left p-6 bg-gradient-to-br from-[#FBF9F5] to-[#FEF1EC] hover:from-[#FDE6DF] hover:to-[#FBF9F5] bg-lotus-lattice border border-[#DA251D]/35 hover:border-[#DA251D] rounded-md transition-all cursor-pointer group overflow-hidden"
            >
              <ArchivalCorners />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B91C1C]">
                    <QrCode className="w-4 h-4" aria-hidden="true" />
                    <span>Trang 02 · Quét Bằng Điện Thoại</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1C1917] group-hover:text-[#B91C1C] transition-colors">
                    Kho Mã QR Địa Danh
                  </h3>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    Hiển thị 26 mã QR sắc nét trên màn hình. Đưa điện thoại quét để mở ngay hồ sơ
                    địa danh và tự động phát Audio Guide thuyết minh.
                  </p>
                </div>
                <VectorPortalGraphic kind="qr" className="w-20 h-20 shrink-0 hidden sm:block" />
              </div>
              <div className="mt-5 pt-3 border-t border-[#E2DCD2] flex items-center justify-between text-xs font-medium text-[#B91C1C]">
                <span>26 mã QR sẵn sàng quét bằng điện thoại</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Mở trang <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* Portal 3: Danh Mục Bắc - Nam & Audio Guide */}
            <button
              type="button"
              onClick={() => onNavigatePage('danh-muc')}
              className="relative text-left p-6 bg-gradient-to-br from-[#FBF9F5] to-[#EFF9F1] hover:from-[#DCF2E2] hover:to-[#FBF9F5] bg-lotus-lattice border border-[#15803D]/35 hover:border-[#15803D] rounded-md transition-all cursor-pointer group overflow-hidden"
            >
              <ArchivalCorners />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#15803D]">
                    <Headphones className="w-4 h-4" aria-hidden="true" />
                    <span>Trang 03 · Tuyến Bắc → Nam</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1C1917] group-hover:text-[#15803D] transition-colors">
                    Danh Mục Địa Danh &amp; Audio Guide
                  </h3>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    26 bài khảo cứu chi tiết xếp theo chiều Bắc xuống Nam (23.36°B → 8.68°B), tích
                    hợp giọng đọc đồng bộ phụ đề và nhạc nền ngũ cung.
                  </p>
                </div>
                <VectorPortalGraphic kind="audio" className="w-20 h-20 shrink-0 hidden sm:block" />
              </div>
              <div className="mt-5 pt-3 border-t border-[#E2DCD2] flex items-center justify-between text-xs font-medium text-[#15803D]">
                <span>01. Lũng Cú → 26. Côn Đảo</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Mở trang <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* Portal 4: Thử Thách Số */}
            <button
              type="button"
              onClick={() => onNavigatePage('thu-thach')}
              className="relative text-left p-6 bg-gradient-to-br from-[#FBF9F5] to-[#EEF4FC] hover:from-[#DCE8FA] hover:to-[#FBF9F5] bg-lotus-lattice border border-[#1D4ED8]/30 hover:border-[#1D4ED8] rounded-md transition-all cursor-pointer group overflow-hidden"
            >
              <ArchivalCorners />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D4ED8]">
                    <Puzzle className="w-4 h-4" aria-hidden="true" />
                    <span>Trang 04 · Tương Tác Trò Chơi</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1C1917] group-hover:text-[#1D4ED8] transition-colors">
                    Mini-game Ghép Tranh &amp; Giải Đố
                  </h3>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    Thử tài ghép tranh 17 ảnh di tích thực tế (chế độ Hoán đổi &amp; Trượt ô 3×3 /
                    4×4) và chinh phục 16 câu đố lịch sử hai tầng gợi ý.
                  </p>
                </div>
                <VectorPortalGraphic kind="game" className="w-20 h-20 shrink-0 hidden sm:block" />
              </div>
              <div className="mt-5 pt-3 border-t border-[#E2DCD2] flex items-center justify-between text-xs font-medium text-[#1D4ED8]">
                <span>17 bộ tranh ảnh · 16 câu đố di sản</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Mở trang <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
