import React, { useState, useEffect } from 'react';

interface AudioPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  duration: string;
}

export const AudioPlayerModal: React.FC<AudioPlayerModalProps> = ({
  isOpen,
  onClose,
  title,
  duration,
}) => {
  if (!isOpen) return null;

  const [isPlaying, setIsPlaying] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const totalSeconds = parseInt(duration.split(':')[1], 10) || 30;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev >= totalSeconds) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalSeconds]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131b2e]/55 backdrop-blur-xs"
      />
      <div className="relative z-10 bg-white rounded-3xl p-5 max-w-xs w-full shadow-2xl space-y-4 text-center border border-[#bcc9c6]/30 animate-fadeIn">
        <div className="flex items-center justify-between border-b border-[#f2f3ff] pb-2 text-right">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#89f5e7]/50 text-[#00685f] flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">volume_up</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#131b2e]">استماع لتلاوة الطفل</h3>
              <p className="text-[10px] text-[#6d7a77]">{title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947]"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>

        {/* Animated Waveform Visualizer */}
        <div className="h-16 bg-[#f2f3ff] rounded-2xl p-2 flex items-center justify-center gap-1">
          {[12, 28, 44, 20, 36, 52, 24, 40, 16, 48, 30, 18, 42, 22].map(
            (height, i) => (
              <div
                key={i}
                className="w-1.5 bg-[#00685f] rounded-full transition-all duration-300"
                style={{
                  height: isPlaying
                    ? `${Math.max(8, (height * ((i + seconds) % 5 + 2)) / 5)}px`
                    : '10px',
                  opacity: (seconds / totalSeconds) * 14 >= i ? 1 : 0.35,
                }}
              />
            )
          )}
        </div>

        {/* Progress Bar & Timers */}
        <div className="space-y-1">
          <div className="w-full bg-[#dae2fd] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#00685f] h-full transition-all duration-300"
              style={{ width: `${(seconds / totalSeconds) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-[#6d7a77]">
            <span>{formatTime(seconds)}</span>
            <span>{duration}</span>
          </div>
        </div>

        {/* Player Controls */}
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setSeconds(Math.max(0, seconds - 5))}
            className="w-9 h-9 rounded-full bg-[#f2f3ff] text-[#3d4947] flex items-center justify-center active:scale-95"
            title="رجوع 5 ثوانٍ"
          >
            <span className="material-symbols-outlined text-[18px]">replay_5</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full bg-[#00685f] text-white flex items-center justify-center shadow-md active:scale-95"
            title={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
          >
            <span className="material-symbols-outlined text-[24px]">
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSeconds(Math.min(totalSeconds, seconds + 5))}
            className="w-9 h-9 rounded-full bg-[#f2f3ff] text-[#3d4947] flex items-center justify-center active:scale-95"
            title="تقديم 5 ثوانٍ"
          >
            <span className="material-symbols-outlined text-[18px]">forward_5</span>
          </button>
        </div>
      </div>
    </div>
  );
};
