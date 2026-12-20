import React, { useMemo, useState } from 'react';
import { Compass, Headphones, MapPin, QrCode } from 'lucide-react';
import { HeritageExhibit, HeritageRegion } from '../data/heritageData';
import { ArchivalCorners } from './HeritageOrnaments';
import { ArchivalPlateVisual } from './ArchivalPlateVisual';

interface VietnamHeritageMapProps {
  exhibits: HeritageExhibit[];
  selectedExhibitId: string;
  onSelectAndPlay: (exhibitId: string, autoPlayAudio: boolean) => void;
  onJumpToQrForExhibit: (exhibitId: string) => void;
}

const REGION_COLOR: Record<HeritageRegion, string> = {
  'Miền Bắc': '#9A3412',
  'Miền Trung': '#B45309',
  'Miền Nam': '#14532D'
};

// Geographic projection tuned for Vietnam mainland + offshore archipelagos
// ViewBox: 0 0 460 660
// Uses cosine latitude scaling (cos(16°) ≈ 0.961) so proportions match real Vietnam geography.
function projectLatLng(lat: number, lng: number): { x: number; y: number } {
  const minLat = 8.2;
  const maxLat = 23.65;
  const minLng = 101.8;
  const maxLng = 112.4; // extra east margin for Hoàng Sa & Trường Sa islands

  const cosMid = 0.961;
  const lngSpan = (maxLng - minLng) * cosMid;
  const latSpan = maxLat - minLat;

  const usableHeight = 590;
  const scale = usableHeight / latSpan; // ~38.19 px per degree lat
  const usableWidth = lngSpan * scale;
  const offsetX = (460 - usableWidth) / 2 - 14;
  const offsetY = 34;

  const x = offsetX + (lng - minLng) * cosMid * scale;
  const y = offsetY + (maxLat - lat) * scale;
  return { x, y };
}

