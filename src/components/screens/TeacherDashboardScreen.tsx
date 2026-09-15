import React, { useState } from 'react';
import { STUDENTS_LIST, TEACHER_DATA } from '../../data/mockData';
import { Student } from '../../types';

interface TeacherDashboardScreenProps {
  onSelectStudentForAction: (student: Student) => void;
  onOpenAudioRecorder: () => void;
}

export const TeacherDashboardScreen: React.FC<TeacherDashboardScreenProps> = ({
  onSelectStudentForAction,
  onOpenAudioRecorder,
}) => {
  const [students, setStudents] = useState<Student[]>(STUDENTS_LIST);
  const [filter, setFilter] = useState<'all' | 'present' | 'absent'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === 'present') return matchesSearch && s.status === 'present';
    if (filter === 'absent') return matchesSearch && s.status === 'absent';
    return matchesSearch;
  });

  return (
    <div className="space-y-3.5 pb-24 pt-1 px-1">
      {/* Quick Class Overview Bento Stat Strip */}
      <div className="grid grid-cols-3 gap-2 bg-white p-2.5 rounded-2xl border border-[#bcc9c6]/30 card-tactile-shadow">
        <div className="flex flex-col items-center justify-center p-1.5 rounded-xl bg-[#f2f3ff]">
          <span className="text-[10px] font-bold text-[#3d4947]">إجمالي الطلاب</span>
          <span className="text-lg font-bold text-[#131b2e]">
            {TEACHER_DATA.totalStudents}
          </span>
        </div>
        <div className="flex flex-col items-center justify-center p-1.5 rounded-xl bg-[#89f5e7]/30 text-[#00685f]">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#00685f] animate-pulse" />
            <span className="text-[10px] font-bold">حاضر اليوم</span>
          </div>
          <span className="text-lg font-bold text-[#00685f]">
            {TEACHER_DATA.presentStudents}
          </span>
        </div>
        <div className="flex flex-col items-center justify-center p-1.5 rounded-xl bg-[#ffdad6]/40 text-[#ba1a1a]">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#ba1a1a]" />
            <span className="text-[10px] font-bold">الغياب</span>
          </div>
          <span className="text-lg font-bold text-[#ba1a1a]">
            {TEACHER_DATA.absentStudents}
          </span>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-2">
        {/* Search Field */}
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute right-3 text-[#6d7a77] text-[18px] pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن اسم الطالب..."
            className="w-full bg-white text-[#131b2e] placeholder:text-[#6d7a77] text-xs pr-9 pl-4 py-2 rounded-xl border border-[#bcc9c6]/40 focus:border-[#00685f] focus:ring-1 focus:ring-[#00685f] outline-none transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-2.5 p-0.5 text-[#6d7a77] hover:text-[#131b2e]"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>

        {/* Filter Pill Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1 rounded-full text-xs font-bold shrink-0 transition-all ${
              filter === 'all'
                ? 'bg-[#00685f] text-white shadow-xs'
                : 'bg-white text-[#3d4947] hover:text-[#00685f] border border-[#bcc9c6]/40'
            }`}
          >
            الكل ({students.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('present')}
            className={`px-3.5 py-1 rounded-full text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all ${
              filter === 'present'
                ? 'bg-[#00685f] text-white shadow-xs'
                : 'bg-white text-[#3d4947] hover:text-[#00685f] border border-[#bcc9c6]/40'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#00685f]" />
            <span>الحاضرون ({students.filter((s) => s.status === 'present').length})</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('absent')}
            className={`px-3.5 py-1 rounded-full text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all ${
              filter === 'absent'
                ? 'bg-[#ba1a1a] text-white shadow-xs'
                : 'bg-white text-[#3d4947] hover:text-[#ba1a1a] border border-[#bcc9c6]/40'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#ba1a1a]" />
            <span>الغياب ({students.filter((s) => s.status === 'absent').length})</span>
          </button>
        </div>
      </div>

      {/* Students List Header */}
      <div className="flex items-center justify-between pt-1">
        <h2 className="text-xs sm:text-sm font-bold text-[#131b2e] flex items-center gap-1">
          <span>قائمة طلاب الفصل</span>
          <span className="text-[11px] text-[#6d7a77] font-normal">
            (اضغط لفتح الإجراء السريع)
          </span>
        </h2>
        <span className="text-[10px] font-bold text-[#00685f] bg-[#89f5e7]/40 px-2 py-0.5 rounded-full">
          اليوم: الأحد
        </span>
      </div>

      {/* Students Cards List */}
      <div className="space-y-2.5">
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            onClick={() => onSelectStudentForAction(student)}
            className={`bg-white rounded-2xl p-3 border transition-all card-tactile-shadow flex items-center justify-between cursor-pointer active:scale-98 ${
              student.id === 's-1'
                ? 'border-2 border-[#00685f]/60 bg-[#89f5e7]/5'
                : 'border-[#bcc9c6]/30 hover:border-[#00685f]/40'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full p-0.5 bg-[#89f5e7] shrink-0">
                <img
                  src={student.avatarUrl}
                  alt={student.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover"
                />
                <span
                  className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ring-2 ring-white ${
                    student.status === 'present'
                      ? 'bg-[#00685f] text-white'
                      : student.status === 'late'
                      ? 'bg-[#fea619] text-white'
                      : 'bg-[#ba1a1a] text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-[10px]">
                    {student.status === 'present'
                      ? 'check'
                      : student.status === 'late'
                      ? 'schedule'
                      : 'close'}
                  </span>
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-[#131b2e] text-xs sm:text-sm">
                    {student.name}
                  </h3>
                  <span
                    className={`px-2 py-0.2 rounded-full text-[10px] font-bold ${
                      student.status === 'present'
                        ? 'bg-[#89f5e7] text-[#005049]'
                        : student.status === 'late'
                        ? 'bg-[#ffddb8] text-[#653e00]'
                        : 'bg-[#ffdad6] text-[#ba1a1a]'
                    }`}
                  >
                    {student.status === 'present'
                      ? 'حاضر'
                      : student.status === 'late'
                      ? 'متأخر'
                      : 'غائب'}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  {student.todayEvaluated ? (
                    <span className="text-[10px] text-[#855300] flex items-center gap-0.5 bg-[#ffddb8]/60 px-2 py-0.5 rounded-full font-bold">
                      <span className="material-symbols-outlined text-[13px] fill-icon text-[#fea619]">
                        star
                      </span>
                      تم تقييم اليوم
                    </span>
                  ) : (
                    <span className="text-[10px] text-[#3d4947] bg-[#f2f3ff] px-2 py-0.5 rounded-full font-medium">
                      بانتظار التقييم
                    </span>
                  )}

                  <span className="text-[10px] text-[#6d7a77] flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[13px]">
                      menu_book
                    </span>
                    {student.quranSurah}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shadow-xs transition-colors ${
                  student.id === 's-1'
                    ? 'bg-[#00685f] text-white'
                    : 'bg-[#f2f3ff] text-[#3d4947] hover:bg-[#89f5e7]/30 hover:text-[#00685f]'
                }`}
                title="إجراء سريع للطالب"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {student.id === 's-1' ? 'edit' : 'chevron_left'}
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
