import React, { useState } from 'react';
import { SURAHS_DATA } from '../../data/mockData';
import { SurahItem } from '../../types';

interface MemorizationScreenProps {
  onOpenAudioPlayer: (title: string, duration: string) => void;
  onOpenAudioRecorder: () => void;
}

export const MemorizationScreen: React.FC<MemorizationScreenProps> = ({
  onOpenAudioPlayer,
  onOpenAudioRecorder,
}) => {
  const [activeTab, setActiveTab] = useState<'quran' | 'letters' | 'numbers'>('quran');
  const [expandedSurahId, setExpandedSurahId] = useState<number | null>(3); // Surah Al-Falaq open by default

  const lettersData = [
    { char: 'أ', word: 'أرنب', status: 'mastered', date: '٥ أكتوبر' },
    { char: 'ب', word: 'بطة', status: 'mastered', date: '٨ أكتوبر' },
    { char: 'ت', word: 'تفاحة', status: 'in_progress', date: 'اليوم' },
    { char: 'ث', word: 'ثعلب', status: 'upcoming', date: 'الأسبوع القادم' },
  ];

  const numbersData = [
    { num: '١', name: 'واحد', count: 1, status: 'mastered' },
    { num: '٢', name: 'اثنان', count: 2, status: 'mastered' },
    { num: '٣', name: 'ثلاثة', count: 3, status: 'mastered' },
    { num: '٤', name: 'أربعة', count: 4, status: 'in_progress' },
    { num: '٥', name: 'خمسة', count: 5, status: 'upcoming' },
  ];

  return (
    <div className="space-y-4 pb-28 pt-1 px-1">
      {/* Screen Title & Progress Badge Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#131b2e] tracking-tight flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#00685f] text-2xl">
              menu_book
            </span>
            الحفظ والمراجعة
          </h1>
          <p className="text-xs text-[#3d4947]">
            متابعة تلاوة القرآن وحفظ الحروف والأرقام
          </p>
        </div>
        <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-[#bcc9c6]/40 shadow-xs">
          <span className="material-symbols-outlined text-[#00685f] text-[18px] fill-icon">
            stars
          </span>
          <span className="text-xs text-[#00685f] font-bold">الفصل الثاني</span>
        </div>
      </div>

      {/* Islamic Motif & Soft Teal Overall Progress Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-bl from-[#ccfbf1] via-white to-[#e0f2fe] p-4 sm:p-5 border border-[#bcc9c6]/30 card-tactile-shadow">
        {/* Subtle Decorative Star Icon */}
        <div className="absolute -left-6 -top-6 w-24 h-24 opacity-15 pointer-events-none text-[#00685f]">
          <span className="material-symbols-outlined text-[100px] fill-icon">
            auto_awesome
          </span>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex-1">
            <span className="inline-flex items-center gap-1 text-[#00685f] text-[11px] font-bold bg-[#89f5e7]/50 px-2.5 py-0.5 rounded-full mb-1">
              <span className="material-symbols-outlined text-[14px]">verified</span>
              مستوى ممتاز
            </span>
            <h2 className="text-base sm:text-lg font-bold text-[#131b2e] leading-snug">
              78% إجمالي الإنجاز
            </h2>
            <p className="text-xs text-[#3d4947] mt-0.5">
              تقدم رائع في الحفظ الأسبوعي والترتيل
            </p>
          </div>

          {/* Radial Progress Gauge */}
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-[#eaedff]"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <path
                className="text-[#00685f] stroke-current"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                strokeDasharray="78, 100"
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-sm font-bold text-[#00685f] leading-none">78%</span>
              <span className="text-[9px] text-[#3d4947] font-semibold mt-0.5">إنجاز</span>
            </div>
          </div>
        </div>

        {/* Metric Counter Pills */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#bcc9c6]/30">
          <div className="bg-white/80 backdrop-blur-xs rounded-xl py-1.5 px-2 text-center border border-[#bcc9c6]/20 shadow-xs">
            <span className="text-xs block text-[#00685f] font-bold">14 مكتمل</span>
            <span className="text-[10px] text-[#3d4947] flex items-center justify-center gap-1 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-[#00685f] inline-block" /> سورة وحرف
            </span>
          </div>
          <div className="bg-white/80 backdrop-blur-xs rounded-xl py-1.5 px-2 text-center border border-[#bcc9c6]/20 shadow-xs">
            <span className="text-xs block text-[#fea619] font-bold">3 قيد الحفظ</span>
            <span className="text-[10px] text-[#3d4947] flex items-center justify-center gap-1 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-[#fea619] inline-block" /> متابعة نشطة
            </span>
          </div>
          <div className="bg-white/80 backdrop-blur-xs rounded-xl py-1.5 px-2 text-center border border-[#bcc9c6]/20 shadow-xs">
            <span className="text-xs block text-[#3d4947] font-bold">2 القادم</span>
            <span className="text-[10px] text-[#3d4947] flex items-center justify-center gap-1 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-[#bcc9c6] inline-block" /> خطة الأسبوع
            </span>
          </div>
        </div>
      </div>

      {/* Segmented Category Filter Tabs */}
      <div className="bg-[#f2f3ff] p-1 rounded-2xl flex items-center justify-between gap-1 shadow-inner border border-[#bcc9c6]/30">
        <button
          type="button"
          onClick={() => setActiveTab('quran')}
          className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'quran'
              ? 'bg-white text-[#00685f] shadow-xs'
              : 'text-[#3d4947] hover:text-[#00685f]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] fill-icon">menu_book</span>
          <span>القرآن الكريم</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('letters')}
          className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'letters'
              ? 'bg-white text-[#00685f] shadow-xs'
              : 'text-[#3d4947] hover:text-[#00685f]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">spellcheck</span>
          <span>الحروف</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('numbers')}
          className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'numbers'
              ? 'bg-white text-[#00685f] shadow-xs'
              : 'text-[#3d4947] hover:text-[#00685f]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">calculate</span>
          <span>الأرقام</span>
        </button>
      </div>

      {/* Tab 1: Quran Surahs */}
      {activeTab === 'quran' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs sm:text-sm font-bold text-[#131b2e]">السور المقررة</h2>
            <span className="text-[11px] font-bold text-[#00685f]">
              {SURAHS_DATA.length} سور دراسية
            </span>
          </div>

          {SURAHS_DATA.map((surah) => (
            <article
              key={surah.id}
              className={`bg-white rounded-2xl p-3.5 border transition-all card-tactile-shadow relative overflow-hidden ${
                surah.status === 'in_progress'
                  ? 'border-[#fea619]/40 ring-1 ring-[#fea619]/30'
                  : 'border-[#bcc9c6]/30 hover:border-[#89f5e7]'
              }`}
            >
              {/* Progress bar line for in_progress items */}
              {surah.status === 'in_progress' && (
                <div className="absolute top-0 right-0 left-0 h-1 bg-[#eaedff]">
                  <div
                    className="bg-[#fea619] h-full rounded-l-full"
                    style={{ width: `${surah.progressPercent || 70}%` }}
                  />
                </div>
              )}

              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                      surah.status === 'mastered'
                        ? 'bg-[#00685f]/10 text-[#00685f]'
                        : surah.status === 'in_progress'
                        ? 'bg-[#ffddb8] text-[#855300]'
                        : 'bg-[#eaedff] text-[#3d4947]'
                    }`}
                  >
                    {surah.arabicNumber}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#131b2e] text-sm">{surah.name}</h3>
                    <span className="text-[11px] text-[#3d4947]">
                      {surah.type} • {surah.verseCount} آيات
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                {surah.status === 'mastered' && (
                  <span className="inline-flex items-center gap-1 bg-[#ecfdf5] text-[#10b981] text-[10px] font-bold px-2.5 py-1 rounded-full">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    متقن ومكتمل
                  </span>
                )}
                {surah.status === 'in_progress' && (
                  <span className="inline-flex items-center gap-1 bg-[#fffbeb] text-[#f59e0b] text-[10px] font-bold px-2.5 py-1 rounded-full">
                    <span className="material-symbols-outlined text-[14px]">
                      hourglass_top
                    </span>
                    قيد الحفظ (70%)
                  </span>
                )}
                {surah.status === 'upcoming' && (
                  <span className="inline-flex items-center gap-1 bg-[#f2f3ff] text-[#6d7a77] text-[10px] font-bold px-2.5 py-1 rounded-full">
                    <span className="material-symbols-outlined text-[14px]">
                      event_upcoming
                    </span>
                    مقرر الأسبوع القادم
                  </span>
                )}
              </div>

              {/* Teacher Note for in progress */}
              {surah.teacherNote && surah.status === 'in_progress' && (
                <div className="mt-2.5 bg-[#f2f3ff]/70 rounded-xl p-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#fea619] text-[18px]">
                      edit_note
                    </span>
                    <span className="text-[11px] text-[#131b2e] font-medium">
                      {surah.teacherNote}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#6d7a77] mr-2 shrink-0">أمس</span>
                </div>
              )}

              {/* Card Footer Bar */}
              <div className="mt-3 pt-2 flex items-center justify-between border-t border-[#f2f3ff]">
                {surah.status === 'mastered' && (
                  <>
                    <div className="flex items-center gap-0.5 text-[#fea619]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span
                          key={s}
                          className="material-symbols-outlined text-[16px] fill-icon"
                        >
                          star
                        </span>
                      ))}
                      <span className="text-[10px] text-[#3d4947] mr-1">
                        {surah.completedDate}
                      </span>
                    </div>
                    <button
                      onClick={() =>
                        onOpenAudioPlayer(surah.name, surah.audioDuration || '0:30')
                      }
                      className="inline-flex items-center gap-1 text-[#00685f] bg-[#89f5e7]/40 hover:bg-[#89f5e7] px-3 py-1 rounded-full text-[11px] font-bold active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-[15px] fill-icon">
                        play_arrow
                      </span>
                      <span>استماع ({surah.audioDuration})</span>
                    </button>
                  </>
                )}

                {surah.status === 'in_progress' && (
                  <>
                    <span className="text-[11px] text-[#3d4947]">
                      {surah.requiredDate}
                    </span>
                    <button
                      onClick={() =>
                        setExpandedSurahId(
                          expandedSurahId === surah.id ? null : surah.id
                        )
                      }
                      className="inline-flex items-center gap-1 text-[#fea619] font-bold text-xs hover:underline"
                    >
                      <span>
                        {expandedSurahId === surah.id
                          ? 'إخفاء الآيات'
                          : 'عرض كلمات الآيات'}
                      </span>
                      <span className="material-symbols-outlined text-[16px]">
                        {expandedSurahId === surah.id ? 'expand_less' : 'chevron_left'}
                      </span>
                    </button>
                  </>
                )}

                {surah.status === 'upcoming' && (
                  <>
                    <span className="text-[11px] text-[#6d7a77]">
                      {surah.requiredDate}
                    </span>
                    <button
                      onClick={() =>
                        alert(
                          'تم تجهيز مادة الاستماع والتحضير لسورة الإخلاص بالتعاون مع المعلمة!'
                        )
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-[#00685f] font-bold hover:underline"
                    >
                      <span className="material-symbols-outlined text-[16px]">hearing</span>
                      <span>تحضير مسبق</span>
                    </button>
                  </>
                )}
              </div>

              {/* Verses preview if expanded */}
              {expandedSurahId === surah.id && surah.status === 'in_progress' && (
                <div className="mt-3 p-3 bg-[#faf8ff] rounded-xl border border-[#bcc9c6]/30 text-center space-y-1.5 animate-fadeIn">
                  <p className="font-serif text-sm sm:text-base text-[#00685f] leading-loose">
                    بِسْمِ اللَّـهِ الرَّحْمَـٰنِ الرَّحِيمِ <br />
                    قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِن شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِن شَرِّ
                    غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾
                    <span className="text-[#855300] font-bold bg-[#ffddb8]/50 px-1 rounded">
                      {' '}
                      وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾
                    </span>
                  </p>
                  <p className="text-[10px] text-[#855300] font-bold pt-1">
                    * الآية 5 مظللة للتأكيد على القلقلة في الدال
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Tab 2: Letters */}
      {activeTab === 'letters' && (
        <div className="grid grid-cols-2 gap-2.5">
          {lettersData.map((l) => (
            <div
              key={l.char}
              className="bg-white rounded-2xl p-3 border border-[#bcc9c6]/30 card-tactile-shadow flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-[#00685f]/10 text-[#00685f] text-xl font-bold flex items-center justify-center">
                  {l.char}
                </span>
                <span
                  className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    l.status === 'mastered'
                      ? 'bg-emerald-50 text-emerald-700'
                      : l.status === 'in_progress'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {l.status === 'mastered'
                    ? 'متقن'
                    : l.status === 'in_progress'
                    ? 'قيد التدريب'
                    : 'قريباً'}
                </span>
              </div>
              <div className="mt-2 text-right">
                <span className="text-xs font-bold text-[#131b2e] block">
                  مثال: {l.word}
                </span>
                <span className="text-[10px] text-[#6d7a77]">{l.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Numbers */}
      {activeTab === 'numbers' && (
        <div className="grid grid-cols-3 gap-2">
          {numbersData.map((n) => (
            <div
              key={n.num}
              className="bg-white rounded-2xl p-3 border border-[#bcc9c6]/30 text-center space-y-1 shadow-xs"
            >
              <span className="text-2xl font-bold text-[#00685f] block">{n.num}</span>
              <span className="text-xs font-bold text-[#131b2e] block">{n.name}</span>
              <span
                className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full inline-block ${
                  n.status === 'mastered'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {n.status === 'mastered' ? 'متقن ✅' : 'تدريب 🟡'}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Floating Audio Recording Practice Action Bar (Contextual Voice Memo CTA) */}
      <div className="fixed bottom-16 sm:bottom-20 left-0 right-0 px-4 max-w-[420px] mx-auto z-30 pointer-events-none">
        <div className="pointer-events-auto bg-gradient-to-r from-[#00685f] to-[#008378] text-white rounded-full p-2 pr-4 shadow-xl flex items-center justify-between active:scale-[0.98] transition-transform">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-[20px] fill-icon">mic</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-xs font-bold text-white leading-tight">
                تسجيل صوت الطفل للمراجعة
              </span>
              <span className="text-[10px] text-white/80">
                اضغط للتسجيل والإرسال للمعلمة
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAudioRecorder}
            className="bg-[#fea619] text-[#2a1700] hover:bg-[#ffb95f] px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-md active:scale-95 transition-all shrink-0"
          >
            <span>تسجيل</span>
            <span className="material-symbols-outlined text-[16px] text-red-600 animate-pulse">
              fiber_manual_record
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
