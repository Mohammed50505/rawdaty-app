import React from 'react';
import { ScreenType } from '../types';

interface BottomNavBarProps {
  currentScreen: ScreenType;
  onSelectScreen: (screen: ScreenType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentScreen,
  onSelectScreen,
}) => {
  const navItems = [
    {
      id: 'home' as ScreenType,
      label: 'الرئيسية',
      icon: 'home',
    },
    {
      id: 'homework' as ScreenType,
      label: 'الواجبات',
      icon: 'menu_book',
    },
    {
      id: 'memorization' as ScreenType,
      label: 'التسميع',
      icon: 'bookmark',
    },
    {
      id: 'evaluations' as ScreenType,
      label: 'التقييمات',
      icon: 'hotel_class',
    },
    {
      id: 'attendance' as ScreenType,
      label: 'الحضور',
      icon: 'event_available',
    },
  ];

  return (
    <nav
      aria-label="شريط التنقل الرئيسي"
      className="bg-white/95 backdrop-blur-md border-t border-[#bcc9c6]/30 shadow-lg fixed bottom-0 left-0 right-0 z-40 flex justify-around items-center px-2 py-1.5 max-w-[480px] mx-auto sm:rounded-t-2xl"
    >
      {navItems.map((item) => {
        const isActive = currentScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectScreen(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-95 ${
              isActive
                ? 'bg-[#89f5e7] text-[#00685f] rounded-full px-3.5 py-1 font-bold shadow-xs'
                : 'text-[#3d4947] hover:text-[#00685f] px-2 py-1'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                isActive ? 'fill-icon text-[#00685f]' : ''
              }`}
            >
              {item.icon}
            </span>
            <span
              className={`text-[11px] font-medium mt-0.5 whitespace-nowrap ${
                isActive ? 'font-bold text-[#00685f]' : ''
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
