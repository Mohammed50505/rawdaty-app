import React from 'react';
import { ChildProfile } from '../../types';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  child: ChildProfile;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  child,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131b2e]/55 backdrop-blur-xs"
      />
      <div className="relative z-10 bg-white rounded-3xl p-4 sm:p-6 max-w-md w-full shadow-2xl space-y-4 text-right border border-[#bcc9c6]/40 max-h-[90vh] overflow-y-auto no-scrollbar animate-fadeIn">
        <div className="flex items-center justify-between border-b border-[#eaedff] pb-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#fea619] text-2xl fill-icon">
              workspace_premium
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#131b2e]">
                شهادة التقدير والتقييم الشهري
              </h3>
              <p className="text-[10px] text-[#6d7a77]">شهر أكتوبر 2024</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947]"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Certificate Card Preview */}
        <div className="relative p-5 sm:p-6 rounded-2xl border-4 border-double border-[#00685f]/40 bg-gradient-to-b from-[#faf8ff] via-white to-[#f0fdfa] text-center space-y-3 shadow-inner">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#89f5e7]/50 flex items-center justify-center text-[#00685f]">
            <span className="material-symbols-outlined text-3xl fill-icon">stars</span>
          </div>

          <div>
            <span className="text-[11px] font-bold text-[#00685f] tracking-wider uppercase block">
              روضتي التعليمية • Rawdaty Academy
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#131b2e] mt-0.5">
              شهادة شكر وتفوق
            </h2>
            <p className="text-[11px] text-[#3d4947] mt-1">
              تمنح إدارة الروضة هذه الشهادة تقديراً لتميز الطفل المبدع:
            </p>
          </div>

          <div className="py-1">
            <span className="text-xl sm:text-2xl font-black text-[#00685f] border-b-2 border-[#fea619] px-4 pb-0.5 inline-block">
              {child.name}
            </span>
            <span className="text-xs text-[#6d7a77] block mt-1">
              {child.classroom}
            </span>
          </div>

          <p className="text-xs text-[#131b2e] leading-relaxed max-w-xs mx-auto">
            لتحقيقه معدل إنجاز استثنائي بنسبة <strong className="text-[#00685f]">94% (ممتاز)</strong> في
            تلاوة القرآن الكريم وحفظ الحروف والتفاعل الإيجابي خلال شهر أكتوبر 2024.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#bcc9c6]/30 text-center text-xs">
            <div>
              <span className="text-[10px] text-[#6d7a77] block">معلمة الفصل</span>
              <span className="font-bold text-[#131b2e]">أ. سارة المنصور</span>
            </div>
            <div>
              <span className="text-[10px] text-[#6d7a77] block">الختم والاعتماد</span>
              <span className="font-bold text-[#00685f] flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-[14px]">verified</span>
                إدارة روضتي
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 bg-[#00685f] hover:bg-[#008378] text-white py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>طباعة الشهادة</span>
          </button>
          <button
            type="button"
            onClick={() => {
              alert('تم تنزيل ملف شهادة التقييم PDF بنجاح على جهازك!');
            }}
            className="flex-1 bg-[#fea619] hover:bg-[#ffb95f] text-[#2a1700] py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>تحميل PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
