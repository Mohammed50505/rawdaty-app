import React, { useState, useEffect } from 'react';
import { Student } from '../../types';

interface TeacherQuickActionModalProps {
  student: Student | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveStudent: (updatedStudent: Student) => void;
  onOpenAudioRecorder: () => void;
}

export const TeacherQuickActionModal: React.FC<TeacherQuickActionModalProps> = ({
  student,
  isOpen,
  onClose,
  onSaveStudent,
  onOpenAudioRecorder,
}) => {
  if (!isOpen || !student) return null;

  const [status, setStatus] = useState<'present' | 'absent' | 'late'>(student.status);
  const [dailyNote, setDailyNote] = useState(student.dailyNote);
  const [quranStatus, setQuranStatus] = useState(
    'سورة الفلق ➔ متقن ومكتمل (ممتاز)'
  );
  const [starRating, setStarRating] = useState(student.starRating || 5);
  const [moodText, setMoodText] = useState(student.moodText || 'مبتهج ومتعاون');
  const [moodEmoji, setMoodEmoji] = useState(student.moodEmoji || '😊');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setStatus(student.status);
    setDailyNote(student.dailyNote);
    setStarRating(student.starRating || 5);
    setMoodText(student.moodText || 'مبتهج ومتعاون');
    setMoodEmoji(student.moodEmoji || '😊');
    setIsSaved(false);
  }, [student]);

  const handleSave = () => {
    setIsSaved(true);
    const updated: Student = {
      ...student,
      status,
      dailyNote,
      quranStatus,
      starRating,
      moodText,
      moodEmoji,
      todayEvaluated: true,
    };
    onSaveStudent(updated);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop Dimmer */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131b2e]/45 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-up Bottom Sheet */}
      <section
        aria-labelledby="modal-sheet-title"
        className="relative z-10 w-full max-w-[420px] bg-white rounded-t-[32px] modal-elevated-shadow flex flex-col max-h-[85vh] border-t border-[#bcc9c6]/30 overflow-hidden animate-slideUp"
      >
        {/* Drag Handle */}
        <div className="w-full pt-2.5 pb-1 flex justify-center items-center">
          <div className="w-10 h-1 rounded-full bg-[#bcc9c6]/80" />
        </div>

        {/* Sheet Header */}
        <div className="px-4 py-2.5 border-b border-[#eaedff] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#00685f]/10 text-[#00685f] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
            </div>
            <div>
              <h2
                id="modal-sheet-title"
                className="font-bold text-sm sm:text-base text-[#131b2e]"
              >
                إجراء سريع: {student.name}
              </h2>
              <p className="text-[10px] text-[#6d7a77]">
                {student.classroom} • رقم القيد {student.regNumber}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="w-8 h-8 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947] transition-colors active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Sheet Scrollable Form Content */}
        <div className="overflow-y-auto px-4 py-3 space-y-3.5 no-scrollbar">
          {/* 1. Mark Attendance Toggle Segment */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#131b2e]">
                تسجيل حالة الحضور
              </label>
              <span className="text-[10px] text-[#00685f] font-bold">
                محدد الآن: {status === 'present' ? 'حاضر' : status === 'late' ? 'متأخر' : 'غائب'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 bg-[#f2f3ff] p-1.5 rounded-2xl border border-[#bcc9c6]/30">
              {/* Present */}
              <button
                type="button"
                onClick={() => setStatus('present')}
                className={`flex items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                  status === 'present'
                    ? 'bg-[#00685f] text-white shadow-xs'
                    : 'bg-white text-[#3d4947] hover:text-[#00685f]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>حاضر</span>
              </button>
              {/* Absent */}
              <button
                type="button"
                onClick={() => setStatus('absent')}
                className={`flex items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                  status === 'absent'
                    ? 'bg-[#ba1a1a] text-white shadow-xs'
                    : 'bg-white text-[#3d4947] hover:text-[#ba1a1a]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">cancel</span>
                <span>غائب</span>
              </button>
              {/* Late */}
              <button
                type="button"
                onClick={() => setStatus('late')}
                className={`flex items-center justify-center gap-1 py-2 px-1 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                  status === 'late'
                    ? 'bg-[#fea619] text-[#2a1700] shadow-xs'
                    : 'bg-white text-[#3d4947] hover:text-[#855300]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">schedule</span>
                <span>متأخر</span>
              </button>
            </div>
          </div>

          {/* 2. Add / Edit Homework & Remarks with Voice Trigger */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#131b2e]">
                ملاحظة الواجب اليومي
              </label>
              <span className="text-[10px] text-[#6d7a77]">تظهر للولي فوراً</span>
            </div>
            <div className="relative">
              <textarea
                value={dailyNote}
                onChange={(e) => setDailyNote(e.target.value)}
                placeholder="كتابة الواجب أو ملاحظة سريعة للوالدين..."
                rows={2}
                className="w-full bg-[#f2f3ff] text-[#131b2e] placeholder:text-[#6d7a77] text-xs p-3 rounded-2xl border border-[#bcc9c6]/40 focus:border-[#00685f] focus:ring-1 focus:ring-[#00685f] outline-none resize-none transition-all"
              />
              {/* Voice Memo Pill */}
              <button
                type="button"
                onClick={onOpenAudioRecorder}
                className="absolute bottom-2.5 left-2.5 flex items-center gap-1 bg-white border border-[#bcc9c6]/40 px-2.5 py-1 rounded-full text-[#4648d4] text-[11px] font-bold shadow-xs active:scale-95 hover:bg-[#e1e0ff]"
              >
                <span className="material-symbols-outlined text-[15px]">mic</span>
                <span>تسجيل صوتي</span>
              </button>
            </div>
          </div>

          {/* 3. Update Memorization Status Dropdown Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#131b2e] flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-[#00685f]">
                menu_book
              </span>
              <span>تحديث حالة التسميع القرآني</span>
            </label>
            <div className="relative">
              <select
                value={quranStatus}
                onChange={(e) => setQuranStatus(e.target.value)}
                className="w-full appearance-none bg-[#f2f3ff] text-[#131b2e] text-xs py-2.5 px-3 rounded-2xl border border-[#bcc9c6]/40 focus:border-[#00685f] focus:ring-1 focus:ring-[#00685f] outline-none pr-3 pl-8"
              >
                <option value="سورة الفلق ➔ متقن ومكتمل (ممتاز)">
                  سورة الفلق ➔ متقن ومكتمل (ممتاز)
                </option>
                <option value="سورة الناس ➔ يحتاج لمراجعة الآية الأخيرة">
                  سورة الناس ➔ يحتاج لمراجعة الآية الأخيرة
                </option>
                <option value="سورة الإخلاص ➔ تم الحفظ مع التجويد">
                  سورة الإخلاص ➔ تم الحفظ مع التجويد
                </option>
                <option value="سورة المسد ➔ بانتظار التسميع غداً">
                  سورة المسد ➔ بانتظار التسميع غداً
                </option>
              </select>
              <span className="material-symbols-outlined absolute left-3 top-3 text-[#6d7a77] pointer-events-none text-[18px]">
                expand_more
              </span>
            </div>
          </div>

          {/* 4. Daily Evaluation Star Rating */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#131b2e]">
                تقييم الأداء والسلوك
              </label>
              <span className="text-[10px] text-[#855300] font-bold bg-[#ffddb8]/60 px-2 py-0.5 rounded-full">
                {starRating === 5 ? 'ممتاز ⭐⭐⭐⭐⭐' : `${starRating} / 5 نجوم`}
              </span>
            </div>
            <div className="flex items-center justify-between bg-[#f2f3ff] px-3.5 py-2 rounded-2xl border border-[#bcc9c6]/30">
              {/* 5 Interactive Star Rating */}
              <div className="flex items-center gap-1 text-[#fea619]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStarRating(s)}
                    className="p-1 active:scale-125 transition-transform"
                    aria-label={`تقييم ${s} نجوم`}
                  >
                    <span
                      className={`material-symbols-outlined text-[24px] ${
                        s <= starRating ? 'fill-icon text-[#fea619]' : 'text-[#bcc9c6]'
                      }`}
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>

              {/* Mood picker toggle */}
              <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-full text-xs font-bold text-[#131b2e] shadow-xs border border-[#bcc9c6]/20">
                <span>{moodEmoji}</span>
                <span>{moodText}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="p-3.5 border-t border-[#eaedff] bg-white space-y-1.5">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaved}
            className="w-full bg-[#fea619] hover:bg-[#ffb95f] text-[#2a1700] font-bold text-xs sm:text-sm py-3 px-4 rounded-full shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-transform disabled:bg-emerald-600 disabled:text-white"
          >
            {isSaved ? (
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[20px]">check</span>
                تم حفظ وتحديث بيانات الطالب بنجاح!
              </span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">send</span>
                <span>حفظ وتحديث بيانات الطالب</span>
              </>
            )}
          </button>
          <p className="text-center text-[10px] text-[#6d7a77]">
            سيصل إشعار فوري لولي أمر الطالب عبر تطبيق روضتي
          </p>
        </div>
      </section>
    </div>
  );
};
