import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { HeritageRiddle } from '../data/heritageData';
import {
  playGentleError,
  playTileClick,
  playVictoryChime
} from '../utils/soundEffects';

type RiddleGameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface RiddleGameProps {
  riddles: HeritageRiddle[];
  onExploreExhibit: (exhibitId: string) => void;
}

const RIDDLE_BEST_KEY = 'disanso_riddle_best_v1';

export const RiddleGame: React.FC<RiddleGameProps> = ({
  riddles,
  onExploreExhibit
}) => {
  const [gameState, setGameState] = useState<RiddleGameState>('TITLE_MENU');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [bestScore, setBestScore] = useState<number>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RIDDLE_BEST_KEY);
      if (saved) setBestScore(Number(saved) || 0);
    } catch {
      // Ignore storage error
    }
  }, []);

  const currentRiddle = riddles[currentIdx];

  const handleStart = () => {
    playTileClick();
    setGameState('PLAYING');
    setCurrentIdx(0);
    setScore(0);
    setRevealedHints(0);
    setSelectedOption(null);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === currentRiddle.correctIndex;
    if (isCorrect) {
      const nextScore = score + 1;
      setScore(nextScore);
      playVictoryChime();
      if (nextScore > bestScore) {
        setBestScore(nextScore);
        try {
          localStorage.setItem(RIDDLE_BEST_KEY, String(nextScore));
        } catch {
          // Ignore storage error
        }
      }
    } else {
      playGentleError();
    }
  };

  const handleNext = () => {
    playTileClick();
    if (currentIdx + 1 >= riddles.length) {
      setGameState('ROUND_SUMMARY');
    } else {
      setCurrentIdx((prev) => prev + 1);
      setRevealedHints(0);
      setSelectedOption(null);
    }
  };

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="bg-[#F3EFE7]/75 border border-[#E2DCD2] rounded-md p-6 sm:p-10 max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-[0.14em] text-[#9A3412] font-semibold">
          Thử Thách Tri Thức · {riddles.length} Câu Đố Di Sản
        </p>
        <h3 className="font-serif text-3xl font-semibold text-[#1C1917] mt-2">
          Giải Đố Di Sản Văn Hóa Việt Nam
        </h3>
        <p className="text-sm sm:text-base text-[#44403C] mt-3 leading-relaxed max-w-2xl">
          Mỗi câu đố đưa ra một chi tiết kiến trúc hoặc cổ vật đặc sắc. Bạn có thể mở tối đa hai
          gợi ý bối cảnh trước khi chọn đáp án và khám phá lời giải lịch sử đi kèm.
        </p>

        <div className="mt-6 pt-5 border-t border-[#DFD8CC] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#57534E] font-mono tabular-nums">
            Điểm cao nhất đã lưu: <strong className="text-[#1C1917]">{bestScore}/{riddles.length}</strong>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#9A3412] text-[#FBF9F5] hover:bg-[#7C2D12] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Bắt Đầu Giải Đố</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'ROUND_SUMMARY') {
    const accuracy = Math.round((score / riddles.length) * 100);
    return (
      <div className="bg-[#F3EFE7]/75 border border-[#E2DCD2] rounded-md p-6 sm:p-10 max-w-3xl mx-auto">
        <div className="flex items-center gap-2.5 text-[#9A3412]">
          <Award className="w-6 h-6" aria-hidden="true" />
          <span className="text-xs uppercase tracking-[0.14em] font-semibold">
            Tổng Kết Thử Thách
          </span>
        </div>

        <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2">
          Bạn đạt {score}/{riddles.length} câu trả lời chính xác
        </h3>
        <p className="text-sm text-[#44403C] mt-2">
          Tỷ lệ chính xác:{' '}
          <span className="font-mono tabular-nums font-semibold text-[#1C1917]">
            {accuracy}%
          </span>{' '}
          · Kỷ lục cá nhân:{' '}
          <span className="font-mono tabular-nums font-semibold text-[#1C1917]">
            {bestScore}/{riddles.length}
          </span>
        </p>

        <div className="mt-7 pt-5 border-t border-[#DFD8CC] flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1C1917] text-[#FBF9F5] hover:bg-[#292524] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Chơi Lại</span>
          </button>
        </div>
      </div>
    );
  }

  const hasAnswered = selectedOption !== null;
  const isCorrectAnswer = selectedOption === currentRiddle.correctIndex;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Clue Image & Hint Column */}
      <div className="lg:col-span-5 space-y-4">
        <div className="aspect-[4/3] bg-[#EBE6DF] border border-[#E2DCD2] rounded-md overflow-hidden">
          <img
            src={currentRiddle.imageUrl}
            alt={currentRiddle.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 2-Tier Hint System */}
        <div className="bg-[#F3EFE7]/80 border border-[#E2DCD2] rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium">
              Gợi ý ({revealedHints}/2)
            </span>
            {!hasAnswered && revealedHints < 2 && (
              <button
                type="button"
                onClick={() => {
                  playTileClick();
                  setRevealedHints((prev) => Math.min(2, prev + 1));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FBF9F5] border border-[#D6CEBE] hover:border-[#9A3412] text-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
                <span>Mở gợi ý {revealedHints + 1}</span>
              </button>
            )}
          </div>

          {revealedHints === 0 ? (
            <p className="text-xs text-[#57534E]">
              Nhấn nút mở gợi ý nếu bạn cần thêm dữ kiện lịch sử hoặc đặc điểm nhận diện hiện vật.
            </p>
          ) : (
            <ul className="space-y-2 text-xs text-[#292524]">
              {currentRiddle.hints.slice(0, revealedHints).map((hintText, idx) => (
                <li
                  key={idx}
                  className="p-2.5 bg-[#FBF9F5] border border-[#E2DCD2] rounded-sm leading-relaxed"
                >
                  <strong className="text-[#78350F]">Gợi ý {idx + 1}:</strong> {hintText}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Question & Options Column */}
      <div className="lg:col-span-7 bg-[#F3EFE7]/70 border border-[#E2DCD2] rounded-md p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DFD8CC] text-xs font-mono tabular-nums text-[#57534E]">
          <span>
            Câu {currentIdx + 1} / {riddles.length}
          </span>
          <span>Điểm hiện tại: {score}</span>
        </div>

        <p className="text-xs uppercase tracking-[0.12em] text-[#9A3412] font-semibold mt-5">
          {currentRiddle.title}
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-1.5 leading-snug">
          {currentRiddle.question}
        </h3>

        <div className="mt-6 space-y-2.5">
          {currentRiddle.options.map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            const isSelected = selectedOption === idx;
            const isCorrectOpt = idx === currentRiddle.correctIndex;

            let optionStyle =
              'bg-[#FBF9F5] border-[#D6CEBE] text-[#1C1917] hover:border-[#9A3412]';
            if (hasAnswered) {
              if (isCorrectOpt) {
                optionStyle =
                  'bg-[#ECFDF5] border-[#14532D] text-[#14532D] font-medium';
              } else if (isSelected && !isCorrectOpt) {
                optionStyle =
                  'bg-[#FEF2F2] border-[#9A3412] text-[#9A3412]';
              } else {
                optionStyle = 'bg-[#FBF9F5]/60 border-[#E2DCD2] text-[#78716C]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[48px] px-4 py-3 text-left text-sm rounded-md border transition-colors flex items-center justify-between gap-3 ${
                  hasAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold w-6 h-6 rounded-sm bg-[#EBE6DF] text-[#1C1917] flex items-center justify-center shrink-0">
                    {letter}
                  </span>
                  <span>{opt}</span>
                </div>

                {hasAnswered && isCorrectOpt && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Đáp án đúng</span>
                  </span>
                )}
                {hasAnswered && isSelected && !isCorrectOpt && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9A3412] shrink-0">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Chưa đúng</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next Control */}
        {hasAnswered && (
          <div className="mt-6 pt-5 border-t border-[#DFD8CC] space-y-4">
            <div className="p-4 bg-[#FBF9F5] border border-[#E2DCD2] rounded-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#78350F]">
                {isCorrectAnswer ? 'Chính xác · Tư liệu giải thích' : 'Giải thích lịch sử'}
              </p>
              <p className="text-sm text-[#292524] mt-1 leading-relaxed">
                {currentRiddle.explanation}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onExploreExhibit(currentRiddle.exhibitId)}
                className="text-xs font-medium text-[#57534E] hover:text-[#9A3412] underline underline-offset-4 cursor-pointer"
              >
                Xem hồ sơ hiện vật liên quan
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1C1917] text-[#FBF9F5] hover:bg-[#292524] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>
                  {currentIdx + 1 >= riddles.length ? 'Xem Kết Quả' : 'Câu Tiếp Theo'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
