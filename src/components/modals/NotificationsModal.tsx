import React from 'react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClear: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  onClear,
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: 'ملاحظة جديدة من المعلمة سارة',
      desc: 'عمر كان مبدعاً اليوم في تلوين الحروف والنشاط الحركي!',
      time: 'منذ 20 دقيقة',
      unread: true,
      icon: 'chat',
      color: 'bg-[#89f5e7] text-[#00685f]',
    },
    {
      id: 2,
      title: 'تسجيل الحضور الصباحي',
      desc: 'تم تسجيل حضور عمر أحمد في تمام الساعة 08:15 ص.',
      time: 'اليوم 08:16 ص',
      unread: true,
      icon: 'check_circle',
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 3,
      title: 'واجب اللغة العربية والقرآن',
      desc: 'مطلوب قراءة حرف التاء والاستماع لسورة الإخلاص.',
      time: 'اليوم 01:30 م',
      unread: false,
      icon: 'menu_book',
      color: 'bg-[#ffddb8] text-[#855300]',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#131b2e]/55 backdrop-blur-xs"
      />
      <div className="relative z-10 bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-3.5 text-right border border-[#bcc9c6]/30 animate-fadeIn">
        <div className="flex items-center justify-between border-b border-[#f2f3ff] pb-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00685f] text-xl">
              notifications
            </span>
            <h3 className="text-sm font-bold text-[#131b2e]">الإشعارات والتنبيهات</h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#f2f3ff] hover:bg-[#eaedff] flex items-center justify-center text-[#3d4947]"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>

        <div className="space-y-2.5 max-h-[60vh] overflow-y-auto no-scrollbar">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-3 rounded-2xl border transition-all flex items-start gap-2.5 ${
                n.unread
                  ? 'bg-[#89f5e7]/10 border-[#89f5e7]/40'
                  : 'bg-white border-[#bcc9c6]/30'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.color}`}
              >
                <span className="material-symbols-outlined text-[16px]">{n.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#131b2e] truncate">{n.title}</h4>
                  <span className="text-[9px] text-[#6d7a77] shrink-0 mr-1">{n.time}</span>
                </div>
                <p className="text-[11px] text-[#3d4947] mt-0.5 leading-snug">{n.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-1 flex justify-between items-center text-xs">
          <button
            type="button"
            onClick={() => {
              onClear();
              alert('تم تحديد جميع الإشعارات كمقروءة.');
              onClose();
            }}
            className="text-[#00685f] font-bold hover:underline"
          >
            تحديد الكل كمقروء
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 bg-[#f2f3ff] rounded-xl text-[#3d4947] font-bold"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
