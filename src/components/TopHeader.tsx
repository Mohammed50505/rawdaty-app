import React from 'react';
import { ChildProfile, ScreenType, UserRole } from '../types';

interface TopHeaderProps {
  currentScreen: ScreenType;
  selectedChild: ChildProfile;
  userRole: UserRole;
  unreadNotifications: number;
  onOpenSiblingSwitcher: () => void;
  onOpenNotifications: () => void;
  onToggleRole: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  currentScreen,
  selectedChild,
  userRole,
  unreadNotifications,
  onOpenSiblingSwitcher,
  onOpenNotifications,
  onToggleRole,
}) => {
  return (
    <header className="bg-white/95 backdrop-blur-md shadow-xs border-b border-[#bcc9c6]/20 px-4 py-2.5 sticky top-0 z-30 flex items-center justify-between">
      {/* Left (or Right in RTL): Child avatar & Sibling dropdown */}
      {userRole === 'parent' ? (
        <button
          onClick={onOpenSiblingSwitcher}
          className="flex items-center gap-2.5 text-right p-1 -m-1 rounded-2xl hover:bg-[#f2f3ff] transition-all active:scale-98 group"
          title="انقر لتبديل الطفل"
        >
          <div className="relative w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-[#00685f] to-[#89f5e7] shrink-0 shadow-xs">
            <img
              src={selectedChild.avatarUrl}
              alt={selectedChild.name}
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
            <span
              className={`absolute bottom-0 left-0 w-3 h-3 rounded-full border-2 border-white ${
                selectedChild.isPresent ? 'bg-[#10b981]' : 'bg-[#ba1a1a]'
              }`}
              title={selectedChild.isPresent ? 'متواجد بالروضة' : 'غائب'}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-bold text-[#00685f] text-sm md:text-base leading-tight">
                روضتي | Rawdaty
              </span>
            </div>
            <span className="text-xs text-[#3d4947] flex items-center gap-0.5 font-medium group-hover:text-[#00685f] transition-colors">
              {selectedChild.name} ({selectedChild.classroom})
              <span className="material-symbols-outlined text-[15px] text-[#00685f]">
                expand_more
              </span>
            </span>
          </div>
        </button>
      ) : (
        /* Teacher Mode Top Bar Header */
        <div className="flex items-center gap-2.5 text-right">
          <div className="relative w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-[#00685f] to-[#89f5e7] shrink-0 shadow-xs">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDofb-5MgsF3ajxQrZpVJ5cOVYMm2saZGGBjb0pij-A9pyx022Jy3k7azrrezKsH6rbp5De1iFnGKNBU_zUGekuGNvt55faSQn5Hh3pKAUHSiq9Zqbfu7W1vfcP9ELjo9n5Lkudt5I1Kq___LIrTOcyRXc72IYe47s0KybXFzd6Fim7z8Su4IGiDXrUusdXUGiwCy1uf5-sa2padQ6akOfAxWHfqUpBcIoWmPuULZ8MeU8kYd22b9B"
              alt="أ. سارة"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-0 left-0 w-3 h-3 bg-[#00685f] rounded-full border-2 border-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#131b2e] text-sm">أ. سارة المنصور</span>
              <span className="bg-[#00685f]/10 text-[#00685f] text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                كادر تعليمي
              </span>
            </div>
            <span className="text-xs text-[#00685f] font-semibold">فصل الفراشات - KG2</span>
          </div>
        </div>
      )}

      {/* Right controls: Role switcher toggle & Notifications */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onToggleRole}
          className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all border flex items-center gap-1 ${
            userRole === 'teacher'
              ? 'bg-[#00685f] text-white border-[#00685f] shadow-xs'
              : 'bg-[#f2f3ff] text-[#00685f] border-[#bcc9c6]/40 hover:bg-[#e2e7ff]'
          }`}
          title="تبديل العرض بين وضع ولي الأمر والمعلمة"
        >
          <span className="material-symbols-outlined text-[16px]">
            {userRole === 'teacher' ? 'school' : 'family_restroom'}
          </span>
          <span className="hidden sm:inline">
            {userRole === 'teacher' ? 'لوحة المعلمة' : 'وضع ولي الأمر'}
          </span>
        </button>

        <button
          onClick={onOpenNotifications}
          aria-label="الإشعارات والتنبيهات"
          className="relative w-9 h-9 rounded-full bg-[#f2f3ff] hover:bg-[#e2e7ff] text-[#3d4947] flex items-center justify-center transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-[20px] text-[#00685f]">
            notifications
          </span>
          {unreadNotifications > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#fea619] text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              {unreadNotifications}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
