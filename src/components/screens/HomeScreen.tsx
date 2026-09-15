import React from 'react';
import { ChildProfile, ScreenType } from '../../types';
import { RECENT_UPDATES } from '../../data/mockData';

interface HomeScreenProps {
  child: ChildProfile;
  onNavigate: (screen: ScreenType) => void;
  onOpenSiblingSwitcher: () => void;
  onOpenImageViewer: (imageUrl: string, title: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  child,
  onNavigate,
  onOpenSiblingSwitcher,
  onOpenImageViewer,
}) => {
  return (
    <div className="space-y-4 pb-20 pt-1 px-1">
      {/* Child Profile Header Card with Sibling Switcher */}
      <section className="bg-gradient-to-l from-[#89f5e7]/40 via-white to-[#f2f3ff] rounded-3xl p-4 border border-[#bcc9c6]/40 card-tactile-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar with soft teal indicator ring */}
            <div className="relative">
              <img
                src={child.avatarUrl}
                alt={child.name}
                referrerPolicy="no-referrer"
                className="w-13 h-13 rounded-full object-cover ring-3 ring-[#6bd8cb] ring-offset-2 ring-offset-white"
              />
              <span
                className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white"
                title="متواجد بالروضة"
              />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <h1 className="text-base sm:text-lg font-bold text-[#131b2e] leading-tight">
                  {child.name}
                </h1>
                <span className="text-xs text-[#3d4947] font-normal">
                  ({child.nameEn})
                </span>
              </div>
              <div className="flex items-center">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#00685f]/10 text-[#00685f]">
                  {child.classroom}
                </span>
              </div>
            </div>
          </div>

          {/* Sibling Switcher Button */}
          <button
            onClick={onOpenSiblingSwitcher}
            className="p-2 rounded-2xl bg-white hover:bg-[#f2f3ff] border border-[#bcc9c6]/30 text-[#3d4947] hover:text-[#00685f] flex items-center justify-center shadow-xs active:scale-95 transition-all"
            title="تبديل الابن / الابنة"
          >
            <span className="material-symbols-outlined text-[20px]">swap_horiz</span>
          </button>
        </div>
      </section>

      {/* Quick Summary Cards: 3 Horizontal Cards */}
      <section className="grid grid-cols-3 gap-2">
        {/* 1. الواجب اليومي */}
        <button
          onClick={() => onNavigate('homework')}
          className="bg-white rounded-2xl p-2.5 sm:p-3 border border-[#bcc9c6]/30 card-tactile-shadow flex flex-col justify-between hover:border-[#6bd8cb] transition-all text-right active:scale-98 group"
        >
          <div className="flex items-center justify-between mb-1.5 w-full">
            <span className="w-7 h-7 rounded-full bg-[#89f5e7]/40 flex items-center justify-center text-[#00685f]">
              <span className="material-symbols-outlined text-[16px]">menu_book</span>
            </span>
            <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700">
              مكتمل ✅
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#131b2e] group-hover:text-[#00685f] transition-colors">
              واجب اليوم
            </div>
            <div className="text-[10px] text-[#3d4947] line-clamp-2 leading-tight mt-0.5">
              {child.todayHomeworkSummary}
            </div>
          </div>
        </button>

        {/* 2. الحضور */}
        <button
          onClick={() => onNavigate('attendance')}
          className="bg-white rounded-2xl p-2.5 sm:p-3 border border-[#bcc9c6]/30 card-tactile-shadow flex flex-col justify-between hover:border-[#6bd8cb] transition-all text-right active:scale-98 group"
        >
          <div className="flex items-center justify-between mb-1.5 w-full">
            <span className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
              <span className="material-symbols-outlined text-[16px] fill-icon">
                check_circle
              </span>
            </span>
            <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100/80 text-emerald-800">
              حاضر 🟢
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#131b2e] group-hover:text-[#00685f] transition-colors">
              الحضور
            </div>
            <div className="text-xs font-bold text-[#00685f] mt-0.5">
              {child.attendanceTime}
            </div>
          </div>
        </button>

        {/* 3. آخر تقييم */}
        <button
          onClick={() => onNavigate('evaluations')}
          className="bg-white rounded-2xl p-2.5 sm:p-3 border border-[#bcc9c6]/30 card-tactile-shadow flex flex-col justify-between hover:border-[#fea619] transition-all text-right active:scale-98 group"
        >
          <div className="flex items-center justify-between mb-1.5 w-full">
            <span className="w-7 h-7 rounded-full bg-[#ffddb8]/50 flex items-center justify-center text-[#855300]">
              <span className="material-symbols-outlined text-[16px] fill-icon">
                hotel_class
              </span>
            </span>
            <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-amber-100 text-amber-900">
              {child.latestRatingStars}/5 ⭐
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#131b2e] group-hover:text-[#855300] transition-colors truncate">
              آخر تقييم
            </div>
            <div className="text-[10px] text-[#3d4947] truncate mt-0.5">
              {child.latestRatingSummary}
            </div>
          </div>
        </button>
      </section>

      {/* Daily Mood & Well-being Widget */}
      <section className="bg-white rounded-3xl p-3.5 sm:p-4 border border-[#bcc9c6]/30 card-tactile-shadow space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-[#ffddb8] flex items-center justify-center text-base">
              {child.mood}
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-[#131b2e]">
                كيف كان يوم {child.name.split(' ')[0]} اليوم؟
              </h2>
              <p className="text-[11px] text-[#3d4947] font-normal">
                {child.moodText}
              </p>
            </div>
          </div>
          <span className="text-[11px] font-bold text-[#00685f] px-2 py-0.5 bg-[#89f5e7]/40 rounded-full">
            سعيد جداً
          </span>
        </div>

        {/* Vitals & Care Stats */}
        <div className="grid grid-cols-2 gap-2.5 pt-0.5">
          {/* Meal Progress */}
          <div className="bg-[#f2f3ff] rounded-2xl p-2.5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#ffddb8]/60 text-[#855300] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">restaurant</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-[#131b2e] font-bold">وجبة الغداء</span>
                <span className="text-[#855300] font-bold">{child.lunchPercent}%</span>
              </div>
              <div className="w-full bg-[#dae2fd] rounded-full h-1.5 mt-1 overflow-hidden">
                <div
                  className="bg-[#fea619] h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${child.lunchPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Nap Time */}
          <div className="bg-[#f2f3ff] rounded-2xl p-2.5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#89f5e7] text-[#00685f] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">bedtime</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-[#131b2e] font-bold">وقت القيلولة</span>
                <span className="text-[#00685f] font-bold">{child.napMinutes} دقيقة</span>
              </div>
              <div className="w-full bg-[#dae2fd] rounded-full h-1.5 mt-1 overflow-hidden">
                <div
                  className="bg-[#00685f] h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${(child.napMinutes / 60) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Updates & Teacher Notes Section */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#00685f] text-[20px]">
              campaign
            </span>
            <h2 className="text-xs sm:text-sm font-bold text-[#131b2e]">
              التحديثات الأخيرة والتنبيهات
            </h2>
          </div>
          <span className="text-[11px] font-bold text-[#00685f]">
            محدث اليوم
          </span>
        </div>

        {/* Card 1: Teacher Note with Attachment */}
        <article className="bg-white rounded-3xl p-3.5 border border-[#bcc9c6]/30 card-tactile-shadow space-y-2.5 hover:border-[#6bd8cb] transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={RECENT_UPDATES[0].authorAvatar}
                alt={RECENT_UPDATES[0].author}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-[#89f5e7]"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#131b2e]">
                    {RECENT_UPDATES[0].author}
                  </span>
                  <span className="text-[10px] bg-[#00685f]/10 text-[#00685f] px-1.5 py-0.2 rounded-full font-semibold">
                    {RECENT_UPDATES[0].tag}
                  </span>
                </div>
                <span className="text-[10px] text-[#6d7a77]">
                  {RECENT_UPDATES[0].timeAgo}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-[#6d7a77]">
              more_vert
            </span>
          </div>

          <p className="text-xs text-[#3d4947] leading-relaxed">
            {RECENT_UPDATES[0].content}
          </p>

          {/* Attachment thumbnail */}
          {RECENT_UPDATES[0].hasAttachment && (
            <div className="flex items-center justify-between bg-[#f2f3ff]/70 rounded-2xl p-2 border border-[#bcc9c6]/20">
              <div
                onClick={() =>
                  onOpenImageViewer(
                    RECENT_UPDATES[0].attachmentThumb!,
                    RECENT_UPDATES[0].attachmentTitle!
                  )
                }
                className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0"
              >
                <div
                  className="w-12 h-12 rounded-xl bg-cover bg-center shrink-0 border border-white shadow-xs"
                  style={{
                    backgroundImage: `url('${RECENT_UPDATES[0].attachmentThumb}')`,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold text-[#131b2e] block truncate hover:text-[#00685f]">
                    {RECENT_UPDATES[0].attachmentTitle}
                  </span>
                  <span className="text-[10px] text-[#3d4947] block">
                    {RECENT_UPDATES[0].attachmentSize}
                  </span>
                </div>
              </div>
              <button
                onClick={() =>
                  onOpenImageViewer(
                    RECENT_UPDATES[0].attachmentThumb!,
                    RECENT_UPDATES[0].attachmentTitle!
                  )
                }
                className="p-1.5 rounded-full bg-white text-[#00685f] border border-[#bcc9c6]/30 active:scale-95 shadow-xs hover:bg-[#89f5e7]/20"
                title="عرض وتنزيل الصورة"
              >
                <span className="material-symbols-outlined text-[16px]">visibility</span>
              </button>
            </div>
          )}
        </article>

        {/* Card 2: New Homework Alert */}
        <article
          onClick={() => onNavigate('homework')}
          className="bg-white rounded-3xl p-3.5 border border-[#bcc9c6]/30 card-tactile-shadow flex items-start gap-3 hover:border-[#fea619] transition-all cursor-pointer active:scale-98"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#ffddb8]/60 shrink-0 flex items-center justify-center text-[#855300] relative">
            <span className="material-symbols-outlined text-[20px]">edit_note</span>
            <span className="absolute top-1 left-1 w-2.5 h-2.5 bg-[#fea619] rounded-full ring-2 ring-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#855300]">
                {RECENT_UPDATES[1].author}
              </span>
              <span className="text-[10px] text-[#6d7a77]">
                {RECENT_UPDATES[1].timeAgo}
              </span>
            </div>
            <p className="text-xs text-[#131b2e] font-semibold mt-0.5">
              تمت إضافة واجب الرياضيات للأسبوع القادم
            </p>
            <p className="text-[11px] text-[#3d4947] mt-0.5">
              {RECENT_UPDATES[1].content}
            </p>
          </div>
        </article>

        {/* Card 3: Nursery Announcement */}
        <article className="bg-white rounded-3xl p-3.5 border border-[#bcc9c6]/30 card-tactile-shadow flex items-center gap-3 hover:border-[#6063ee] transition-colors">
          <div className="w-10 h-10 rounded-2xl bg-[#e1e0ff]/60 shrink-0 flex items-center justify-center text-[#4648d4]">
            <span className="material-symbols-outlined text-[20px]">tour</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#4648d4]">
                {RECENT_UPDATES[2].author}
              </span>
              <span className="text-[10px] text-[#6d7a77]">
                {RECENT_UPDATES[2].timeAgo}
              </span>
            </div>
            <p className="text-xs text-[#131b2e] font-semibold mt-0.5 truncate">
              {RECENT_UPDATES[2].content}
            </p>
            <p className="text-[10px] text-[#3d4947]">
              يرجى توقيع استمارة الموافقة من إدارة الروضة.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
};
