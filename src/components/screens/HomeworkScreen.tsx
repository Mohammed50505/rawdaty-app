import React, { useState } from 'react';
import { HOMEWORK_ITEMS } from '../../data/mockData';

interface HomeworkScreenProps {
  onOpenAudioRecorder: () => void;
  onOpenImageViewer: (imageUrl: string, title: string) => void;
}

export const HomeworkScreen: React.FC<HomeworkScreenProps> = ({
  onOpenAudioRecorder,
  onOpenImageViewer,
}) => {
  const [selectedDay, setSelectedDay] = useState(13); // Monday 13 (Today)
  const [isTaskDone, setIsTaskDone] = useState(false);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [showUploadSuccess, setShowUploadSuccess] = useState(false);

  const daysOfWeek = [
    { name: 'الأحد', day: 12, dotColor: 'bg-[#008378]', count: '١ واجب' },
    { name: 'اليوم - الإثنين', day: 13, isToday: true, count: '٢ واجب' },
    { name: 'الثلاثاء', day: 14, dotColor: 'bg-[#bcc9c6]', count: '١ واجب' },
    { name: 'الأربعاء', day: 15, dotColor: 'bg-[#bcc9c6]', count: '١ واجب' },
    { name: 'الخميس', day: 16, dotColor: 'bg-[#bcc9c6]', count: 'نشاط' },
  ];

  const handleAttachPhoto = () => {
    // Simulated file attachment with Omar's artwork
    const samplePhoto =
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC48V5x2KOB2n7MD3OCQY8WT4ytAC1tiaBdF4yRQYlOxR237whmq8oaB6e9AbEsa6ond2Q57ac5hb7UrO-bDnBBVfgxMzBvWBWVSai3biQFj8Lgo88sWSKlBjQ_Kth_RSJOOYoE5me4v9BqJ1nWxtQTYsGqvaP43OhdIETXqLh8EpT_B8G7JZn_RVnODOJHSDY3LYjMIrrlnhNI4Oc_E6_fnAm_4gJ16iNctQbZFHA1qarippfvfzs5';
    setAttachedImage(samplePhoto);
    setShowUploadSuccess(true);
    setTimeout(() => setShowUploadSuccess(false), 3000);
  };

  return (
    <div className="space-y-4 pb-24 pt-1 px-1">
      {/* Date Selector Carousel */}
      <section aria-label="شريط اختيار الأيام" className="overflow-x-auto no-scrollbar py-1">
        <div className="flex items-center gap-2 min-w-max">
          {daysOfWeek.map((d) => {
            const isSelected = selectedDay === d.day;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => setSelectedDay(d.day)}
                className={`flex flex-col items-center justify-center py-2 px-3 rounded-2xl transition-all active:scale-95 ${
                  isSelected
                    ? 'bg-[#00685f] text-white shadow-md ring-2 ring-[#00685f]/20 min-w-[85px]'
                    : 'bg-white border border-[#bcc9c6]/30 text-[#3d4947] hover:bg-[#f2f3ff] min-w-[70px]'
                }`}
              >
                <span className="text-[10px] font-bold opacity-90">{d.name}</span>
                <span className="text-base font-bold my-0.5">{d.day}</span>
                <span
                  className={`text-[9px] font-medium ${
                    isSelected ? 'text-[#89f5e7]' : 'text-[#6d7a77]'
                  }`}
                >
                  {d.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section Title Hero */}
      <div className="flex items-center justify-between pt-0.5">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[#00685f] text-[22px]">
            local_library
          </span>
          <h2 className="text-sm sm:text-base font-bold text-[#131b2e]">
            {selectedDay === 13 ? 'واجب اليوم' : `واجب يوم ${selectedDay} أكتوبر`}
          </h2>
        </div>
        <span className="text-[10px] font-bold bg-[#89f5e7]/50 text-[#005049] px-2.5 py-0.5 rounded-full">
          مطلوب تسليمه
        </span>
      </div>

      {/* Main Hero Card: Today's Homework */}
      <article className="bg-white rounded-3xl border border-[#bcc9c6]/40 p-4 card-tactile-shadow space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-0.5">
            <h3 className="text-sm sm:text-base font-bold text-[#131b2e] leading-snug">
              {HOMEWORK_ITEMS[0].title}
            </h3>
            <div className="flex items-center gap-1 text-[#3d4947] text-xs">
              <span className="material-symbols-outlined text-[15px] text-[#00685f]">
                schedule
              </span>
              <span>تاريخ التسليم: {HOMEWORK_ITEMS[0].dueDate}</span>
            </div>
          </div>
        </div>

        {/* Status Toggle Module */}
        <div className="flex items-center justify-between bg-[#f2f3ff] rounded-2xl p-2.5 border border-[#bcc9c6]/30">
          <div className="flex items-center gap-1">
            {isTaskDone ? (
              <span className="flex items-center gap-1 bg-[#89f5e7] text-[#005049] px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs">
                <span className="material-symbols-outlined text-[14px]">check</span>
                تم الإنجاز ✅ (Done)
              </span>
            ) : (
              <span className="flex items-center gap-1 bg-[#ffddb8] text-[#653e00] px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#fea619] animate-ping" />
                قيد الإنجاز 🟡 (Pending)
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsTaskDone(!isTaskDone)}
            className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full transition-all active:scale-95 ${
              isTaskDone
                ? 'bg-[#00685f] text-white'
                : 'bg-white text-[#00685f] border border-[#00685f]/40 hover:bg-[#89f5e7]/20'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isTaskDone ? 'undo' : 'check_circle'}
            </span>
            <span>{isTaskDone ? 'إلغاء التحديد' : 'تحديد كمكتمل'}</span>
          </button>
        </div>

        {/* Instructions & Task items */}
        <div className="bg-[#faf8ff] rounded-2xl p-3 border border-[#bcc9c6]/20 space-y-2">
          <p className="text-xs font-bold text-[#00685f] flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">task_alt</span>
            المهام المطلوبة من الطفل:
          </p>
          <ul className="text-xs text-[#131b2e] space-y-2 pr-1 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#00685f] font-bold">١.</span>
              <span>
                قراءة وكتابة حرف <strong className="text-[#00685f]">"التاء"</strong> ٣
                مرات في كراسة الأنشطة.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00685f] font-bold">٢.</span>
              <span>الاستماع لتسجيل سورة الإخلاص وتكرارها مرتين بترتيل واضح.</span>
            </li>
          </ul>
        </div>

        {/* Teacher's Note Section */}
        <div className="bg-[#ffddb8]/35 border border-[#fea619]/40 rounded-2xl p-3 space-y-1">
          <div className="flex items-center gap-1 text-[#2a1700] font-bold text-xs">
            <span className="material-symbols-outlined text-[#855300] text-[16px]">
              push_pin
            </span>
            <span>ملاحظة المعلمة {HOMEWORK_ITEMS[0].teacherName}</span>
          </div>
          <p className="text-[11px] text-[#684000] leading-relaxed">
            {HOMEWORK_ITEMS[0].teacherNote}
          </p>
        </div>

        {/* Photo Attachment preview if uploaded */}
        {attachedImage && (
          <div className="p-2 bg-[#ecfdf5] border border-[#10b981]/30 rounded-2xl flex items-center justify-between">
            <div
              onClick={() => onOpenImageViewer(attachedImage, 'صورة حل الواجب')}
              className="flex items-center gap-2 cursor-pointer flex-1 min-w-0"
            >
              <img
                src={attachedImage}
                alt="حل الواجب"
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-cover rounded-xl border border-white"
              />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold text-[#10b981] block truncate">
                  تم إرفاق صورة الحل بنجاح ✅
                </span>
                <span className="text-[10px] text-[#3d4947]">انقر للمعاينة والتكبير</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAttachedImage(null)}
              className="text-[#ba1a1a] text-xs p-1"
              title="حذف"
            >
              <span className="material-symbols-outlined text-[18px]">delete</span>
            </button>
          </div>
        )}

        {showUploadSuccess && (
          <div className="text-[11px] font-bold text-emerald-700 bg-emerald-50 p-2 rounded-xl text-center">
            🎉 تم حفظ صورة الواجب وإرسالها للمعلمة بنجاح!
          </div>
        )}

        {/* Action Area */}
        <div className="pt-1 space-y-2">
          <button
            type="button"
            onClick={handleAttachPhoto}
            className="w-full bg-[#fea619] hover:bg-[#ffb95f] text-[#2a1700] py-3 px-4 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md active:scale-98 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add_a_photo</span>
            <span>
              {attachedImage
                ? 'تغيير صورة الحل (Attach Photo)'
                : 'إرفاق صورة الحل (Attach Photo)'}
            </span>
          </button>

          {/* Voice Memo Alternative */}
          <div className="flex items-center justify-between px-2 py-1 text-[#3d4947] text-xs">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[#4648d4] text-[16px]">
                mic
              </span>
              يمكن تسجيل تلاوة الطفل صوتياً
            </span>
            <button
              type="button"
              onClick={onOpenAudioRecorder}
              className="text-[#4648d4] font-bold hover:underline"
            >
              تسجيل صوتي
            </button>
          </div>
        </div>
      </article>

      {/* Secondary Section: Previous Homework */}
      <section className="space-y-2.5 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#00685f] text-[20px]">
              history_edu
            </span>
            <h3 className="text-xs sm:text-sm font-bold text-[#131b2e]">
              الواجبات السابقة / Previous
            </h3>
          </div>
          <span className="text-[11px] text-[#3d4947]">عرض الأرشيف</span>
        </div>

        {/* Previous Homework Card */}
        <div className="bg-white rounded-2xl border border-[#bcc9c6]/30 p-3.5 space-y-2 card-tactile-shadow">
          <div className="flex items-start justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold bg-[#89f5e7]/50 text-[#005049] px-2 py-0.5 rounded-full">
                  مكتمل ✅
                </span>
                <span className="text-[10px] text-[#3d4947]">
                  {HOMEWORK_ITEMS[1].dueDate}
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-[#131b2e]">
                {HOMEWORK_ITEMS[1].title}
              </h4>
            </div>
            <span className="material-symbols-outlined text-[#00685f] fill-icon">
              verified
            </span>
          </div>

          <p className="text-xs text-[#3d4947]">
            تم تسليم الحل في الوقت المحدد وإرفاق صورتين لتمرين كتاب الحساب.
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-[#bcc9c6]/20">
            <button
              type="button"
              onClick={() =>
                onOpenImageViewer(
                  HOMEWORK_ITEMS[1].attachmentUrl!,
                  HOMEWORK_ITEMS[1].attachmentName!
                )
              }
              className="text-[11px] text-[#00685f] font-bold flex items-center gap-1 hover:underline"
            >
              <span className="material-symbols-outlined text-[16px]">image</span>
              عرض الصورة المرفقة
            </button>
            <span className="text-[11px] text-[#855300] font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] fill-icon text-[#fea619]">
                hotel_class
              </span>
              تقييم المعلمة: ٥/٥
            </span>
          </div>
        </div>

        {/* Completed preview / Motivational banner */}
        <div className="bg-[#f2f3ff] rounded-2xl p-3 border border-[#bcc9c6]/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#89f5e7] flex items-center justify-center text-lg shrink-0">
            🎈
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-[#131b2e]">رائع ومبهج!</p>
            <p className="text-[11px] text-[#3d4947] leading-snug">
              جميع واجبات هذا الأسبوع تم تسليمها في موعدها بانتظام.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
