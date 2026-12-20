import React, { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Search, Smartphone, X } from 'lucide-react';
import { HeritageExhibit, HeritageRegion } from '../data/heritageData';

interface QrDirectoryGridProps {
  exhibits: HeritageExhibit[];
  highlightedExhibitId?: string;
  highlightSignal?: number;
}

type DirectoryRegion = 'Tất cả' | HeritageRegion;

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

const ScannableQrCanvas: React.FC<{ url: string; label: string }> = ({ url, label }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    QRCode.toCanvas(canvas, url, {
      width: 176,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1C1917',
        light: '#FFFFFF'
      }
    }).catch(() => {});
  }, [url]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Mã QR của ${label} để quét bằng điện thoại`}
      className="w-[152px] h-[152px] sm:w-[164px] sm:h-[164px] block rounded-xs border border-[#D6CEBE] bg-white mx-auto"
    />
  );
};

export const QrDirectoryGrid: React.FC<QrDirectoryGridProps> = ({
  exhibits,
  highlightedExhibitId,
  highlightSignal = 0
}) => {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<DirectoryRegion>('Tất cả');

  useEffect(() => {
    if (highlightSignal > 0 && highlightedExhibitId) {
      const target = exhibits.find((e) => e.id === highlightedExhibitId);
      if (target) {
        setRegion('Tất cả');
        setQuery(target.title);
      }
    }
  }, [highlightSignal, highlightedExhibitId, exhibits]);

  const baseOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://disanso.vn';

  const filtered = useMemo(() => {
    const normQ = normalizeText(query.trim());
    return exhibits.filter((item) => {
      if (region !== 'Tất cả' && item.region !== region) return false;
      if (!normQ) return true;
      return (
        normalizeText(item.title).includes(normQ) ||
        normalizeText(item.location).includes(normQ) ||
        normalizeText(item.accessionNumber).includes(normQ)
      );
    });
  }, [exhibits, query, region]);

  return (
    <div className="space-y-6">
      <div className="bg-[#FBF9F5] border border-[#E2DCD2] rounded-md p-4 sm:p-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên địa danh muốn quét..."
              className="w-full pl-9 pr-8 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="inline-flex bg-[#EBE6DF] p-0.5 rounded-md border border-[#DFD8CC] self-start md:self-auto">
            {(['Tất cả', 'Miền Bắc', 'Miền Trung', 'Miền Nam'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  region === r
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#57534E] flex items-center gap-2 pt-2 border-t border-[#E2DCD2]">
          <Smartphone className="w-4 h-4 text-[#9A3412] shrink-0" aria-hidden="true" />
          <span>
            Dùng camera điện thoại quét trực tiếp mã QR của địa danh bên dưới để mở phần giới
            thiệu và tự động phát Audio Guide trên điện thoại.
          </span>
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#FBF9F5] border border-[#E2DCD2] rounded-md p-10 text-center text-sm text-[#57534E]">
          Không tìm thấy địa danh phù hợp với từ khóa “{query}”.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => {
            const qrUrl = `${baseOrigin}/?exhibit=${item.id}&mode=audio#ho-so-chi-tiet`;
            const isHighlighted =
              highlightSignal > 0 && highlightedExhibitId === item.id;

            return (
              <div
                key={item.id}
                className={`bg-[#FBF9F5] border rounded-md p-5 flex flex-col items-center text-center gap-3.5 transition-colors ${
                  isHighlighted
                    ? 'border-[#9A3412] ring-1 ring-[#9A3412]/30'
                    : 'border-[#E2DCD2]'
                }`}
              >
                <ScannableQrCanvas url={qrUrl} label={item.title} />
                <h4 className="font-serif text-base sm:text-lg font-semibold text-[#1C1917] leading-snug">
                  {item.title}
                </h4>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
