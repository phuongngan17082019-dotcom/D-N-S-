import React, { useCallback, useEffect, useState } from 'react';
import {
  Eye,
  EyeOff,
  Headphones,
  Hash,
  RotateCcw,
  Shuffle,
  Trophy,
  Volume2,
  VolumeX
} from 'lucide-react';
import { HeritageExhibit } from '../data/heritageData';
import { playTileClick, playVictoryChime } from '../utils/soundEffects';

type PuzzleMode = 'swap' | 'sliding';
type GridDimension = 3 | 4;

interface PuzzleGameProps {
  exhibits: HeritageExhibit[];
  selectedExhibitId: string;
  onSelectExhibit: (id: string) => void;
  onListenExhibit: (id: string) => void;
}

interface BestRecord {
  moves: number;
  seconds: number;
}

const STORAGE_KEY = 'disanso_puzzle_records_v1';

function createSolvedBoard(totalTiles: number): number[] {
  return Array.from({ length: totalTiles }, (_, idx) => idx);
}

function isBoardSolved(board: number[]): boolean {
  return board.every((val, idx) => val === idx);
}

function shuffleSwapBoard(totalTiles: number): number[] {
  const arr = createSolvedBoard(totalTiles);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (isBoardSolved(arr)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

// Guaranteed solvable shuffle for Sliding Puzzle via legal neighbor moves from solved state
function shuffleSlidingBoard(dim: GridDimension): number[] {
  const total = dim * dim;
  const arr = createSolvedBoard(total);
  const emptyVal = total - 1;
  let emptyIdx = total - 1;
  let previousIdx = -1;

  const steps = dim === 3 ? 90 : 160;
  for (let s = 0; s < steps; s++) {
    const row = Math.floor(emptyIdx / dim);
    const col = emptyIdx % dim;
    const neighbors: number[] = [];
    if (row > 0) neighbors.push(emptyIdx - dim);
    if (row < dim - 1) neighbors.push(emptyIdx + dim);
    if (col > 0) neighbors.push(emptyIdx - 1);
    if (col < dim - 1) neighbors.push(emptyIdx + 1);

    const candidates = neighbors.filter((n) => n !== previousIdx);
    const chosen =
      candidates[Math.floor(Math.random() * candidates.length)] ?? neighbors[0];

    [arr[emptyIdx], arr[chosen]] = [arr[chosen], arr[emptyIdx]];
    previousIdx = emptyIdx;
    emptyIdx = chosen;
  }

  // Ensure it did not accidentally land back on solved
  if (isBoardSolved(arr)) {
    const swapIdx = emptyIdx === 0 ? 1 : 0;
    const altIdx = emptyIdx === 2 ? 3 : 2;
    if (arr[swapIdx] !== emptyVal && arr[altIdx] !== emptyVal) {
      [arr[swapIdx], arr[altIdx]] = [arr[altIdx], arr[swapIdx]];
    }
  }
  return arr;
}

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const PuzzleGame: React.FC<PuzzleGameProps> = ({
  exhibits,
  selectedExhibitId,
  onSelectExhibit,
  onListenExhibit
}) => {
  const [mode, setMode] = useState<PuzzleMode>('swap');
  const [dim, setDim] = useState<GridDimension>(3);
  const [board, setBoard] = useState<number[]>(() => shuffleSwapBoard(9));
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [moves, setMoves] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [showReference, setShowReference] = useState<boolean>(false);
  const [showTileNumbers, setShowTileNumbers] = useState<boolean>(true);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [records, setRecords] = useState<Record<string, BestRecord>>({});

  const photoExhibits = exhibits.filter((item) => Boolean(item.imageUrl));
  const activeExhibit =
    photoExhibits.find((item) => item.id === selectedExhibitId) || photoExhibits[0];

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setRecords(JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const recordKey = `${activeExhibit.id}_${mode}_${dim}`;
  const currentBest = records[recordKey];

  const resetBoard = useCallback(
    (nextMode: PuzzleMode, nextDim: GridDimension) => {
      const total = nextDim * nextDim;
      setBoard(
        nextMode === 'swap'
          ? shuffleSwapBoard(total)
          : shuffleSlidingBoard(nextDim)
      );
      setSelectedSlot(null);
      setMoves(0);
      setElapsedSec(0);
      setHasStarted(false);
      setIsSolved(false);
    },
    []
  );

  // Re-shuffle whenever exhibit, mode, or grid dimension changes
  useEffect(() => {
    resetBoard(mode, dim);
  }, [activeExhibit.id, mode, dim, resetBoard]);

  // Game clock
  useEffect(() => {
    if (!hasStarted || isSolved) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hasStarted, isSolved]);

  const handleVictory = useCallback(
    (finalMoves: number, finalSeconds: number) => {
      setIsSolved(true);
      if (soundOn) {
        playVictoryChime();
      }
      setRecords((prev) => {
        const existing = prev[recordKey];
        const isBetter =
          !existing ||
          finalMoves < existing.moves ||
          (finalMoves === existing.moves && finalSeconds < existing.seconds);
        if (!isBetter) return prev;
        const updated = {
          ...prev,
          [recordKey]: { moves: finalMoves, seconds: finalSeconds }
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage failure
        }
        return updated;
      });
    },
    [recordKey, soundOn]
  );

  const handleTileAction = (slotIndex: number) => {
    if (isSolved) return;

    if (mode === 'swap') {
      if (selectedSlot === null) {
        setSelectedSlot(slotIndex);
        if (soundOn) playTileClick();
        return;
      }
      if (selectedSlot === slotIndex) {
        setSelectedSlot(null);
        return;
      }

      if (!hasStarted) setHasStarted(true);
      const next = [...board];
      [next[selectedSlot], next[slotIndex]] = [next[slotIndex], next[selectedSlot]];
      const nextMoves = moves + 1;
      setBoard(next);
      setMoves(nextMoves);
      setSelectedSlot(null);
      if (soundOn) playTileClick();

      if (isBoardSolved(next)) {
        handleVictory(nextMoves, elapsedSec);
      }
      return;
    }

    // Sliding mode
    const total = dim * dim;
    const emptyVal = total - 1;
    const emptyIndex = board.indexOf(emptyVal);
    if (emptyIndex === -1 || slotIndex === emptyIndex) return;

    const r1 = Math.floor(slotIndex / dim);
    const c1 = slotIndex % dim;
    const r2 = Math.floor(emptyIndex / dim);
    const c2 = emptyIndex % dim;
    const isAdjacent = Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;

    if (!isAdjacent) return;

    if (!hasStarted) setHasStarted(true);
    const next = [...board];
    [next[emptyIndex], next[slotIndex]] = [next[slotIndex], next[emptyIndex]];
    const nextMoves = moves + 1;
    setBoard(next);
    setMoves(nextMoves);
    if (soundOn) playTileClick();

    if (isBoardSolved(next)) {
      handleVictory(nextMoves, elapsedSec);
    }
  };

  const totalTiles = dim * dim;
  const emptyValue = totalTiles - 1;
  const correctCount = board.filter((val, idx) => val === idx).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Controls & Setup */}
      <div className="lg:col-span-5 space-y-5 bg-[#F3EFE7]/75 border border-[#E2DCD2] rounded-md p-5 sm:p-6">
        <div>
          <label
            htmlFor="puzzle-exhibit-select"
            className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2"
          >
            Chọn bức tranh di sản
          </label>
          <select
            id="puzzle-exhibit-select"
            value={activeExhibit.id}
            onChange={(e) => onSelectExhibit(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
          >
            {photoExhibits.map((item) => (
              <option key={item.id} value={item.id}>
                {item.indexLabel}. {item.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2">
              Kiểu ghép
            </span>
            <div className="flex bg-[#EBE6DF] p-1 rounded-md border border-[#DFD8CC]">
              <button
                type="button"
                onClick={() => setMode('swap')}
                className={`flex-1 py-1.5 px-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'swap'
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Hoán Đổi Ô
              </button>
              <button
                type="button"
                onClick={() => setMode('sliding')}
                className={`flex-1 py-1.5 px-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'sliding'
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Trượt Ô
              </button>
            </div>
          </div>

          <div>
            <span className="block text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-2">
              Kích thước lưới
            </span>
            <div className="flex bg-[#EBE6DF] p-1 rounded-md border border-[#DFD8CC]">
              <button
                type="button"
                onClick={() => setDim(3)}
                className={`flex-1 py-1.5 px-2 text-xs font-mono tabular-nums font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  dim === 3
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                3 × 3
              </button>
              <button
                type="button"
                onClick={() => setDim(4)}
                className={`flex-1 py-1.5 px-2 text-xs font-mono tabular-nums font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  dim === 4
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                4 × 4
              </button>
            </div>
          </div>
        </div>

        {/* Live HUD Metrics */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#DFD8CC] text-center">
          <div className="bg-[#FBF9F5] border border-[#E2DCD2] rounded-md py-2.5 px-2">
            <p className="text-[11px] uppercase tracking-wider text-[#57534E]">Số bước</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#1C1917] mt-0.5">
              {moves}
            </p>
          </div>
          <div className="bg-[#FBF9F5] border border-[#E2DCD2] rounded-md py-2.5 px-2">
            <p className="text-[11px] uppercase tracking-wider text-[#57534E]">Thời gian</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#1C1917] mt-0.5">
              {formatTimer(elapsedSec)}
            </p>
          </div>
          <div className="bg-[#FBF9F5] border border-[#E2DCD2] rounded-md py-2.5 px-2">
            <p className="text-[11px] uppercase tracking-wider text-[#57534E]">Đúng vị trí</p>
            <p className="font-mono text-lg font-semibold tabular-nums text-[#9A3412] mt-0.5">
              {correctCount}/{totalTiles}
            </p>
          </div>
        </div>

        {/* Utility Buttons */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => resetBoard(mode, dim)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1C1917] text-[#FBF9F5] hover:bg-[#292524] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Xáo Trộn Lại</span>
          </button>

          <button
            type="button"
            onClick={() => setShowReference((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FBF9F5] border border-[#D6CEBE] hover:border-[#9A3412] text-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {showReference ? (
              <EyeOff className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
            ) : (
              <Eye className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
            )}
            <span>{showReference ? 'Ẩn ảnh mẫu' : 'Xem ảnh mẫu'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTileNumbers((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FBF9F5] border border-[#D6CEBE] hover:border-[#9A3412] text-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Hash className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
            <span>{showTileNumbers ? 'Ẩn số ô' : 'Hiện số ô'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSoundOn((prev) => !prev)}
            aria-label={soundOn ? 'Tắt âm thanh trò chơi' : 'Bật âm thanh trò chơi'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FBF9F5] border border-[#D6CEBE] hover:border-[#9A3412] text-[#1C1917] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#78716C]" aria-hidden="true" />
            )}
            <span>{soundOn ? 'Âm: Bật' : 'Âm: Tắt'}</span>
          </button>
        </div>

        {/* Reference Thumbnail + Best Score */}
        {showReference && (
          <div className="pt-3 border-t border-[#DFD8CC]">
            <p className="text-xs text-[#57534E] mb-2">Ảnh gốc đối chiếu:</p>
            <div className="w-40 aspect-square rounded-md overflow-hidden border border-[#D6CEBE]">
              <img
                src={activeExhibit.imageUrl}
                alt={`Ảnh mẫu ${activeExhibit.title}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-[#DFD8CC] flex items-center justify-between text-xs text-[#57534E]">
          <span>
            {mode === 'swap'
              ? 'Chạm lần lượt 2 mảnh tranh để đổi chỗ cho nhau.'
              : 'Chạm vào mảnh kề ô trống để trượt tranh về đúng vị trí.'}
          </span>
          {currentBest && (
            <span className="font-mono tabular-nums text-[#78350F] shrink-0 ml-2">
              Kỷ lục: {currentBest.moves} bước · {formatTimer(currentBest.seconds)}
            </span>
          )}
        </div>
      </div>

      {/* Right Interactive Puzzle Board */}
      <div className="lg:col-span-7 flex flex-col items-center">
        <div className="w-full max-w-[460px]">
          <div
            className="grid gap-1.5 bg-[#292524] p-2.5 rounded-md border border-[#1C1917] aspect-square select-none"
            style={{
              gridTemplateColumns: `repeat(${dim}, minmax(0, 1fr))`
            }}
          >
            {board.map((tileValue, slotIndex) => {
              const isEmptySlidingTile =
                mode === 'sliding' && !isSolved && tileValue === emptyValue;

              if (isEmptySlidingTile) {
                return (
                  <div
                    key={`empty-${slotIndex}`}
                    aria-label="Ô trống"
                    className="rounded-xs bg-[#1C1917]/75 border border-dashed border-stone-600/50"
                  />
                );
              }

              const targetRow = Math.floor(tileValue / dim);
              const targetCol = tileValue % dim;
              const isSelected = selectedSlot === slotIndex;
              const isInPlace = tileValue === slotIndex;

              return (
                <button
                  key={`tile-${slotIndex}`}
                  type="button"
                  onClick={() => handleTileAction(slotIndex)}
                  aria-label={`Mảnh tranh số ${tileValue + 1}`}
                  className={`relative rounded-xs overflow-hidden transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF9F5] ${
                    isSelected
                      ? 'ring-3 ring-[#F59E0B] scale-[0.96] z-10'
                      : 'hover:brightness-105 active:scale-[0.98]'
                  }`}
                >
                  <img
                    src={activeExhibit.imageUrl}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="absolute max-w-none object-cover pointer-events-none select-none"
                    style={{
                      width: `${dim * 100}%`,
                      height: `${dim * 100}%`,
                      left: `-${targetCol * 100}%`,
                      top: `-${targetRow * 100}%`
                    }}
                  />
                  {showTileNumbers && !isSolved && (
                    <span
                      className={`absolute top-1 left-1 px-1.5 py-0.5 text-[11px] font-mono tabular-nums leading-none rounded-xs z-10 ${
                        isInPlace
                          ? 'bg-[#14532D]/85 text-[#FBF9F5]'
                          : 'bg-[#1C1917]/75 text-stone-200'
                      }`}
                    >
                      {tileValue + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Victory Banner below board */}
          {isSolved && (
            <div className="mt-4 p-5 bg-[#F3EFE7] border border-[#9A3412] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#9A3412] font-semibold text-sm">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>Hoàn Thành Bức Tranh Di Sản</span>
                </div>
                <p className="text-sm text-[#1C1917] mt-1 font-mono tabular-nums">
                  {activeExhibit.title} · {moves} bước · {formatTimer(elapsedSec)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => resetBoard(mode, dim)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1C1917] text-[#FBF9F5] hover:bg-[#292524] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Chơi Lại</span>
                </button>
                <button
                  type="button"
                  onClick={() => onListenExhibit(activeExhibit.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#9A3412] text-[#FBF9F5] hover:bg-[#7C2D12] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Nghe Thuyết Minh</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
