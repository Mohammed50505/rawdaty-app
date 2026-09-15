import React from 'react';

interface ImageViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
}

export const ImageViewerModal: React.FC<ImageViewerModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  title,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-xs"
      />
      <div className="relative z-10 bg-white rounded-3xl p-4 max-w-md w-full shadow-2xl space-y-3 text-right border border-white/20 animate-fadeIn">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00685f] text-xl">image</span>
            <h3 className="font-bold text-sm text-[#131b2e] truncate">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947]"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#bcc9c6]/30 bg-slate-50">
          <img
            src={imageUrl}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full max-h-[60vh] object-contain rounded-2xl mx-auto"
          />
        </div>

        <div className="flex justify-between items-center text-xs pt-1">
          <span className="text-[#6d7a77]">نشاط الرسم وتلوين الحروف</span>
          <button
            type="button"
            onClick={() => {
              alert('تم بدء تحميل الصورة إلى جهازك!');
            }}
            className="bg-[#00685f] text-white px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>تنزيل الصورة</span>
          </button>
        </div>
      </div>
    </div>
  );
};
