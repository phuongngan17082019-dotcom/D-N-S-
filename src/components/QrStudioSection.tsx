import React from 'react';
import { HeritageExhibit } from '../data/heritageData';
import { QrDirectoryGrid } from './QrDirectoryGrid';
import { ColorfulLacHongBanner } from './HeritageOrnaments';

interface QrStudioSectionProps {
  exhibits: HeritageExhibit[];
  presetExhibitId: string;
  presetSignal: number;
}

export const QrStudioSection: React.FC<QrStudioSectionProps> = ({
  exhibits,
  presetExhibitId,
  presetSignal
}) => {
  return (
    <section id="ma-qr-di-san" className="py-10 lg:py-12 bg-[#FBF9F5] bg-dongson-pattern">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Visual 3-Step Phone QR Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {[
            {
              step: '01',
              title: 'Chọn địa danh bên dưới',
              desc: 'Lọc theo tên hoặc 3 miền Bắc – Trung – Nam'
            },
            {
              step: '02',
              title: 'Đưa camera điện thoại vào mã QR',
              desc: 'Quét trực tiếp mã QR hiển thị trên màn hình này'
            },
            {
              step: '03',
              title: 'Mở hồ sơ & tự động phát Audio',
              desc: 'Điện thoại tự mở bài giới thiệu kèm thuyết minh'
            }
          ].map((s) => (
            <div
              key={s.step}
              className="relative bg-[#F3EFE7] border border-[#DFD8CC] rounded-md px-4 py-3.5 flex items-start gap-3"
            >
              <span className="font-mono text-xs font-bold text-[#FBF9F5] bg-[#9A3412] w-6 h-6 rounded-sm flex items-center justify-center shrink-0 mt-0.5">
                {s.step}
              </span>
              <div>
                <p className="text-sm font-semibold text-[#1C1917]">{s.title}</p>
                <p className="text-xs text-[#57534E] mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <ColorfulLacHongBanner className="mb-8" />

        <QrDirectoryGrid
          exhibits={exhibits}
          highlightedExhibitId={presetExhibitId}
          highlightSignal={presetSignal}
        />
      </div>
    </section>
  );
};