// Real geographic [lat, lng] outline of Vietnam mainland (clockwise from extreme North Lũng Cú)
const VIETNAM_MAINLAND_COORDS: [number, number][] = [
  // Extreme North (Hà Giang -> Cao Bằng -> Lạng Sơn -> Móng Cái)
  [23.39, 105.32], // Lũng Cú
  [23.16, 105.55],
  [22.98, 105.92],
  [23.02, 106.45],
  [22.86, 106.76], // Cao Bằng East
  [22.42, 106.56],
  [22.02, 106.72], // Đồng Đăng
  [21.74, 107.02],
  [21.56, 107.55],
  [21.54, 108.05], // Móng Cái
  // Northern Coast (Quảng Ninh -> Hải Phòng -> Thái Bình -> Thanh Hóa)
  [21.22, 107.55],
  [20.96, 107.12], // Hạ Long
  [20.72, 106.82], // Đồ Sơn
  [20.42, 106.58],
  [20.06, 106.26], // Giao Thủy / Phát Diệm
  [19.74, 105.92], // Sầm Sơn
  [19.35, 105.82],
  // North-Central Coast (Nghệ An -> Hà Tĩnh -> Quảng Bình -> Quảng Trị -> Huế)
  [18.80, 105.72], // Cửa Lò / Vinh
  [18.42, 105.98],
  [18.08, 106.46], // Đèo Ngang
  [17.70, 106.50],
  [17.46, 106.64], // Đồng Hới
  [17.02, 107.12], // Cửa Tùng
  [16.68, 107.42],
  [16.52, 107.68], // Thuận An (Huế)
  [16.24, 108.16], // Lăng Cô / Hải Vân
  // South-Central Coast (Đà Nẵng -> Hội An -> Quảng Ngãi -> Bình Định -> Phú Yên -> Khánh Hòa)
  [16.10, 108.28], // Sơn Trà (Đà Nẵng)
  [15.86, 108.38], // Hội An
  [15.46, 108.70],
  [15.05, 108.92],
  [14.66, 109.08], // Sa Huỳnh
  [14.18, 109.20],
  [13.78, 109.26], // Quy Nhơn
  [13.30, 109.30], // Sông Cầu / Gành Đá Đĩa
  [12.88, 109.46], // Mũi Điện (Đông cực đất liền)
  [12.55, 109.32],
  [12.24, 109.22], // Nha Trang
  [11.88, 109.22], // Cam Ranh
  [11.55, 109.05], // Phan Rang
  [11.20, 108.70],
  [10.92, 108.28], // Mũi Né
  [10.68, 107.85], // La Gi
  [10.42, 107.30],
  [10.34, 107.08], // Vũng Tàu
  // Mekong Delta Coastline -> Cà Mau Peninsula
  [10.22, 106.78], // Cần Giờ
  [9.96, 106.64], // Bến Tre coast
  [9.66, 106.48], // Trà Vinh coast
  [9.42, 106.22], // Cửa Trần Đề
  [9.20, 105.86], // Bạc Liêu
  [9.02, 105.42], // Gành Hào
  [8.60, 104.88], // Đất Mũi
  [8.62, 104.72], // Mũi Cà Mau (Cực Nam đất liền)
  [8.98, 104.80],
  [9.48, 104.82], // U Minh
  [9.98, 105.05], // Rạch Giá
  [10.38, 104.48], // Hà Tiên
  // Cambodia Border (Kiên Giang -> An Giang -> Đồng Tháp -> Tây Ninh -> Bình Phước -> Tây Nguyên)
  [10.58, 104.88],
  [10.72, 105.08], // Châu Đốc
  [10.94, 105.36], // Hồng Ngự
  [10.88, 105.85], // Tân Hưng
  [11.12, 105.92],
  [11.42, 105.88], // Tây Ninh West
  [11.72, 106.15],
  [11.96, 106.68], // Bình Phước
  [12.26, 107.46], // Đắk Nông
  [12.66, 107.56],
  [13.18, 107.52], // Buôn Đôn
  [13.78, 107.56], // Đức Cơ (Gia Lai)
  [14.42, 107.52],
  [14.68, 107.54], // Ngã ba Đông Dương (Kon Tum)
  // Laos Border (Quảng Nam -> Huế -> Quảng Trị -> Quảng Bình -> Hà Tĩnh -> Nghệ An -> Thanh Hóa -> Sơn La -> Điện Biên)
  [15.22, 107.66],
  [15.86, 107.30], // Tây Giang
  [16.22, 107.12], // A Lưới
  [16.62, 106.59], // Lao Bảo
  [17.08, 106.48],
  [17.68, 105.78], // Cha Lo
  [18.28, 105.28],
  [18.45, 105.12], // Cầu Treo
  [18.98, 104.55],
  [19.44, 104.04], // Kỳ Sơn (Tây Nghệ An)
  [19.76, 104.48],
  [20.28, 104.64], // Na Mèo
  [20.68, 104.35],
  [20.92, 103.68], // Sông Mã (Sơn La)
  [21.28, 103.18],
  [21.48, 102.92], // Điện Biên
  [21.95, 102.52],
  [22.40, 102.14], // A Pa Chải (Cực Tây)
  // China Border (Lai Châu -> Lào Cai -> Hà Giang -> Lũng Cú)
  [22.74, 102.56], // Mường Tè
  [22.72, 103.32], // Phong Thổ
  [22.52, 103.98], // Lào Cai
  [22.78, 104.35], // Si Ma Cai
  [22.72, 104.58], // Xín Mần
  [23.06, 104.88],
  [23.39, 105.32] // Back to Lũng Cú
];

const PHU_QUOC_COORDS: [number, number][] = [
  [10.42, 103.95],
  [10.35, 104.06],
  [10.12, 104.02],
  [10.02, 104.00],
  [10.15, 103.92],
  [10.34, 103.88]
];

// Smooth quadratic Bezier SVG path through closed geographic polygon points
function buildSmoothGeoPath(coords: [number, number][]): string {
  const pts = coords.map(([lat, lng]) => projectLatLng(lat, lng));
  if (pts.length < 3) return '';
  const n = pts.length;
  const mid = (a: { x: number; y: number }, b: { x: number; y: number }) => ({
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2
  });

  const start = mid(pts[n - 1], pts[0]);
  let d = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    const end = mid(curr, next);
    d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  }
  return `${d} Z`;
}

