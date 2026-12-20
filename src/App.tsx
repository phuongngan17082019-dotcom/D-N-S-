import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VietnamHeritageMap } from './components/VietnamHeritageMap';
import { ExhibitionSection } from './components/ExhibitionSection';
import { QrStudioSection } from './components/QrStudioSection';
import {
  ActiveGameTab,
  HeritageGamesSection
} from './components/HeritageGamesSection';
import { AppPageId, PageTopBanner } from './components/HeritageOrnaments';
import { HERITAGE_EXHIBITS, HERITAGE_RIDDLES } from './data/heritageData';

const VALID_PAGES: AppPageId[] = [
  'trang-chu',
  'so-do',
  'ma-qr',
  'danh-muc',
  'thu-thach'
];

export default function App() {
  const [activePage, setActivePage] = useState<AppPageId>('trang-chu');
  const [selectedExhibitId, setSelectedExhibitId] = useState<string>(
    HERITAGE_EXHIBITS[0].id
  );
  const [audioAutoPlaySignal, setAudioAutoPlaySignal] = useState<number>(0);

  // Highlight state when jumping to QR directory from Map or Exhibition card
  const [qrPresetExhibitId, setQrPresetExhibitId] = useState<string>(
    HERITAGE_EXHIBITS[0].id
  );
  const [qrPresetSignal, setQrPresetSignal] = useState<number>(0);

  // Games section state
  const [activeGameTab, setActiveGameTab] = useState<ActiveGameTab>('puzzle');
  const [puzzleExhibitId, setPuzzleExhibitId] = useState<string>(
    HERITAGE_EXHIBITS[1].id
  );

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navigateToPage = (page: AppPageId, scrollTop = true) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const nextUrl =
        page === 'trang-chu'
          ? window.location.pathname
          : `${window.location.pathname}?page=${page}`;
      try {
        window.history.pushState({ page }, '', nextUrl);
      } catch {
        // Ignore history restrictions in sandboxed iframes
      }
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Support QR deep-links (?exhibit=...&mode=audio|article) AND ?page=... routing
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const exhibitParam = params.get('exhibit');
      const modeParam = params.get('mode');
      const pageParam = params.get('page') as AppPageId | null;

      if (exhibitParam) {
        const matched = HERITAGE_EXHIBITS.find((e) => e.id === exhibitParam);
        if (matched) {
          setActivePage('danh-muc');
          setSelectedExhibitId(matched.id);
          setQrPresetExhibitId(matched.id);
          if (modeParam === 'audio' || !modeParam) {
            setAudioAutoPlaySignal((s) => s + 1);
          }
          window.setTimeout(() => scrollToElement('ho-so-chi-tiet'), 180);
          return;
        }
      }

      if (pageParam && VALID_PAGES.includes(pageParam)) {
        setActivePage(pageParam);
      } else {
        setActivePage('trang-chu');
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const handleOpenQrForExhibit = (exhibitId: string) => {
    setQrPresetExhibitId(exhibitId);
    setQrPresetSignal((s) => s + 1);
    navigateToPage('ma-qr', true);
  };

  // Switches to Danh Mục Bắc-Nam page, selects landmark, scrolls to dossier, and auto-plays Audio Guide
  const handleOpenLandmarkAndPlay = (
    exhibitId: string,
    mode: 'article' | 'audio'
  ) => {
    setSelectedExhibitId(exhibitId);
    if (mode === 'audio') {
      setAudioAutoPlaySignal((s) => s + 1);
    }
    navigateToPage('danh-muc', false);
    window.setTimeout(() => scrollToElement('ho-so-chi-tiet'), 120);
  };

  const handlePlayPuzzleWithExhibit = (exhibitId: string) => {
    setPuzzleExhibitId(exhibitId);
    setActiveGameTab('puzzle');
    navigateToPage('thu-thach', true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header
        activePage={activePage}
        onNavigatePage={(page) => {
          if (page === 'ma-qr') {
            setQrPresetSignal(0);
          }
          navigateToPage(page, true);
        }}
      />

      <main className="flex-1">
        {activePage === 'trang-chu' && (
          <HeroSection
            exhibits={HERITAGE_EXHIBITS}
            onNavigatePage={(page) => navigateToPage(page, true)}
            onSelectHighlightExhibit={(id, autoPlayAudio) =>
              handleOpenLandmarkAndPlay(id, autoPlayAudio ? 'audio' : 'article')
            }
          />
        )}

        {activePage === 'so-do' && (
          <div>
            <PageTopBanner
              kicker="Trang 01 · Bản Đồ Di Tích Việt Nam"
              title="Sơ đồ phân bố 26 di tích lịch sử từ Bắc vào Nam"
              subtitle="Khám phá vị trí từng địa danh theo hệ tọa độ địa lý Việt Nam, lọc theo ba miền và nghe thuyết minh trực tiếp."
              onBackHome={() => navigateToPage('trang-chu', true)}
            />
            <VietnamHeritageMap
              exhibits={HERITAGE_EXHIBITS}
              selectedExhibitId={selectedExhibitId}
              onSelectAndPlay={(id, autoPlayAudio) =>
                handleOpenLandmarkAndPlay(id, autoPlayAudio ? 'audio' : 'article')
              }
              onJumpToQrForExhibit={(id) => handleOpenQrForExhibit(id)}
            />
          </div>
        )}

        {activePage === 'ma-qr' && (
          <div>
            <PageTopBanner
              kicker="Trang 02 · Kho Mã QR Địa Danh"
              title="Dùng điện thoại quét mã QR để đọc bài & nghe Audio Guide"
              subtitle="Mỗi mã QR gắn trực tiếp với hồ sơ bài viết và giọng đọc thuyết minh của địa danh. Bạn chỉ cần hướng camera điện thoại vào mã QR trên màn hình."
              onBackHome={() => navigateToPage('trang-chu', true)}
            />
            <QrStudioSection
              exhibits={HERITAGE_EXHIBITS}
              presetExhibitId={qrPresetExhibitId}
              presetSignal={qrPresetSignal}
            />
          </div>
        )}

        {activePage === 'danh-muc' && (
          <div>
            <PageTopBanner
              kicker="Trang 03 · Danh Mục Địa Danh Theo Chiều Bắc → Nam"
              title="Hành trình 26 di tích từ Cực Bắc Lũng Cú đến Côn Đảo"
              subtitle="Sắp xếp chuẩn theo vĩ độ địa lý từ 23.36°B xuống 8.68°B, kèm hồ sơ khảo cứu chi tiết và trình phát Audio Guide đồng bộ phụ đề."
              onBackHome={() => navigateToPage('trang-chu', true)}
            />
            <ExhibitionSection
              exhibits={HERITAGE_EXHIBITS}
              selectedExhibitId={selectedExhibitId}
              onSelectExhibit={setSelectedExhibitId}
              audioAutoPlaySignal={audioAutoPlaySignal}
              onCreateQrForExhibit={handleOpenQrForExhibit}
              onPlayPuzzleWithExhibit={handlePlayPuzzleWithExhibit}
            />
          </div>
        )}

        {activePage === 'thu-thach' && (
          <div>
            <PageTopBanner
              kicker="Trang 04 · Trò Chơi Thử Thách Số"
              title="Mini-game ghép tranh di tích & giải đố lịch sử"
              subtitle="Khôi phục ảnh chụp 17 địa danh lịch sử ở cấp độ 3×3 hoặc 4×4 và chinh phục 16 câu đố di sản với hai tầng gợi ý."
              onBackHome={() => navigateToPage('trang-chu', true)}
            />
            <HeritageGamesSection
              exhibits={HERITAGE_EXHIBITS}
              riddles={HERITAGE_RIDDLES}
              activeTab={activeGameTab}
              onChangeTab={setActiveGameTab}
              puzzleExhibitId={puzzleExhibitId}
              onChangePuzzleExhibit={setPuzzleExhibitId}
              onListenExhibit={(id) => handleOpenLandmarkAndPlay(id, 'audio')}
              onExploreExhibit={(id) => handleOpenLandmarkAndPlay(id, 'article')}
            />
          </div>
        )}
      </main>

      <footer className="bg-[#F3EFE7] border-t border-[#E2DCD2] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <span className="font-serif text-base font-semibold text-[#1C1917]">
              Di Sản Số
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Không gian di sản tương tác: Sơ đồ Việt Nam, Mã QR, Audio Guide Bắc – Nam &amp; Mini-game</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {(
              [
                ['trang-chu', 'Trang Chủ'],
                ['so-do', 'Sơ Đồ Di Tích'],
                ['ma-qr', 'Mã QR Địa Danh'],
                ['danh-muc', 'Danh Mục Bắc – Nam'],
                ['thu-thach', 'Thử Thách Số']
              ] as [AppPageId, string][]
            ).map(([pageId, label]) => (
              <button
                key={pageId}
                type="button"
                onClick={() => navigateToPage(pageId, true)}
                className={`transition-colors cursor-pointer ${
                  activePage === pageId
                    ? 'text-[#9A3412] font-semibold'
                    : 'hover:text-[#1C1917]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
