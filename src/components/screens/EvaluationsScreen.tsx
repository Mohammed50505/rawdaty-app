import React, { useState } from 'react';
import { EVALUATION_CATEGORIES } from '../../data/mockData';
import { ChildProfile } from '../../types';

interface EvaluationsScreenProps {
  child: ChildProfile;
  onOpenCertificateModal: () => void;
}

export const EvaluationsScreen: React.FC<EvaluationsScreenProps> = ({
  child,
  onOpenCertificateModal,
}) => {
  const [selectedMonth, setSelectedMonth] = useState('أكتوبر 2024');
  const [copiedShare, setCopiedShare] = useState(false);

  const months = ['أغسطس 2024', 'سبتمبر 2024', 'أكتوبر 2024'];

  const handlePrevMonth = () => {
    const idx = months.indexOf(selectedMonth);
    if (idx > 0) setSelectedMonth(months[idx - 1]);
  };

  const handleNextMonth = () => {
    const idx = months.indexOf(selectedMonth);
    if (idx < months.length - 1) setSelectedMonth(months[idx + 1]);
  };

  const handleShare = () => {
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  return (
    <div className="space-y-4 pb-24 pt-1 px-1">
      {/* Month Selector Carousel Component */}
      <section className="bg-white rounded-full p-1.5 shadow-xs flex items-center justify-between border border-[#bcc9c6]/30">
        <button
          type="button"
          onClick={handleNextMonth}
          disabled={selectedMonth === months[months.length - 1]}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#3d4947] hover:bg-[#f2f3ff] transition-colors active:scale-95 disabled:opacity-40"
          title="الشهر التالي"
        >
          <span className="material-symbols-outlined text-[20px]">chevron_right</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#00685f] text-[18px]">
            calendar_month
          </span>
          <span className="text-xs sm:text-sm font-bold text-[#131b2e]">
            شهر {selectedMonth}
          </span>
        </div>

        <button
          type="button"
          onClick={handlePrevMonth}
          disabled={selectedMonth === months[0]}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#3d4947] hover:bg-[#f2f3ff] transition-colors active:scale-95 disabled:opacity-40"
          title="الشهر السابق"
        >
          <span className="material-symbols-outlined text-[20px]">chevron_left</span>
        </button>
      </section>

      {/* Share Toast Feedback */}
      {copiedShare && (
        <div className="bg-[#00685f] text-white text-xs font-bold px-4 py-2 rounded-xl text-center shadow-md animate-fadeIn">
          تم نسخ رابط التقرير الشهري لمشاركته مع العائلة! 🌟
        </div>
      )}

      {/* Overall Performance Summary Card (Soft Tactile Bento Box) */}
      <section className="bg-[#f2f3ff] rounded-3xl p-4 border border-[#bcc9c6]/30 card-tactile-shadow flex flex-col items-center relative overflow-hidden">
        {/* Ambient Decorative Glow */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#89f5e7]/40 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#ffddb8]/50 rounded-full blur-2xl pointer-events-none" />

        <div className="w-full flex items-center justify-between mb-2 z-10">
          <span className="text-xs font-bold text-[#3d4947]">الأداء العام للطفل</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="text-[#00685f] text-xs font-bold flex items-center gap-1 hover:underline"
            >
              <span className="material-symbols-outlined text-[16px]">share</span>
              مشاركة
            </button>
            <span className="bg-white text-[#00685f] text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs border border-[#bcc9c6]/40">
              المستوى العام
            </span>
          </div>
        </div>

        {/* Radial Score Progress */}
        <div className="relative w-32 h-32 my-1 flex items-center justify-center z-10">
          <div
            className="w-32 h-32 rounded-full p-2.5 shadow-inner flex items-center justify-center"
            style={{
              background:
                'conic-gradient(#00685f 0% 94%, #dae2fd 94% 100%)',
            }}
          >
            <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center shadow-sm">
              <span className="text-2xl font-bold text-[#00685f] leading-none">94%</span>
              <span className="text-xs text-[#855300] font-bold mt-1">ممتاز 🌟</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-center text-[#3d4947] font-semibold mt-1 mb-2.5 z-10">
          تقدير عام استثنائي لـ {child.name} خلال هذا الشهر
        </p>

        {/* Teacher's Feedback Quote Box */}
        <div className="w-full bg-white/90 backdrop-blur-xs rounded-2xl p-3 border border-[#bcc9c6]/30 relative z-10">
          <div className="flex items-start gap-2">
            <div className="w-7 h-7 rounded-full bg-[#89f5e7] flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[#00685f] text-[18px]">
                format_quote
              </span>
            </div>
            <div className="flex-1">
              <span className="text-[11px] text-[#00685f] font-bold block mb-0.5">
                ملاحظة المعلمة سارة المنصور
              </span>
              <p className="text-xs text-[#131b2e] leading-relaxed">
                "{child.name} يظهر تطوراً ملحوظاً في التفاعل الاجتماعي وحب الاستكشاف
                والمشاركة مع أقرانه في جميع الأنشطة التفاعلية!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Title */}
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-bold text-[#131b2e]">مجالات التقييم الفردية</h2>
        <span className="text-xs font-bold text-[#00685f]">4 مجالات أساسية</span>
      </div>

      {/* Skill Categories Cards */}
      <div className="flex flex-col gap-2.5">
        {EVALUATION_CATEGORIES.map((cat) => (
          <article
            key={cat.id}
            className="bg-white rounded-3xl p-3.5 border border-[#bcc9c6]/30 card-tactile-shadow transition-all hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#f2f3ff] flex items-center justify-center text-[#4648d4] shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    {cat.iconName}
                  </span>
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#131b2e]">
                    {cat.titleAr}
                  </h3>
                  <span className="text-[10px] text-[#3d4947]">{cat.titleEn}</span>
                </div>
              </div>

              {/* Badge */}
              <span
                className={`border text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                  cat.badgeType === 'excellent'
                    ? 'bg-[#89f5e7]/40 text-[#00685f] border-[#00685f]/20'
                    : 'bg-[#e2e7ff] text-[#00685f] border-[#00685f]/20'
                }`}
              >
                <span className="material-symbols-outlined text-[13px] fill-icon">
                  {cat.badgeType === 'excellent' ? 'check_circle' : 'done'}
                </span>
                {cat.ratingBadge}
              </span>
            </div>

            <p className="text-xs text-[#3d4947] pr-1 my-1 leading-relaxed">
              {cat.description}
            </p>

            {/* Star Metrics */}
            <div className="flex items-center justify-between pt-1.5 border-t border-[#f2f3ff] mt-2">
              <div className="flex text-[#fea619] gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className={`material-symbols-outlined text-[16px] ${
                      s <= cat.stars
                        ? 'fill-icon text-[#fea619]'
                        : 'text-[#bcc9c6]'
                    }`}
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="text-xs font-bold text-[#131b2e]">
                {cat.stars} / {cat.maxStars} نجوم
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Action Button: Download PDF Report */}
      <div className="pt-1">
        <button
          type="button"
          onClick={onOpenCertificateModal}
          className="w-full py-3.5 px-5 rounded-full bg-[#fea619] hover:bg-[#ffb95f] text-[#2a1700] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md active:scale-98 transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">download</span>
          <span>تحميل الشهادة / تقرير التقييم PDF</span>
        </button>
      </div>
    </div>
  );
};
