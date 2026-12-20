import React from 'react';
import { HelpCircle, Puzzle } from 'lucide-react';
import { HeritageExhibit, HeritageRiddle } from '../data/heritageData';
import { PuzzleGame } from './PuzzleGame';
import { RiddleGame } from './RiddleGame';
import { ColorfulLacHongBanner } from './HeritageOrnaments';

export type ActiveGameTab = 'puzzle' | 'riddle';

interface HeritageGamesSectionProps {
  exhibits: HeritageExhibit[];
  riddles: HeritageRiddle[];
  activeTab: ActiveGameTab;
  onChangeTab: (tab: ActiveGameTab) => void;
  puzzleExhibitId: string;
  onChangePuzzleExhibit: (id: string) => void;
  onListenExhibit: (id: string) => void;
  onExploreExhibit: (id: string) => void;
}

export const HeritageGamesSection: React.FC<HeritageGamesSectionProps> = ({
  exhibits,
  riddles,
  activeTab,
  onChangeTab,
  puzzleExhibitId,
  onChangePuzzleExhibit,
  onListenExhibit,
  onExploreExhibit
}) => {
  return (
    <section
      id="thu-thach-so"
      className="py-10 lg:py-12 bg-dongson-pattern"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E2DCD2]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] font-semibold">
              Chọn chế độ thử thách
            </p>
            <p className="text-sm text-[#57534E] mt-1">
              Chuyển đổi linh hoạt giữa Ghép Tranh Di Sản và Giải Đố Lịch Sử
            </p>
          </div>

          {/* Segmented Tab Switcher */}
          <div className="inline-flex p-1 bg-[#EBE6DF] border border-[#DFD8CC] rounded-md shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => onChangeTab('puzzle')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'puzzle'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Puzzle className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
              <span>Ghép Tranh Di Sản</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('riddle')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'riddle'
                  ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
              <span>Giải Đố Lịch Sử</span>
            </button>
          </div>
        </div>

        <ColorfulLacHongBanner className="my-7" />

        <div>
          {activeTab === 'puzzle' ? (
            <PuzzleGame
              exhibits={exhibits}
              selectedExhibitId={puzzleExhibitId}
              onSelectExhibit={onChangePuzzleExhibit}
              onListenExhibit={onListenExhibit}
            />
          ) : (
            <RiddleGame
              riddles={riddles}
              onExploreExhibit={onExploreExhibit}
            />
          )}
        </div>
      </div>
    </section>
  );
};
