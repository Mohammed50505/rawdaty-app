import React, { useState } from 'react';

interface ExcuseRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  childName: string;
}

export const ExcuseRequestModal: React.FC<ExcuseRequestModalProps> = ({
  isOpen,
  onClose,
  childName,
}) => {
  if (!isOpen) return null;

  const [date, setDate] = useState('2024-10-15');
  const [reasonType, setReasonType] = useState('عذر طبي / زيارة طبيب');
  const [details, setDetails] = useState('');
  const [hasFile, setHasFile] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      alert(`تم إرسال طلب إذن الغياب للطفل ${childName} إلى إدارة الروضة والمعلمة بنجاح!`);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131b2e]/45 backdrop-blur-xs"
      />
      <div className="relative z-10 bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-3.5 text-right border border-[#bcc9c6]/30 animate-fadeIn">
        <div className="flex items-center justify-between border-b border-[#f2f3ff] pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#ffddb8] text-[#855300] flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">assignment_add</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#131b2e]">طلب إذن غياب / عذر طبي</h3>
              <p className="text-[10px] text-[#6d7a77]">{childName} - روضتي</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947]"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-[#131b2e] mb-1">تاريخ الغياب</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#f2f3ff] px-3 py-2 rounded-xl border border-[#bcc9c6]/40 text-xs outline-none focus:border-[#00685f]"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-[#131b2e] mb-1">نوع العذر</label>
            <select
              value={reasonType}
              onChange={(e) => setReasonType(e.target.value)}
              className="w-full bg-[#f2f3ff] px-3 py-2 rounded-xl border border-[#bcc9c6]/40 text-xs outline-none focus:border-[#00685f]"
            >
              <option value="عذر طبي / زيارة طبيب">عذر طبي / زيارة طبيب</option>
              <option value="ظرف عائلي طارئ">ظرف عائلي طارئ</option>
              <option value="سفر مؤقت">سفر مؤقت</option>
              <option value="أخرى">أخرى</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-[#131b2e] mb-1">تفاصيل إضافية</label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="اكتب ملاحظة أو سبب الغياب للتوضيح للإدارة والمعلمة..."
              rows={2}
              className="w-full bg-[#f2f3ff] p-2.5 rounded-xl border border-[#bcc9c6]/40 text-xs outline-none focus:border-[#00685f] resize-none"
            />
          </div>

          <div>
            <label className="block font-bold text-[#131b2e] mb-1">
              إرفاق التقرير الطبي أو الوصفة (اختياري)
            </label>
            <button
              type="button"
              onClick={() => setHasFile(!hasFile)}
              className={`w-full py-2.5 px-3 rounded-xl border-2 border-dashed flex items-center justify-center gap-1.5 transition-colors ${
                hasFile
                  ? 'border-[#10b981] bg-[#ecfdf5] text-[#10b981]'
                  : 'border-[#bcc9c6] hover:border-[#00685f] text-[#3d4947]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {hasFile ? 'check_circle' : 'upload_file'}
              </span>
              <span>{hasFile ? 'تم إرفاق: عذر_طبي.pdf' : 'اضغط لإرفاق تقرير طبي / صورة'}</span>
            </button>
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="submit"
              disabled={isSubmitted}
              className="flex-1 bg-[#fea619] hover:bg-[#ffb95f] text-[#2a1700] py-2.5 rounded-xl font-bold text-xs shadow-sm flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">send</span>
              <span>{isSubmitted ? 'جاري الإرسال...' : 'إرسال الطلب'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-[#f2f3ff] text-[#3d4947] rounded-xl font-bold text-xs"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
