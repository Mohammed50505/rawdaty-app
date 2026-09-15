import React, { useState } from 'react';
import { OCTOBER_DAYS } from '../../data/mockData';
import { AttendanceDay } from '../../types';

interface AttendanceScreenProps {
  onOpenExcuseModal: () => void;
}

export const AttendanceScreen: React.FC<AttendanceScreenProps> = ({
  onOpenExcuseModal,
}) => {
  const [selectedDayNumber, setSelectedDayNumber] = useState(8); // Day 8 with excuse selected by default

  const selectedDayInfo = OCTOBER_DAYS.find((d) => d.dayNumber === selectedDayNumber);

  return (
    <div className="space-y-4 pb-24 pt-1 px-1">
      {/* Title & Month Selector Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-[#131b2e] flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#00685f] text-2xl">
              event_available
            </span>
            سجل الحضور والغياب
          </h1>
          <p className="text-xs text-[#3d4947]">
            متابعة يومية دقيقة لحضور الطفل وسلوكيات الانضباط
          </p>
        </div>

        {/* Month Selector Control */}
        <div className="inline-flex items-center bg-[#f2f3ff] px-2.5 py-1 rounded-full border border-[#bcc9c6]/40 shadow-xs">
          <span className="text-xs font-bold text-[#131b2e] px-1 whitespace-nowrap">
            أكتوبر 2024
          </span>
        </div>
      </div>

      {/* Summary Stats Cards Row (Bento Grid) */}
      <section className="grid grid-cols-3 gap-2">
        {/* Card 1: Days Present */}
        <div className="bg-white border border-[#bcc9c6]/30 rounded-2xl p-2.5 flex flex-col justify-between card-tactile-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 left-0 h-1 bg-[#00685f]" />
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-[#3d4947]">أيام الحضور</span>
            <span className="w-5 h-5 rounded-full bg-[#89f5e7] flex items-center justify-center text-[#00685f]">
              <span className="material-symbols-outlined text-[13px] fill-icon">check</span>
            </span>
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold text-[#00685f]">20</span>
            <span className="text-[10px] text-[#6d7a77]">يوم</span>
          </div>
          <span className="mt-1 inline-flex items-center text-[9px] font-bold text-[#00685f] bg-[#89f5e7]/40 px-1.5 py-0.2 rounded-full self-start">
            منتظم جداً
          </span>
        </div>

        {/* Card 2: Days Absent */}
        <div className="bg-white border border-[#bcc9c6]/30 rounded-2xl p-2.5 flex flex-col justify-between card-tactile-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 left-0 h-1 bg-[#ba1a1a]" />
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-[#3d4947]">أيام الغياب</span>
            <span className="w-5 h-5 rounded-full bg-[#ffdad6] flex items-center justify-center text-[#ba1a1a]">
              <span className="material-symbols-outlined text-[13px] fill-icon">info</span>
            </span>
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold text-[#ba1a1a]">1</span>
            <span className="text-[10px] text-[#6d7a77]">يوم</span>
          </div>
          <span className="mt-1 inline-flex items-center text-[9px] font-bold text-[#ba1a1a] bg-[#ffdad6]/60 px-1.5 py-0.2 rounded-full self-start">
            بعذر طبي
          </span>
        </div>

        {/* Card 3: Attendance Ratio */}
        <div className="bg-white border border-[#bcc9c6]/30 rounded-2xl p-2.5 flex flex-col justify-between card-tactile-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 left-0 h-1 bg-[#fea619]" />
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-[#3d4947]">نسبة الالتزام</span>
            <span className="w-5 h-5 rounded-full bg-[#ffddb8] flex items-center justify-center text-[#855300]">
              <span className="material-symbols-outlined text-[13px] fill-icon">
                award_star
              </span>
            </span>
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-bold text-[#131b2e]">95%</span>
          </div>
          <span className="mt-1 inline-flex items-center text-[9px] font-bold text-[#855300] bg-[#ffddb8]/50 px-1.5 py-0.2 rounded-full self-start">
            ممتاز
          </span>
        </div>
      </section>

      {/* Interactive Monthly Calendar Card */}
      <section className="bg-white border border-[#bcc9c6]/35 rounded-3xl p-3.5 card-tactile-shadow">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#bcc9c6]/20">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00685f] animate-pulse" />
            <span className="text-xs sm:text-sm font-bold text-[#131b2e]">
              تقويم شهر أكتوبر 2024
            </span>
          </div>
          <span className="text-[10px] text-[#00685f] font-bold bg-[#89f5e7]/40 px-2 py-0.5 rounded-full">
            الفصل الدراسي الأول
          </span>
        </div>

        {/* Calendar Days Header */}
        <div className="grid grid-cols-7 gap-1 text-center pt-2.5 pb-1">
          <span className="text-[11px] font-bold text-[#131b2e]">أحد</span>
          <span className="text-[11px] font-bold text-[#131b2e]">إثنين</span>
          <span className="text-[11px] font-bold text-[#131b2e]">ثلاثاء</span>
          <span className="text-[11px] font-bold text-[#131b2e]">أربعاء</span>
          <span className="text-[11px] font-bold text-[#131b2e]">خميس</span>
          <span className="text-[11px] font-bold text-[#6d7a77]">جمعة</span>
          <span className="text-[11px] font-bold text-[#6d7a77]">سبت</span>
        </div>

        {/* Calendar 31-Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center select-none pt-1">
          {/* Empty slot for Sunday & Monday before 1st Oct (Tuesday) */}
          <div className="h-9 rounded-xl flex items-center justify-center text-[#bcc9c6]/30 text-xs">
            -
          </div>
          <div className="h-9 rounded-xl flex items-center justify-center text-[#bcc9c6]/30 text-xs">
            -
          </div>

          {OCTOBER_DAYS.map((day) => {
            const isSelected = selectedDayNumber === day.dayNumber;
            return (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setSelectedDayNumber(day.dayNumber)}
                className={`h-9 rounded-xl flex flex-col items-center justify-center transition-all active:scale-95 relative ${
                  day.status === 'today'
                    ? 'bg-[#89f5e7] text-[#00685f] font-extrabold ring-2 ring-[#00685f] shadow-xs'
                    : day.status === 'absent'
                    ? 'bg-[#ffdad6]/80 text-[#ba1a1a] font-bold ring-1 ring-[#ba1a1a]/40'
                    : day.status === 'late'
                    ? 'bg-[#ffddb8]/60 text-[#855300] font-bold'
                    : day.status === 'weekend'
                    ? 'bg-[#f2f3ff] text-[#6d7a77] opacity-75'
                    : 'bg-[#89f5e7]/25 text-[#131b2e] hover:bg-[#89f5e7]/40'
                } ${isSelected ? 'ring-2 ring-[#00685f] scale-105 z-10' : ''}`}
              >
                <span className="text-xs">{day.dayNumber}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    day.status === 'today'
                      ? 'bg-[#00685f]'
                      : day.status === 'absent'
                      ? 'bg-[#ba1a1a]'
                      : day.status === 'late'
                      ? 'bg-[#fea619]'
                      : day.status === 'weekend'
                      ? 'bg-[#bcc9c6]'
                      : 'bg-[#00685f]'
                  }`}
                />
              </button>
            );
          })}

          {/* Placeholders for end of grid */}
          <div className="h-9 rounded-xl flex items-center justify-center text-[#bcc9c6]/30 text-xs">
            -
          </div>
          <div className="h-9 rounded-xl flex items-center justify-center text-[#bcc9c6]/30 text-xs">
            -
          </div>
        </div>

        {/* Selected Day Highlight Detail Strip */}
        <div className="mt-3 p-2.5 rounded-2xl bg-[#ffdad6]/30 border border-[#ffdad6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ba1a1a] text-lg">
              {selectedDayInfo?.status === 'absent'
                ? 'event_busy'
                : selectedDayInfo?.status === 'late'
                ? 'schedule'
                : selectedDayInfo?.status === 'today'
                ? 'today'
                : 'event_available'}
            </span>
            <div className="text-right">
              <span className="text-xs font-bold text-[#131b2e] block">
                يوم {selectedDayNumber} أكتوبر 2024
              </span>
              <span className="text-[11px] text-[#ba1a1a]">
                {selectedDayInfo?.note ||
                  (selectedDayInfo?.status === 'present'
                    ? 'حاضر في الموعد المحدد (08:15 ص)'
                    : selectedDayInfo?.status === 'today'
                    ? 'اليوم الحالي - متواجد بالفصل'
                    : 'عطلة أسبوعية')}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenExcuseModal}
            className="text-[#00685f] text-xs font-bold flex items-center gap-0.5 hover:underline"
          >
            <span>التفاصيل</span>
            <span className="material-symbols-outlined text-sm">arrow_back</span>
          </button>
        </div>
      </section>

      {/* Color Legend Box */}
      <section className="bg-white border border-[#bcc9c6]/30 rounded-3xl p-3.5 card-tactile-shadow">
        <h3 className="text-xs font-bold text-[#131b2e] mb-2.5 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[#6d7a77] text-base">
            palette
          </span>
          دليل الرموز والألوان (Color Legend)
        </h3>
        <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#00685f] ring-2 ring-[#89f5e7] shrink-0" />
            <span className="text-[#131b2e]">حاضر (Present)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#ba1a1a] ring-2 ring-[#ffdad6] shrink-0" />
            <span className="text-[#131b2e]">غائب (Absent)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#fea619] ring-2 ring-[#ffddb8] shrink-0" />
            <span className="text-[#131b2e]">تأخير صباحي (Late)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#bcc9c6] ring-2 ring-[#eaedff] shrink-0" />
            <span className="text-[#6d7a77]">عطلة رسمية (Holiday)</span>
          </div>
        </div>
      </section>

      {/* Quick Action CTA Button: Submit Excuse / Leave Request */}
      <section className="pt-0.5">
        <button
          type="button"
          onClick={onOpenExcuseModal}
          className="w-full py-3.5 px-4 bg-[#fea619] hover:bg-[#ffb95f] text-[#2a1700] rounded-full font-bold shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
        >
          <span className="material-symbols-outlined text-lg">assignment_add</span>
          <span>تقديم طلب إذن غياب / عذر طبي</span>
        </button>
      </section>
    </div>
  );
};
