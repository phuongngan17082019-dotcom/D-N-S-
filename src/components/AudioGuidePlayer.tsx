import React, { useEffect, useRef, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX
} from 'lucide-react';
import { HeritageExhibit } from '../data/heritageData';
import {
  isAudioContextSuspended,
  resumeAudioContext,
  startAmbientResonance,
  stopAmbientResonance
} from '../utils/soundEffects';

interface AudioGuidePlayerProps {
  exhibit: HeritageExhibit;
  autoPlaySignal: number;
}

function formatSeconds(totalSec: number): string {
  const clamped = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const AudioGuidePlayer: React.FC<AudioGuidePlayerProps> = ({
  exhibit,
  autoPlaySignal
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<0.85 | 1 | 1.25>(1);
  const [ambientEnabled, setAmbientEnabled] = useState(true);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [needsTapUnlock, setNeedsTapUnlock] = useState(false);

  const spokenSegmentRef = useRef<string | null>(null);
  const tickIntervalRef = useRef<number | null>(null);
  const lastAutoPlayRef = useRef<number>(autoPlaySignal);
  const lastExhibitIdRef = useRef<string>(exhibit.id);

  useEffect(() => {
    setSpeechSupported(
      typeof window !== 'undefined' && 'speechSynthesis' in window
    );
  }, []);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel exceptions
      }
    }
    spokenSegmentRef.current = null;
  };

  const speakSegmentText = (text: string, rate: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith('vi')
      );
      if (viVoice) {
        utterance.voice = viVoice;
      }
      utterance.lang = 'vi-VN';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Graceful fallback to visual transcript + ambient audio
    }
  };

  // Handle exhibit change and autoPlaySignal atomically
  useEffect(() => {
    const exhibitChanged = lastExhibitIdRef.current !== exhibit.id;
    const autoPlayTriggered =
      autoPlaySignal > 0 && autoPlaySignal !== lastAutoPlayRef.current;

    lastExhibitIdRef.current = exhibit.id;
    lastAutoPlayRef.current = autoPlaySignal;

    if (autoPlayTriggered) {
      stopSpeech();
      stopAmbientResonance();
      setCurrentTime(0);
      spokenSegmentRef.current = null;
      setIsPlaying(true);
      return;
    }

    if (exhibitChanged) {
      setIsPlaying(false);
      setCurrentTime(0);
      stopSpeech();
      stopAmbientResonance();
      if (tickIntervalRef.current !== null) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
    }
  }, [exhibit.id, autoPlaySignal]);

  // Timer + synchronized speech + ambient sound loop
  useEffect(() => {
    if (!isPlaying) {
      stopSpeech();
      stopAmbientResonance();
      if (tickIntervalRef.current !== null) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
      return;
    }

    if (ambientEnabled) {
      startAmbientResonance();
    }

    const checkAutoplayTimer = window.setTimeout(() => {
      if (isAudioContextSuspended()) {
        setNeedsTapUnlock(true);
      } else {
        setNeedsTapUnlock(false);
      }
    }, 180);

    const stepMs = 250;
    tickIntervalRef.current = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + (stepMs / 1000) * playbackRate;
        if (next >= exhibit.audioDurationSec) {
          setIsPlaying(false);
          stopSpeech();
          stopAmbientResonance();
          return exhibit.audioDurationSec;
        }
        return next;
      });
    }, stepMs);

    return () => {
      window.clearTimeout(checkAutoplayTimer);
      if (tickIntervalRef.current !== null) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
    };
  }, [isPlaying, playbackRate, ambientEnabled, exhibit.audioDurationSec]);

  // Sync active transcript segment to speech synthesis
  useEffect(() => {
    if (!isPlaying) return;
    const activeSeg = exhibit.transcript.find(
      (seg) => currentTime >= seg.startSec && currentTime < seg.endSec
    );
    if (activeSeg && spokenSegmentRef.current !== activeSeg.id) {
      spokenSegmentRef.current = activeSeg.id;
      speakSegmentText(activeSeg.text, playbackRate);
    }
  }, [currentTime, isPlaying, exhibit.transcript, playbackRate]);

  // Toggle ambient sound live while playing
  useEffect(() => {
    if (!isPlaying) return;
    if (ambientEnabled) {
      startAmbientResonance();
    } else {
      stopAmbientResonance();
    }
  }, [ambientEnabled, isPlaying]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSpeech();
      stopAmbientResonance();
    };
  }, []);

  const handleTogglePlay = () => {
    if (currentTime >= exhibit.audioDurationSec) {
      setCurrentTime(0);
      spokenSegmentRef.current = null;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (targetSec: number) => {
    const clamped = Math.max(0, Math.min(exhibit.audioDurationSec, targetSec));
    setCurrentTime(clamped);
    spokenSegmentRef.current = null;
    if (isPlaying) {
      const seg = exhibit.transcript.find(
        (s) => clamped >= s.startSec && clamped < s.endSec
      );
      if (seg) {
        spokenSegmentRef.current = seg.id;
        speakSegmentText(seg.text, playbackRate);
      }
    }
  };

  const progressPct =
    exhibit.audioDurationSec > 0
      ? Math.min(100, (currentTime / exhibit.audioDurationSec) * 100)
      : 0;

  return (
    <div
      id="audio-guide"
      className="bg-[#F3EFE7] border border-[#DFD8CC] rounded-md p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#DFD8CC]">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#9A3412] font-semibold">
            Audio Guide · {exhibit.accessionNumber}
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
            {exhibit.audioTitle}
          </h3>
          <p className="text-xs text-[#57534E] mt-1">
            {exhibit.audioNarrator}
            {!speechSupported && ' · Chế độ đọc phụ đề đồng bộ'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAmbientEnabled((prev) => !prev)}
            aria-pressed={ambientEnabled}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#44403C] bg-[#FBF9F5] border border-[#D6CEBE] hover:border-[#9A3412] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {ambientEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#78716C]" aria-hidden="true" />
            )}
            <span>{ambientEnabled ? 'Nhạc nền: Bật' : 'Nhạc nền: Tắt'}</span>
          </button>
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="pt-4">
        {needsTapUnlock && isPlaying && (
          <button
            type="button"
            onClick={() => {
              resumeAudioContext();
              setNeedsTapUnlock(false);
              const seg = exhibit.transcript.find(
                (s) => currentTime >= s.startSec && currentTime < s.endSec
              );
              if (seg) {
                spokenSegmentRef.current = seg.id;
                speakSegmentText(seg.text, playbackRate);
              }
            }}
            className="mb-4 w-full px-4 py-2.5 text-xs font-medium bg-[#9A3412] text-[#FBF9F5] hover:bg-[#7C2D12] rounded-md transition-colors text-center cursor-pointer"
          >
            Chạm vào đây để bật âm thanh thuyết minh trên thiết bị này
          </button>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSeek(currentTime - 10)}
              aria-label="Lùi 10 giây"
              className="p-2.5 text-[#44403C] bg-[#FBF9F5] border border-[#D6CEBE] hover:border-[#1C1917] rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#9A3412] text-[#FBF9F5] hover:bg-[#7C2D12] rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  <span>Tạm Dừng</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Nghe Thuyết Minh</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleSeek(currentTime + 10)}
              aria-label="Tua tới 10 giây"
              className="p-2.5 text-[#44403C] bg-[#FBF9F5] border border-[#D6CEBE] hover:border-[#1C1917] rounded-md transition-colors cursor-pointer"
            >
              <RotateCw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[#EBE6DF] p-0.5 rounded-md border border-[#DFD8CC]">
              {([0.85, 1, 1.25] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setPlaybackRate(rate)}
                  className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded transition-colors whitespace-nowrap cursor-pointer ${
                    playbackRate === rate
                      ? 'bg-[#FBF9F5] text-[#1C1917] font-semibold shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            <span className="font-mono text-xs tabular-nums text-[#44403C]">
              {formatSeconds(currentTime)} / {formatSeconds(exhibit.audioDurationSec)}
            </span>
          </div>
        </div>

        {/* Scrubber */}
        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={exhibit.audioDurationSec}
            step={0.5}
            value={currentTime}
            aria-label="Tiến độ thuyết minh âm thanh"
            onChange={(e) => handleSeek(Number(e.target.value))}
            className="w-full h-1.5 accent-[#9A3412] cursor-pointer"
          />
          <div className="w-full bg-[#DFD8CC] h-1 rounded-full overflow-hidden -mt-1.5 pointer-events-none">
            <div
              className="bg-[#9A3412] h-full transition-all duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Interactive Synchronized Transcript */}
        <div className="mt-5 pt-4 border-t border-[#DFD8CC]">
          <p className="text-xs uppercase tracking-[0.12em] text-[#57534E] font-medium mb-3">
            Nội dung thuyết minh đồng bộ (chọn đoạn để nghe)
          </p>
          <div className="space-y-2">
            {exhibit.transcript.map((seg) => {
              const isActive =
                currentTime >= seg.startSec && currentTime < seg.endSec;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => {
                    handleSeek(seg.startSec);
                    if (!isPlaying) {
                      setIsPlaying(true);
                    }
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-md border transition-colors cursor-pointer flex items-start gap-3 ${
                    isActive
                      ? 'bg-[#FBF9F5] border-[#9A3412] text-[#1C1917]'
                      : 'bg-transparent border-transparent hover:bg-[#EBE6DF]/70 text-[#57534E]'
                  }`}
                >
                  <span className="font-mono text-xs tabular-nums text-[#9A3412] shrink-0 pt-0.5">
                    {formatSeconds(seg.startSec)}
                  </span>
                  <span className="text-sm leading-relaxed">{seg.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
