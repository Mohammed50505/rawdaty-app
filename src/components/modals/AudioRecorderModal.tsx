import React, { useState, useEffect } from 'react';

interface AudioRecorderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRecordingSaved?: (duration: string) => void;
}

export const AudioRecorderModal: React.FC<AudioRecorderModalProps> = ({
  isOpen,
  onClose,
  onRecordingSaved,
}) => {
  if (!isOpen) return null;

  const [isRecording, setIsRecording] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && !isDone) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isDone]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleStop = () => {
    setIsRecording(false);
    setIsDone(true);
  };

  const handleSaveAndSend = () => {
    if (onRecordingSaved) {
      onRecordingSaved(formatTime(seconds));
    }
    alert('تم حفظ التسجيل الصوتي وإرساله للمعلمة بنجاح! 🎙️');
    onClose();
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
            <div className="w-8 h-8 rounded-full bg-[#ffdad6] text-[#ba1a1a] flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">mic</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#131b2e]">تسجيل تلاوة الطفل</h3>
              <p className="text-[10px] text-[#6d7a77]">مراجعة الآيات وإرسالها للمعلمة</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947]"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>

        {/* Animated Recording Orb & Pulse */}
        <div className="py-3 flex flex-col items-center justify-center">
          <div className="relative">
            {isRecording && (
              <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-35" />
            )}
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
                isRecording
                  ? 'bg-gradient-to-tr from-red-600 to-rose-400'
                  : 'bg-emerald-600'
              }`}
            >
              <span className="material-symbols-outlined text-4xl">
                {isRecording ? 'mic' : 'check'}
              </span>
            </div>
          </div>

          <span className="text-xl font-bold text-[#131b2e] mt-3 tracking-wider">
            {formatTime(seconds)}
          </span>
          <span className="text-[11px] text-[#6d7a77] mt-0.5">
            {isRecording ? 'جاري التسجيل الآن...' : 'تم إنهاء التسجيل بنجاح'}
          </span>
        </div>

        {/* Recording Controls */}
        <div className="space-y-2 pt-1">
          {isRecording ? (
            <button
              type="button"
              onClick={handleStop}
              className="w-full bg-[#ba1a1a] hover:bg-red-700 text-white py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">stop</span>
              <span>إيقاف التسجيل</span>
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSaveAndSend}
                className="flex-1 bg-[#00685f] hover:bg-[#008378] text-white py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-1 shadow-md active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">send</span>
                <span>إرسال التسجيل</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSeconds(0);
                  setIsRecording(true);
                  setIsDone(false);
                }}
                className="px-3 py-2.5 bg-[#f2f3ff] text-[#3d4947] rounded-2xl font-bold text-xs hover:bg-[#eaedff]"
              >
                إعادة
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
