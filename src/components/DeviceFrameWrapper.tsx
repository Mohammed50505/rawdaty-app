import React, { useState } from 'react';
import { ScreenType, UserRole } from '../types';

interface DeviceFrameWrapperProps {
  currentScreen: ScreenType;
  onSelectScreen: (screen: ScreenType) => void;
  userRole: UserRole;
  onToggleRole: () => void;
  lang: 'ar' | 'en';
  onToggleLang: () => void;
  children: React.ReactNode;
}

export const DeviceFrameWrapper: React.FC<DeviceFrameWrapperProps> = ({
  currentScreen,
  onSelectScreen,
  userRole,
  onToggleRole,
  lang,
  onToggleLang,
  children,
}) => {
  const [viewMode, setViewMode] = useState<'mobile' | 'responsive'>('mobile');

  const screenOptions: { id: ScreenType; label: string; icon: string }[] = [
    { id: 'login', label: 'تسجيل الدخول', icon: 'login' },
    { id: 'home', label: 'الرئيسية', icon: 'home' },
    { id: 'homework', label: 'الواجبات', icon: 'menu_book' },
    { id: 'memorization', label: 'التسميع', icon: 'bookmark' },
    { id: 'evaluations', label: 'التقييمات', icon: 'hotel_class' },
    { id: 'attendance', label: 'الحضور', icon: 'event_available' },
    { id: 'teacher', label: 'لوحة المعلمة', icon: 'school' },
  ];

  return (
    <div className="min-h-screen bg-[#faf8ff] flex flex-col items-center justify-start text-[#131b2e] selection:bg-[#89f5e7] selection:text-[#00201d]">
      {/* Top Universal Control Strip for Applet Previewers */}
      <nav
        aria-label="شريط التحكم في الشاشات والتوافق"
        className="w-full bg-white/90 backdrop-blur-md border-b border-[#bcc9c6]/30 px-3 py-2 z-40 sticky top-0 shadow-xs"
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Brand & Mode Title */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#00685f] to-[#89f5e7] flex items-center justify-center text-white shadow-xs">
              <span className="material-symbols-outlined text-[16px] fill-icon">
                child_care
              </span>
            </div>
            <span className="font-bold text-[#00685f] text-sm hidden sm:inline">
              روضتي | Rawdaty
            </span>
            <span className="text-[10px] text-[#6d7a77] bg-[#f2f3ff] px-2 py-0.5 rounded-full font-medium">
              متوافق مع كل الشاشات
            </span>
          </div>

          {/* Screen Quick Jumper Pills */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
            {screenOptions.map((s) => (
              <button
                key={s.id}
                onClick={() => onSelectScreen(s.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all shrink-0 flex items-center gap-1 active:scale-95 ${
                  currentScreen === s.id
                    ? 'bg-[#00685f] text-white shadow-xs'
                    : 'bg-[#f2f3ff] text-[#3d4947] hover:bg-[#e2e7ff] hover:text-[#00685f]'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">{s.icon}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </div>

          {/* Viewport Frame Mode Toggle & User Role Switcher */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Toggle mobile phone mockup vs full fluid layout */}
            <div className="hidden md:flex items-center bg-[#f2f3ff] p-0.5 rounded-full border border-[#bcc9c6]/30">
              <button
                type="button"
                onClick={() => setViewMode('mobile')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all flex items-center gap-1 ${
                  viewMode === 'mobile'
                    ? 'bg-white text-[#00685f] shadow-xs'
                    : 'text-[#6d7a77] hover:text-[#131b2e]'
                }`}
                title="عرض في إطار الهاتف 375x812 كما في الصور الأصلية"
              >
                <span className="material-symbols-outlined text-[14px]">smartphone</span>
                <span>إطار الهاتف</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('responsive')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all flex items-center gap-1 ${
                  viewMode === 'responsive'
                    ? 'bg-white text-[#00685f] shadow-xs'
                    : 'text-[#6d7a77] hover:text-[#131b2e]'
                }`}
                title="عرض الشاشة الكاملة المتجاوبة للأجهزة اللوحية والمكتبية"
              >
                <span className="material-symbols-outlined text-[14px]">devices</span>
                <span>متجاوب كامل</span>
              </button>
            </div>

            {/* Quick Role Switcher */}
            <button
              type="button"
              onClick={onToggleRole}
              className="px-2.5 py-1 rounded-full bg-[#ffddb8]/70 hover:bg-[#ffddb8] text-[#855300] font-bold text-[11px] flex items-center gap-1 border border-[#fea619]/40 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[14px]">
                {userRole === 'teacher' ? 'school' : 'family_restroom'}
              </span>
              <span>{userRole === 'teacher' ? 'معلمة' : 'ولي أمر'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Canvas Area */}
      <main className="flex-1 w-full flex justify-center items-start p-0 sm:p-4 md:p-6">
        {viewMode === 'mobile' ? (
          /* Mobile Frame Simulation (375x812 target ratio, responsive min-h-[812px]) */
          <div className="w-full max-w-[390px] min-h-[812px] bg-white relative flex flex-col justify-between overflow-hidden shadow-2xl border border-[#bcc9c6]/30 sm:rounded-[44px] transition-all duration-300">
            {/* Phone Status Bar (Mocked Notch / Speaker Area) */}
            <div className="w-full bg-white/95 px-6 pt-3 pb-1 flex justify-between items-center text-xs font-bold text-[#131b2e] select-none z-40 border-b border-[#bcc9c6]/10">
              <span className="text-[11px]">09:41</span>
              {/* Camera cutout / Dynamic Island pill */}
              <div className="w-20 h-4 bg-black/90 rounded-full flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#131b2e]/60 mr-4" />
              </div>
              <div className="flex items-center gap-1 text-[13px]">
                <span className="material-symbols-outlined text-[14px]">
                  signal_cellular_4_bar
                </span>
                <span className="material-symbols-outlined text-[14px]">wifi</span>
                <span className="material-symbols-outlined text-[16px]">battery_full</span>
              </div>
            </div>

            {/* Screen View Content Canvas */}
            <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
              {children}
            </div>

            {/* Safe Area Home Bar */}
            <div className="w-full bg-white py-1 flex justify-center items-center pointer-events-none z-50">
              <div className="w-32 h-1 bg-[#131b2e]/20 rounded-full" />
            </div>
          </div>
        ) : (
          /* Full Responsive Mode for Tablet & Desktop */
          <div className="w-full max-w-4xl bg-white min-h-[85vh] rounded-3xl shadow-xl border border-[#bcc9c6]/30 overflow-hidden flex flex-col p-4 sm:p-6 transition-all duration-300">
            <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col">
              {children}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
