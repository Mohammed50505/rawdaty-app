import React from 'react';
import { CHILDREN_PROFILES } from '../../data/mockData';
import { ChildProfile } from '../../types';

interface SiblingSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedChildId: string;
  onSelectChild: (child: ChildProfile) => void;
}

export const SiblingSwitcherModal: React.FC<SiblingSwitcherModalProps> = ({
  isOpen,
  onClose,
  selectedChildId,
  onSelectChild,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131b2e]/55 backdrop-blur-xs"
      />
      <div className="relative z-10 bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-3.5 text-right border border-[#bcc9c6]/30 animate-fadeIn">
        <div className="flex items-center justify-between border-b border-[#f2f3ff] pb-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00685f] text-xl">
              family_restroom
            </span>
            <h3 className="text-sm font-bold text-[#131b2e]">تبديل ملف الطفل</h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947]"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>

        <p className="text-xs text-[#3d4947]">
          اختر الطفل لمتابعة الحضور، الواجبات، التسميع، والتقييم الشهري الخاص به:
        </p>

        <div className="space-y-2">
          {CHILDREN_PROFILES.map((child) => {
            const isSelected = child.id === selectedChildId;
            return (
              <div
                key={child.id}
                onClick={() => {
                  onSelectChild(child);
                  onClose();
                }}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between active:scale-98 ${
                  isSelected
                    ? 'border-2 border-[#00685f] bg-[#89f5e7]/15 ring-1 ring-[#00685f]/30'
                    : 'border-[#bcc9c6]/30 hover:border-[#00685f]/50 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full p-0.5 bg-[#89f5e7] shrink-0">
                    <img
                      src={child.avatarUrl}
                      alt={child.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full rounded-full object-cover"
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        child.isPresent ? 'bg-emerald-500' : 'bg-red-500'
                      }`}
                    />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#131b2e]">
                      {child.name}
                    </h4>
                    <span className="text-[10px] text-[#3d4947]">
                      {child.classroom} • {child.isPresent ? 'حاضر اليوم' : 'غائب'}
                    </span>
                  </div>
                </div>

                {isSelected ? (
                  <span className="w-6 h-6 rounded-full bg-[#00685f] text-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px]">check</span>
                  </span>
                ) : (
                  <span className="text-xs text-[#00685f] font-bold">اختيار</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