// Smooth open polyline path for rivers/dividers
function buildOpenGeoPath(coords: [number, number][]): string {
  const pts = coords.map(([lat, lng]) => projectLatLng(lat, lng));
  return pts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

function projectExhibitPin(
  exhibit: HeritageExhibit,
  idxInCluster: number,
  clusterSize: number
): { x: number; y: number } {
  let { x, y } = projectLatLng(exhibit.lat, exhibit.lng);
  if (clusterSize > 1) {
    const angle = (idxInCluster / clusterSize) * Math.PI * 2;
    const radius = 10.5;
    x += Math.cos(angle) * radius;
    y += Math.sin(angle) * radius;
  }
  return { x, y };
}

export const VietnamHeritageMap: React.FC<VietnamHeritageMapProps> = ({
  exhibits,
  selectedExhibitId,
  onSelectAndPlay,
  onJumpToQrForExhibit
}) => {
  const [regionFilter, setRegionFilter] = useState<'Tất cả' | HeritageRegion>('Tất cả');
  const [focusedId, setFocusedId] = useState<string>(selectedExhibitId || exhibits[0].id);

  const mainlandPath = useMemo(() => buildSmoothGeoPath(VIETNAM_MAINLAND_COORDS), []);
  const phuQuocPath = useMemo(() => buildSmoothGeoPath(PHU_QUOC_COORDS), []);
  const redRiverPath = useMemo(
    () =>
      buildOpenGeoPath([
        [22.5, 103.98],
        [21.65, 104.88],
        [21.03, 105.84],
        [20.25, 106.52]
      ]),
    []
  );
  const mekongPaths = useMemo(
    () => [
      buildOpenGeoPath([
        [10.86, 105.28],
        [10.42, 105.65],
        [10.22, 106.42],
        [9.95, 106.66]
      ]),
      buildOpenGeoPath([
        [10.72, 105.12],
        [10.04, 105.78],
        [9.52, 106.20]
      ])
    ],
    []
  );

  const projectedPins = useMemo(() => {
    const clusters: Record<string, string[]> = {};
    exhibits.forEach((ex) => {
      const key = `${Math.round(ex.lat * 10)}_${Math.round(ex.lng * 10)}`;
      if (!clusters[key]) clusters[key] = [];
      clusters[key].push(ex.id);
    });

    return exhibits.map((ex) => {
      const key = `${Math.round(ex.lat * 10)}_${Math.round(ex.lng * 10)}`;
      const cluster = clusters[key];
      const pos = projectExhibitPin(ex, cluster.indexOf(ex.id), cluster.length);
      return { exhibit: ex, ...pos };
    });
  }, [exhibits]);

  const activePin =
    exhibits.find((e) => e.id === focusedId) || exhibits[0];

  const visiblePins =
    regionFilter === 'Tất cả'
      ? projectedPins
      : projectedPins.filter((p) => p.exhibit.region === regionFilter);

  const hoangSaPos = projectLatLng(16.5, 111.7);
  const truongSaPos = projectLatLng(10.6, 111.8);
  const conDaoPos = projectLatLng(8.68, 106.61);

  return (
    <div id="so-do-di-tich" className="max-w-[1200px] mx-auto px-6 py-10 lg:py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#9A3412] font-semibold">
          <Compass className="w-4 h-4" aria-hidden="true" />
          <span>Lọc bản đồ theo vùng miền (Bắc → Nam)</span>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-[#DFD8CC] rounded-md self-start md:self-auto">
          {(['Tất cả', 'Miền Bắc', 'Miền Trung', 'Miền Nam'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRegionFilter(r);
                if (r !== 'Tất cả') {
                  const firstInRegion = exhibits.find((e) => e.region === r);
                  if (firstInRegion) setFocusedId(firstInRegion.id);
                }
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                regionFilter === r
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive Geographic Vietnam SVG Map */}
        <div className="lg:col-span-5 bg-[#E9E1D2] border border-[#D6CEBE] rounded-md p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
          <ArchivalCorners />
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E] mb-2">
            <span>23.36°B · Lũng Cú → 8.68°B · Côn Đảo</span>
            <span>Nhấn điểm mốc để xem</span>
          </div>

          <div className="relative w-full max-w-[400px] mx-auto">
            <svg
              viewBox="0 0 460 660"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Bản đồ địa lý 26 di tích lịch sử Việt Nam từ Bắc vào Nam"
            >
              <defs>
                <linearGradient id="vnSeaBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6F1F5" />
                  <stop offset="100%" stopColor="#D3E5EE" />
                </linearGradient>
                <linearGradient id="vnLandFill" x1="0" y1="0" x2="0.4" y2="1">
                  <stop offset="0%" stopColor="#FFF6E0" />
                  <stop offset="50%" stopColor="#F5F5DC" />
                  <stop offset="100%" stopColor="#E9F3E4" />
                </linearGradient>
                <filter id="landShadow" x="-10%" y="-5%" width="120%" height="112%">
                  <feDropShadow dx="2" dy="3" stdDeviation="3.5" floodColor="#5C6B73" floodOpacity="0.22" />
                </filter>
              </defs>

              {/* Sea Backdrop */}
              <rect x="0" y="0" width="460" height="660" rx="6" fill="url(#vnSeaBg)" />

              {/* Latitude / Longitude Cartographic Graticule */}
              {[22, 19, 16, 13, 10].map((lat) => {
                const { y } = projectLatLng(lat, 102);
                return (
                  <g key={lat}>
                    <line
                      x1="14"
                      y1={y}
                      x2="446"
                      y2={y}
                      stroke="#CFC4B0"
                      strokeWidth="0.7"
                      strokeDasharray="3 4"
                    />
                    <text
                      x="18"
                      y={y - 4}
                      fontSize="8.5"
                      fontFamily="monospace"
                      fill="#8A7D6B"
                    >
                      {lat}°B
                    </text>
                  </g>
                );
              })}

              {[104, 108, 112].map((lng) => {
                const { x } = projectLatLng(16, lng);
                return (
                  <g key={lng}>
                    <line
                      x1={x}
                      y1="14"
                      x2={x}
                      y2="646"
                      stroke="#CFC4B0"
                      strokeWidth="0.7"
                      strokeDasharray="3 4"
                    />
                    <text
                      x={x + 3}
                      y="24"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fill="#8A7D6B"
                    >
                      {lng}°Đ
                    </text>
                  </g>
                );
              })}

              {/* Vietnam Mainland Silhouette */}
              <path
                d={mainlandPath}
                fill="url(#vnLandFill)"
                stroke="#B45309"
                strokeWidth="1.6"
                strokeLinejoin="round"
                filter="url(#landShadow)"
              />

              {/* Phú Quốc Island */}
              <path
                d={phuQuocPath}
                fill="#FFF8E7"
                stroke="#B45309"
                strokeWidth="1.2"
                filter="url(#landShadow)"
              />

              {/* Côn Đảo Archipelago dots */}
              <circle
                cx={conDaoPos.x}
                cy={conDaoPos.y}
                r="2.6"
                fill="#FFF8E7"
                stroke="#B45309"
                strokeWidth="1"
              />
              <circle
                cx={conDaoPos.x + 5}
                cy={conDaoPos.y - 3}
                r="1.4"
                fill="#FFF8E7"
                stroke="#B45309"
                strokeWidth="0.8"
              />

              {/* Major River Systems (Sông Hồng & Sông Cửu Long) */}
              <path
                d={redRiverPath}
                fill="none"
                stroke="#5B9BD5"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.78"
              />
              {mekongPaths.map((p, i) => (
                <path
                  key={i}
                  d={p}
                  fill="none"
                  stroke="#5B9BD5"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.78"
                />
              ))}

              {/* Miniature Red Flags at Lũng Cú, Điện Biên Phủ, Hoàng Sa & Trường Sa */}
              {[
                projectLatLng(23.36, 105.32),
                projectLatLng(21.39, 103.02),
                hoangSaPos,
                truongSaPos
              ].map((pt, idx) => (
                <g key={idx} transform={`translate(${pt.x}, ${pt.y - 14})`} className="pointer-events-none">
                  <line x1="0" y1="0" x2="0" y2="14" stroke="#78350F" strokeWidth="1.1" />
                  <path d="M0.5 0 C4 -1, 8 1, 12 0 L12 7.5 C8 8.5, 4 6.5, 0.5 7.5 Z" fill="#DA251D" />
                  <circle cx="6.2" cy="3.8" r="1.4" fill="#FFCD00" />
                </g>
              ))}

              {/* Subtle Sea Labels & Compass Rose */}
              <text
                x="336"
                y="218"
                fontSize="10"
                fontFamily="Georgia, serif"
                fontStyle="italic"
                fill="#4B7289"
                letterSpacing="1.2"
              >
                BIỂN ĐÔNG
              </text>

              {/* Compass Rose (Bottom Left) */}
              <g transform="translate(52, 598)" opacity="0.72">
                <circle r="16" fill="none" stroke="#8F7A60" strokeWidth="0.8" />
                <path d="M0 -18 L3 -4 L0 -7 L-3 -4 Z" fill="#9A3412" />
                <path d="M0 18 L3 4 L0 7 L-3 4 Z" fill="#8F7A60" />
                <path d="M-18 0 L-4 -3 L-7 0 L-4 3 Z" fill="#8F7A60" />
                <path d="M18 0 L4 -3 L7 0 L4 3 Z" fill="#8F7A60" />
                <text
                  x="0"
                  y="-22"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="700"
                  fill="#9A3412"
                >
                  B
                </text>
              </g>

              {/* Hoàng Sa & Trường Sa Archipelago Markers */}
              <g fill="#57534E" fontSize="9" fontFamily="monospace">
                <circle cx={hoangSaPos.x} cy={hoangSaPos.y} r="2.2" fill="#9A3412" />
                <circle cx={hoangSaPos.x + 8} cy={hoangSaPos.y + 5} r="1.7" fill="#9A3412" />
                <circle cx={hoangSaPos.x - 6} cy={hoangSaPos.y + 7} r="1.5" fill="#9A3412" />
                <text x={hoangSaPos.x} y={hoangSaPos.y + 22} textAnchor="middle">
                  QĐ. Hoàng Sa
                </text>

                <circle cx={truongSaPos.x} cy={truongSaPos.y} r="2.2" fill="#9A3412" />
                <circle cx={truongSaPos.x + 9} cy={truongSaPos.y + 6} r="1.7" fill="#9A3412" />
                <circle cx={truongSaPos.x - 7} cy={truongSaPos.y + 9} r="1.5" fill="#9A3412" />
                <text x={truongSaPos.x} y={truongSaPos.y + 24} textAnchor="middle">
                  QĐ. Trường Sa
                </text>
              </g>

              {/* North-to-South Spine Line connecting visible landmarks */}
              <polyline
                fill="none"
                stroke="#9A3412"
                strokeOpacity="0.24"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                points={visiblePins.map((p) => `${p.x},${p.y}`).join(' ')}
              />

              {/* Landmark Interactive Pins */}
              {visiblePins.map(({ exhibit, x, y }) => {
                const isActive = exhibit.id === activePin.id;
                const fill = REGION_COLOR[exhibit.region];
                return (
                  <g
                    key={exhibit.id}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onClick={() => setFocusedId(exhibit.id)}
                  >
                    {isActive && (
                      <circle
                        r="11.5"
                        fill={fill}
                        fillOpacity="0.18"
                        stroke={fill}
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      r={isActive ? 6 : 4.1}
                      fill={isActive ? fill : '#FBF9F5'}
                      stroke={fill}
                      strokeWidth={isActive ? 2 : 1.5}
                    />
                    {isActive && (
                      <text
                        x="9"
                        y="3.5"
                        fontSize="10.5"
                        fontWeight="700"
                        fill="#1C1917"
                        stroke="#FCF9F2"
                        strokeWidth="2.5"
                        paintOrder="stroke"
                        className="pointer-events-none"
                      >
                        {exhibit.indexLabel}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Legend */}
          <div className="mt-3 pt-3 border-t border-[#D6CEBE] flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#9A3412]" aria-hidden="true" />
                <span>Miền Bắc</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" aria-hidden="true" />
                <span>Miền Trung</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#14532D]" aria-hidden="true" />
                <span>Miền Nam</span>
              </span>
            </div>
            <span className="font-mono tabular-nums">{visiblePins.length} điểm di tích</span>
          </div>
        </div>

        {/* Right: Active Map Landmark Detail + Scrollable North->South Pin List */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="relative bg-[#FBF9F5] border border-[#D6CEBE] rounded-md p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            <ArchivalCorners />
            <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[180px] rounded-sm overflow-hidden border border-[#E2DCD2] bg-[#EBE6DF]">
              {activePin.imageUrl ? (
                <img
                  src={activePin.imageUrl}
                  alt={activePin.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ArchivalPlateVisual
                  compact
                  motif={activePin.plateMotif}
                  accessionNumber={activePin.accessionNumber}
                  title={activePin.title}
                  era={activePin.era}
                  location={activePin.location}
                />
              )}
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-mono font-semibold text-[#9A3412]">
                    #{activePin.indexLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePin.region}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {activePin.lat.toFixed(2)}°B, {activePin.lng.toFixed(2)}°Đ
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1.5 leading-snug">
                  {activePin.title}
                </h3>
                <p className="text-xs text-[#57534E] mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#9A3412] shrink-0" aria-hidden="true" />
                  <span>{activePin.location} · {activePin.era}</span>
                </p>
                <p className="text-sm text-[#44403C] mt-3 leading-relaxed line-clamp-3">
                  {activePin.paragraphs[0]}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#E2DCD2] flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectAndPlay(activePin.id, true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#9A3412] text-[#FBF9F5] hover:bg-[#7C2D12] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Xem &amp; Nghe Audio</span>
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToQrForExhibit(activePin.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#F3EFE7] text-[#1C1917] border border-[#D6CEBE] hover:border-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
                  <span>Mở Mã QR Để Quét</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick North-to-South Route Strip */}
          <div className="bg-[#F3EFE7]/75 border border-[#E2DCD2] rounded-md p-4">
            <div className="flex items-center justify-between text-xs text-[#57534E] mb-3">
              <span className="font-medium text-[#1C1917]">
                Tuyến di tích dọc Việt Nam (chọn nhanh theo vĩ độ Bắc → Nam)
              </span>
              <span className="font-mono tabular-nums">{visiblePins.length} điểm</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[250px] overflow-y-auto pr-1">
              {visiblePins.map(({ exhibit }) => {
                const isSelected = exhibit.id === activePin.id;
                return (
                  <button
                    key={exhibit.id}
                    type="button"
                    onClick={() => setFocusedId(exhibit.id)}
                    className={`text-left px-3 py-2 rounded-md border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                        : 'bg-[#FBF9F5] text-[#1C1917] border-[#E2DCD2] hover:border-[#9A3412]'
                    }`}
                  >
                    <span className="truncate font-medium">
                      <span className={`font-mono mr-1.5 ${isSelected ? 'text-[#E7A282]' : 'text-[#9A3412]'}`}>
                        {exhibit.indexLabel}.
                      </span>
                      {exhibit.title}
                    </span>
                    <span
                      className={`font-mono text-[10px] tabular-nums shrink-0 ${
                        isSelected ? 'text-stone-300' : 'text-[#57534E]'
                      }`}
                    >
                      {exhibit.lat.toFixed(1)}°B
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
